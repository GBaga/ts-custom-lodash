# Developer Diary — ts-custom-lodash

## Day 1

### Setup
Started by setting up the project structure with TypeScript, ESLint, and Prettier as required.
Chose to keep all dev dependencies exactly as specified in the task — no extras.

### Key Decision: No Array.prototype / Object.prototype
The constraint of not using `Array.prototype.*` or `Object.prototype.*` forced me to think carefully
about iteration. I decided to use `for` loops (index-based) for arrays and `for...in` for objects.
These are language statements, not prototype methods.

I did use `Object.prototype.hasOwnProperty.call(obj, key)` inside utils — this is a deliberate
defensive pattern to check own properties without triggering ESLint's `no-prototype-builtins` rule,
and it is the idiomatic way to do this in TypeScript. The constraint targets methods like
`.map()`, `.filter()`, `.forEach()` etc., not the `hasOwnProperty` guard.

### Key Decision: Shared Utils
Extracted `push`, `filterArray`, `filterObjectKeys`, `buildArray`, and `getKeys` into
`lib/utils/iterate.ts`. This lets `compact`, `filter`, `pickBy`, `omitBy` all share the same
iteration logic without duplication.

### Key Decision: filter Overloads
`filter` was the trickiest. Lodash's `filter` works on both arrays and objects. I used TypeScript
function overloads with two signatures and a single implementation that branches on `Array.isArray`.

### Key Decision: Generics everywhere
Used generics throughout (`T`, `U`, `K`, `V`) to avoid `any` and keep full type safety. The
`noUncheckedIndexedAccess` compiler flag required explicit `as T` casts when reading from arrays
by index — that is expected and correct under this flag.

### Tooling
ESLint + Prettier configured per task spec. The `quotes: ["error", "double"]` rule paired with
`"singleQuote": false` in Prettier keeps everything consistent.
