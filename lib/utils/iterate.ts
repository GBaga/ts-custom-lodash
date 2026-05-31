import type { Predicate, ObjectPredicate, PlainObject } from "../types";

export function buildArray<T>(length: number, fillFn: (i: number) => T): T[] {
  const result: T[] = [];
  for (let i = 0; i < length; i++) {
    result[i] = fillFn(i);
  }
  return result;
}

export function push<T>(arr: T[], item: T): T[] {
  arr[arr.length] = item;
  return arr;
}

export function filterArray<T>(arr: T[], predicate: Predicate<T>): T[] {
  const result: T[] = [];
  for (let i = 0; i < arr.length; i++) {
    const item = arr[i] as T;
    if (predicate(item, i)) {
      push(result, item);
    }
  }
  return result;
}

export function isArray(value: unknown): value is unknown[] {
  return typeof value === "object" && value !== null && "length" in value;
}

export function getKeys(obj: PlainObject): string[] {
  const keys: string[] = [];
  for (const key in obj) {
    push(keys, key);
  }
  return keys;
}

export function filterObjectKeys<V>(
  obj: Record<string, V>,
  predicate: ObjectPredicate<V>,
): Record<string, V> {
  const result: Record<string, V> = {};
  for (const key in obj) {
    const val = obj[key] as V;
    if (predicate(val, key)) {
      result[key] = val;
    }
  }
  return result;
}
