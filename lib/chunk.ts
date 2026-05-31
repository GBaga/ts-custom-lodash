import { push } from "./utils/iterate";

export function chunk<T>(arr: T[], size: number): T[][] {
  if (size < 1) {
    return [];
  }
  const result: T[][] = [];
  let current: T[] = [];
  for (let i = 0; i < arr.length; i++) {
    push(current, arr[i] as T);
    if (current.length === size) {
      push(result, current);
      current = [];
    }
  }
  if (current.length > 0) {
    push(result, current);
  }
  return result;
}
