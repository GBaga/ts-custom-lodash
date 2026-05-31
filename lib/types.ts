export type Predicate<T> = (value: T, index: number) => boolean;

export type ObjectPredicate<V> = (value: V, key: string) => boolean;

export type MapFn<T, U> = (value: T, index: number) => U;

export type PlainObject = Record<string, unknown>;

export type Pairs<V> = [string, V][];
