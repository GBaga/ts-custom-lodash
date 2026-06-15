import { Executor } from "./server/executor";

// DataItem matches the structure defined in executor.ts
type DataItem = { id: string; value: number };

const stats = {
  processed: 0,
  successful: 0,
  failed: 0,
  lost: 0,
  skipped: 0,
};

let dispatchedCount = 0;

async function task(data: DataItem[]): Promise<void> {
  const MAX_CONCURRENT_REQUESTS = 20;
  const totalItems = data.length;
  let activeRequests = 0;
  let currentIndex = 0;

  return new Promise<void>((resolve) => {
    const next = () => {
      // If all items are processed, we are done
      if (stats.processed === totalItems) {
        resolve();
        return;
      }

      // Dispatch tasks until we reach the concurrency limit or run out of items
      while (activeRequests < MAX_CONCURRENT_REQUESTS && currentIndex < totalItems) {
        const itemIndex = currentIndex++;
        const item = data[itemIndex]!;

        activeRequests++;
        dispatchedCount++;

        // processItem resolves when the item completes all its attempts
        processItem(item).finally(() => {
          activeRequests--;
          stats.processed++;
          next();
        });
      }
    };

    const processItem = async (item: DataItem, attempts = 1): Promise<void> => {
      try {
        const response = await fetch("http://localhost:3000/send", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(item),
        });

        if (response.status === 200) {
          stats.successful++;
          console.log(`[Success] Item ${item.id}`);
        } else if (response.status === 503) {
          stats.lost++;
          console.log(`[Lost] Item ${item.id} - Server Overload`);
        } else if (response.status === 500) {
          if (attempts < 3) {
            console.log(`[Retry] Item ${item.id} - Attempt ${attempts}`);
            await processItem(item, attempts + 1);
          } else {
            stats.failed++;
            console.log(`[Failed] Item ${item.id} after 3 attempts`);
          }
        } else {
          stats.failed++;
          console.log(`[Failed] Item ${item.id} with status ${response.status}`);
        }
      } catch (err) {
        if (attempts < 3) {
          console.log(`[Retry] Item ${item.id} - Error: ${(err as Error).message}`);
          await processItem(item, attempts + 1);
        } else {
          stats.failed++;
          console.log(`[Failed] Item ${item.id} due to network error`);
        }
      }
    };

    // Kick off the initial batch of tasks
    next();
  });
}

process.on("exit", () => {
  // Any items that were never dispatched are considered skipped
  stats.skipped = 3000 - dispatchedCount;

  console.log("--- Final Results ---");
  console.log(`Processed : ${stats.processed}`);
  console.log(`Successful: ${stats.successful}`);
  console.log(`Failed    : ${stats.failed}`);
  console.log(`Lost      : ${stats.lost}`);
  console.log(`Skipped   : ${stats.skipped}`);
});

const executor = new Executor(task);
executor.start();
