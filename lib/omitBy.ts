import type { ObjectPredicate } from "./types";
import { filterObjectKeys } from "./utils/iterate";

export function omitBy<V>(
  obj: Record<string, V>,
  predicate: ObjectPredicate<V>,
): Record<string, V> {
  return filterObjectKeys(obj, (value, key) => !predicate(value, key));
}
