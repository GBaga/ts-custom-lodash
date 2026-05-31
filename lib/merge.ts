import type { PlainObject } from "./types";
import { isArray } from "./utils/iterate";

function isPlainObject(value: unknown): value is PlainObject {
  return typeof value === "object" && value !== null && !isArray(value);
}

export function merge<T extends PlainObject>(target: T, ...sources: Partial<T>[]): T {
  for (const source of sources) {
    for (const key in source) {
      const srcVal = source[key];
      const tgtVal = (target as PlainObject)[key];
      if (isPlainObject(srcVal) && isPlainObject(tgtVal)) {
        merge(tgtVal, srcVal as Partial<typeof tgtVal>);
      } else if (srcVal !== undefined) {
        (target as PlainObject)[key] = srcVal;
      }
    }
  }
  return target;
}
