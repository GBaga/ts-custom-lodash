import { push } from "./utils/iterate";

export function zip<T, U>(a: T[], b: U[]): [T | undefined, U | undefined][] {
  const result: [T | undefined, U | undefined][] = [];
  const length = a.length > b.length ? a.length : b.length;
  for (let i = 0; i < length; i++) {
    push(result, [a[i], b[i]]);
  }
  return result;
}
