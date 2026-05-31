import type { Predicate } from "./types";

export function find<T>(arr: T[], predicate: Predicate<T>): T | undefined {
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i] as T;
    if (predicate(item, i)) {
      return item;
    }
  }
  return undefined;
}
