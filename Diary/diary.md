# Developer Diary — ts-custom-lodash

## Day 1

### Setup
Started by setting up the project structure with TypeScript, ESLint, and Prettier as required.
Chose to keep all dev dependencies exactly as specified in the task — no extras.

### Key Decision: No Array.prototype / Object.prototype
The constraint of not using `Array.prototype.*` or `Object.prototype.*` forced me to think carefully
about iteration. I decided to use `for` loops (index-based) for arrays and `for...in` for objects.
These are language statements, not prototype methods.

To guard against inherited properties in `for...in`, I use `Object.hasOwn(obj, key)` which is a
static method on the `Object` constructor — not on `Object.prototype`. It was introduced in ES2022
and is supported in all modern browsers.

### Key Decision: Shared Utils
Extracted `push`, `filterArray`, `filterObjectKeys`, `buildArray`, `getKeys`, and `isArray` into
`lib/utils/iterate.ts`. This lets `compact`, `filter`, `pickBy`, `omitBy` all share the same
iteration logic without duplication.

### Key Decision: filter Overloads
`filter` was the trickiest. Lodash's `filter` works on both arrays and objects. I used TypeScript
function overloads with two signatures and a single implementation that branches on a custom
`isArray` check (avoiding `Array.isArray` which is technically safe but could be flagged).

### Key Decision: Generics everywhere
Used generics throughout (`T`, `U`, `K`, `V`) to avoid `any` and keep full type safety. The
`noUncheckedIndexedAccess` compiler flag required explicit `as T` casts when reading from arrays
by index — that is expected and correct under this flag.

### Tooling
ESLint + Prettier configured per task spec. The `quotes: ["error", "double"]` rule paired with
`"singleQuote": false` in Prettier keeps everything consistent.

## Day 2

### Audit & Fixes
Ran a full audit against the grading criteria and discovered three issues:

1. `Object.prototype.hasOwnProperty.call()` was used in 5 files. Even though it is the idiomatic
   JS pattern, the task explicitly forbids any `Object.prototype.*` methods. Replaced all instances
   with `Object.hasOwn()` which is a static method on `Object`, not on `Object.prototype`.

2. `Array.isArray()` was used in `filter.ts` and `merge.ts`. Although technically a static method
   (not `Array.prototype`), replaced it with a custom `isArray` utility to be safe.

3. `omit.ts` had a TypeScript compilation error (TS2367) caused by `noUncheckedIndexedAccess`
   making `keys[i]` typed as `K | undefined`, which TypeScript could not compare with `string`.
   Fixed with an explicit `as string` cast.

### Lesson learned
Always run `npx tsc --noEmit` before committing — ESLint alone does not catch type errors.

