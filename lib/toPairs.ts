import type { Pairs } from "./types";
import { push } from "./utils/iterate";

export function toPairs<V>(obj: Record<string, V>): Pairs<V> {
  const result: Pairs<V> = [];
  for (const key in obj) {
    push(result, [key, obj[key] as V]);
  }
  return result;
}
