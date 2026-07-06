# Developer's Diary: Basic Testing Task

## Overview
This diary logs the decisions made and challenges encountered while implementing unit tests for the EPAM short-track basic testing task.

## Decisions per Sub-task

### 01-simple-tests
- Used basic `expect().toBe()` and `expect().toBeNull()` matchers to check the return values of the calculator.
- Wrote independent test blocks for each mathematical operation to maintain clean and isolated test output.

### 02-table-tests
- Used Jest's `test.each` API combined with an array of objects representing test cases.
- This approach proved significantly cleaner than writing repetitive test blocks for each arithmetic operation.

### 03-error-handling-async
- Encountered different ways Jest handles errors.
- Used `expect(() => fn()).toThrow()` for synchronous code that throws errors.
- Used `await expect(fn()).resolves.toBe()` and `await expect(fn()).rejects.toThrow()` for asynchronous code handling promises.

### 04-test-class
- **Challenge:** Testing the `fetchBalance` method involved `lodash.random` which creates non-deterministic results.
- **Solution:** I mocked `lodash` globally and used `jest.spyOn(lodash, 'random')` to control its output deterministically for testing `fetchBalance`.
- **Challenge:** Testing `synchronizeBalance` required controlling what `fetchBalance` returns without actually invoking the random number generator again.
- **Solution:** Instead of mocking `lodash.random` here, I used `jest.spyOn(account, 'fetchBalance')` directly on the `account` instance. This completely isolates `synchronizeBalance` from the internals of `fetchBalance`.

### 05-partial-mocking
- Used the `jest.mock` factory function.
- In order to keep `unmockedFunction` working as intended, I used `jest.requireActual` to spread the original module properties, and then selectively mocked the specific functions `mockOne`, `mockTwo`, and `mockThree` with `jest.fn()`.

### 06-mocking-node-api
- **Challenge:** Testing code that uses `setTimeout` and `setInterval` without waiting real time.
- **Solution:** Used `jest.useFakeTimers()` in `beforeAll` and `jest.advanceTimersByTime()` to fast-forward time programmatically.
- Mocked the `fs` and `fs/promises` modules to simulate reading files without actually touching the disk.

### 07-mocking-lib-api
- **Challenge:** `throttledGetDataFromApi` wraps the fetch function in a lodash `throttle`, which could interfere with testing by ignoring repeated calls.
- **Solution:** I explicitly mocked `lodash` to replace `throttle` with a pass-through function `jest.fn((fn) => fn)`. This removed the time-delay complexity while letting me verify the axios behavior.

### 08-snapshot-testing
- Demonstrated two forms of equality checking: `toStrictEqual` for explicit structural comparison, and `toMatchSnapshot` for auto-generated serialization.

## Key Learnings
- **AAA Pattern:** Following the Arrange-Act-Assert pattern consistently made tests very readable.
- **Mock Cleanup:** It is critical to use `jest.clearAllMocks()` in `beforeEach` and restore spies using `mockRestore()` to prevent side effects leaking between test cases.
