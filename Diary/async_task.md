# Developer Diary: Task 6 - Async

## Approach and Decisions

1. **Concurrency Control:**
   I needed a way to restrict the number of active HTTP requests to exactly 20. I decided to implement a queue-like recursive loop using a `next()` function inside a `Promise`. The loop continuously spawns new tasks (`processItem`) until it reaches the concurrency limit. As soon as a request finishes, `activeRequests` is decremented, and `next()` is called again to pull the next item from the queue. This avoids loading the event loop with 3000 promises simultaneously and perfectly restricts the active fetch calls to 20.

2. **Retry Logic:**
   The retry logic is built gracefully into `processItem` using a recursive approach. A `attempts` parameter defaults to `1`. If the fetch receives a `500 Random Failure`, the function calls itself `await processItem(item, attempts + 1)`. I capped this at 3 attempts.

3. **Timeout Logic:**
   Implementing the 60-second execution limit was straightforward using `Promise.race()` inside `executor.ts`. I raced the execution of the main task against a `setTimeout` promise that rejects after 60 seconds.

4. **Capturing Final Summary:**
   Where I got stuck briefly was determining how to reliably print the summary output. Because the timeout occurs in `runTaskWithTimeout` and the server is immediately shut down via `process.exit(0)`, standard post-task logging inside `index.ts` would be skipped. I solved this by tying the summary output to the `process.on("exit", ...)` hook in `index.ts`. This guaranteed that regardless of whether the task succeeded completely or the `process.exit(0)` was violently called by the timeout handler, the final console logs would always be printed synchronously before Node.js terminated. 

5. **Type Safety & TypeScript Configuration:**
   I encountered a TypeScript compilation error because my workspace had `module: system` globally, and `ts-node` was throwing `ReferenceError: System is not defined`. I addressed this by writing a local `tsconfig.json` inside the `async/` folder overriding the root config with `module: commonjs`, allowing `ts-node` to run natively. I also fixed the ESLint violations around `any` types in `server.ts` by strictly typing the server variable to Node's HTTP `Server` instance.
