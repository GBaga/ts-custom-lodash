import type { ObjectPredicate } from "./types";
import { filterObjectKeys } from "./utils/iterate";

export function pickBy<V>(
  obj: Record<string, V>,
  predicate: ObjectPredicate<V>,
): Record<string, V> {
  return filterObjectKeys(obj, predicate);
}
