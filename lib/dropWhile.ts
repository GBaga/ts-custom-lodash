import type { Predicate } from "./types";
import { push } from "./utils/iterate";

export function dropWhile<T>(arr: T[], predicate: Predicate<T>): T[] {
  const result: T[] = [];
  let dropping = true;
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i] as T;
    if (dropping && predicate(item, i)) {
      continue;
    }
    dropping = false;
    push(result, item);
  }
  return result;
}
