import type { Predicate, ObjectPredicate } from "./types";
import { filterArray, filterObjectKeys, isArray } from "./utils/iterate";

export function filter<T>(arr: T[], predicate: Predicate<T>): T[];
export function filter<V>(obj: Record<string, V>, predicate: ObjectPredicate<V>): Record<string, V>;
export function filter<T, V>(
  collection: T[] | Record<string, V>,
  predicate: Predicate<T> | ObjectPredicate<V>,
): T[] | Record<string, V> {
  if (isArray(collection)) {
    return filterArray(collection as T[], predicate as Predicate<T>);
  }
  return filterObjectKeys(collection as Record<string, V>, predicate as ObjectPredicate<V>);
}
