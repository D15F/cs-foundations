# 07. Promise.all, Promise.race, and a timeout

**Type:** Exercise

**Done when:** `npm test -- m01/07` passes.

**Write your code in:** `combinators.ts`

## Prompt

Implement `Promise.all`, `Promise.race`, and a timeout helper without the built-in combinators.

## Behavior

`all(values)` returns a promise for the results, in the same order as `values`, even when a later value settles first. A plain (non-promise) value is allowed and becomes that result. An empty list resolves to `[]`. If any input rejects, the returned promise rejects with that reason. The earliest rejection wins when more than one input rejects.

`race(values)` settles with whichever input settles first, whether it fulfills or rejects. Plain values are allowed. An empty list never settles.

`withTimeout(promise, ms)` settles with `promise` when `promise` settles first. If the timer fires first, reject with a `TimeoutError` for that `ms`. `TimeoutError` is already defined in this file. An `ms` of `0` is still a timer, so a promise that is already settled wins over it.

You may use `new Promise`, `Promise.resolve`, and `Promise.reject`. Do not call `Promise.all`, `Promise.race`, `Promise.any`, or `Promise.allSettled`.

Do not edit the tests. They are the spec.
