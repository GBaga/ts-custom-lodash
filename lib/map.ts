import type { MapFn } from "./types";
import { push } from "./utils/iterate";

export function map<T, U>(arr: T[], fn: MapFn<T, U>): U[] {
  const result: U[] = [];
  for (let i = 0; i < arr.length; i++) {
    push(result, fn(arr[i] as T, i));
  }
  return result;
}
