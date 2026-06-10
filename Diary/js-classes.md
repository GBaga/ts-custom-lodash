# Developer Diary — JS Classes & Inheritance

## Day 1

### Setup & Directory Layout
- Created `/js-classes` directory under the root repository.
- Initialized `index.js` for our combined implementation.
- Setup a test runner in `js-classes/test.js` to execute validations locally.

### Key Decision: BaseBuilder Queue Infrastructure
- Chose to encapsulate the lazy evaluation pipeline within the base class `BaseBuilder` (implemented in ES5 constructor/prototype style).
- The base constructor initializes an operations array `this.queue = []`.
- Chainable prototype methods (`plus`, `minus`, `multiply`, `divide`) append a deferred calculation function to `this.queue` and return `this`.
- The subclass-specific operations are invoked via protected execution helper methods (`_plus`, `_minus`, `_multiply`, `_divide`) implemented by each subclass.
- The terminal `.get()` method drains the queue, updates the builder's internal state `this.value`, and returns it.

### Key Decision: ES6 vs ES5 Subclassing
- **`IntBuilder` (ES6 style)**:
  - Inherits from `BaseBuilder` via `class IntBuilder extends BaseBuilder`.
  - Relies on `super(value)` inside constructor.
  - Implements static utility `random(from, to)`.
- **`StringBuilder` (ES5 style)**:
  - Inherits from `BaseBuilder` by setting `StringBuilder.prototype = Object.create(BaseBuilder.prototype)`.
  - Properly restores the constructor link: `StringBuilder.prototype.constructor = StringBuilder`.
  - Leverages constructor stealing `BaseBuilder.call(this, value)` inside the `StringBuilder` constructor function.

### Key Decision: Substring Removal Without Replace
- For the `remove(str)` method of `StringBuilder`, the prompt forbids using `replace` or `replaceAll`.
- I implemented this using `currentValue.split(str).join('')`, which is a robust, cross-browser compatible method that avoids standard replacement APIs entirely.

### Verification & Compliance
- The solution strictly contains zero comments in [index.js](file:///Users/gbaga/Documents/GitHub/rs/ts-custom-lodash/js-classes/index.js) to avoid the -10 point penalty.
- Local assertions verified correct execution and verified that lazy evaluation holds off processing until `get()` is called.
