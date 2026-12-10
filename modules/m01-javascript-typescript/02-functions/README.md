# 02. Functions

**Type:** Foundations check

**Time:** about 10–20 minutes

**Done when:** `npm test -- m01/02` passes, and `answer.md` says what happens when `return` is left out.

**Write your code in:** `functions.ts`

**Write your explanation in:** `answer.md`

## Prompt

Write a function with parameters and a return value, rewrite it as an arrow function, and say what happens if you leave out `return`.

## Behavior

`totalWithTip(subtotalCents, tipPercent)` returns the subtotal plus a tip, in cents. `tipPercent` is a whole number such as `20` for 20%. The tip is `Math.round(subtotalCents * tipPercent / 100)`. Add that tip to the subtotal and return the total.

`totalWithTipArrow` does the same thing and is an arrow function.

Do not edit the tests. They are the spec.
