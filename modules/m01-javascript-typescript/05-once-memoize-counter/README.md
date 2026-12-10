# 05. once, memoize, and a counter

**Type:** Exercise

**Done when:** `npm test -- m01/05` passes, and `answer.md` says what each inner function closes over.

**Write your code in:** `closures.ts`

**Write your explanation in:** `answer.md`

## Prompt

Write `once`, `memoize`, and a counter factory with closures, then say what each inner function closes over.

## Behavior

`once(fn)` returns a function. The first call that returns normally calls `fn` and remembers that return value. Later calls return the remembered value and do not call `fn`, even when the arguments change. If `fn` throws, that call does not count, and a later call may try again.

`memoize(fn)` takes a function of one argument. The returned function calls `fn` the first time it sees an argument, then returns the remembered result for that same argument. Different arguments are remembered separately, including `0`, `false`, `""`, `null`, `undefined`, and `NaN`. Two different objects are different arguments even when their contents match. The same object is the same argument. If `fn` throws, that call is not remembered.

`createCounter(start?)` returns `{ inc, dec, value }`. The count starts at `start`, or at `0` when `start` is omitted. `inc` adds one and returns the new count. `dec` subtracts one and returns the new count. `value` returns the count and leaves it unchanged. Counters created by separate calls do not share a count.

Do not edit the tests. They are the spec.
