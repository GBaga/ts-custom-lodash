import { filterArray } from "./utils/iterate";

export function compact<T>(arr: T[]): T[] {
  return filterArray(arr, (value) => Boolean(value));
}
