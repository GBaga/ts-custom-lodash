import { push } from "./utils/iterate";

export function drop<T>(arr: T[], n: number = 1): T[] {
  const result: T[] = [];
  for (let i = n; i < arr.length; i++) {
    push(result, arr[i] as T);
  }
  return result;
}
