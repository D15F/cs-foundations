# No AI help

Implement this yourself. Do not use an AI assistant, generated code, or Copilot for this exercise.

# 09. Promise from scratch

**Type:** Capstone

**Done when:** `npm test -- m01/09` passes, and you have also tried a few chains by hand in a scratch file or the Node REPL.

**Write your code in:** `my-promise.ts`

## Prompt

Implement `Promise` from scratch: `then`, `catch`, `finally`, chaining, and microtask timing, then test it by hand.

## Behavior

`MyPromise` is your promise. Build the state yourself. Callbacks run on a later turn of the microtask queue, including when the promise is already settled. Do not wrap the built-in `Promise`.

- The executor runs immediately. `resolve` and `reject` are ignored after the first settlement. If `resolve` is given a `MyPromise`, adopt its result. If the executor throws, the promise rejects with that error.
- `then(onFulfilled, onRejected)` returns a new `MyPromise`. A thrown callback rejects that promise. A returned `MyPromise` is adopted. A missing `onFulfilled` passes the value through. A missing `onRejected` passes the rejection through.
- `catch(onRejected)` handles a rejection and returns a promise for the callback's result.
- `finally(onFinally)` runs after fulfillment and after rejection. The original value or reason is kept. If the callback throws, or returns a rejected `MyPromise`, that rejection wins. If it returns a pending `MyPromise`, wait for it before continuing.
- `MyPromise.resolve` and `MyPromise.reject` create settled promises. `resolve` of a `MyPromise` adopts it.

You only need to unwrap `MyPromise`. Other thenables can be treated as plain values.

When the tests pass, chain a few cases by hand. You do not need to commit the scratch file.

Do not edit the tests. They are the spec.
