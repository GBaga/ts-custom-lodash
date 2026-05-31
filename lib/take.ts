import { push } from "./utils/iterate";

export function take<T>(arr: T[], n: number = 1): T[] {
  const result: T[] = [];
  const limit = n < arr.length ? n : arr.length;
  for (let i = 0; i < limit; i++) {
    push(result, arr[i] as T);
  }
  return result;
}
