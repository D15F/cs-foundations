# 08. TypeScript types

**Type:** Exercise

**Done when:** `npm test -- m01/08` passes, `npm run typecheck` no longer reports this exercise, and `answer.md` notes why the union is discriminated and what the generic stands for.

**Write your types in:** `inbox.ts`

**Write your notes in:** `answer.md`

## Prompt

Add precise TypeScript types, including a discriminated union and a generic, to a small untyped module.

## What to change

`inbox.ts` already runs. The functions are full of `any`. Replace the `any`s with precise types. Keep the runtime behavior the same.

The module needs:

- A discriminated union for tickets and notes, used by `summarize` and `indexById`. A ticket priority is `"low"`, `"normal"`, or `"high"`.
- A generic on `firstItem`.

The type tests in `inbox.test.ts` are the spec for those types. `npm run typecheck` runs `tsc --noEmit` and includes those tests, so it fails until the types match.

Do not edit the tests.
