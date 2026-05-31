export function omit<T extends Record<string, unknown>, K extends keyof T>(
  obj: T,
  keys: K[],
): Omit<T, K> {
  const result = {} as Omit<T, K>;
  for (const key in obj) {
    let excluded = false;
    for (let i = 0; i < keys.length; i++) {
      if ((keys[i] as string) === key) {
        excluded = true;
        break;
      }
    }
    if (!excluded) {
      (result as Record<string, unknown>)[key] = obj[key];
    }
  }
  return result;
}
