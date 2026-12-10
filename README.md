# CS Foundations

Hands-on workspace for Daniel Fletcher's CS Foundations roadmap. You write every solution. This repo contains the prompts, starter files, and tests.

## How an exercise works

1. Open `modules/` and do the next exercise in order. Module 1 is `modules/m01-javascript-typescript/`. The folder numbers are the order.
2. Read that folder's `README.md`. It has the prompt, the type, a **Done when** line, and where to write your answer.
3. Write your code in the stub, or fill in `answer.md` for a predict-and-explain exercise. Stubs throw `Not implemented` until you replace them.
4. Run the tests for that exercise. Do not change the tests to force a pass.
5. Commit with a message like `m01/05: once, memoize, counter`.
6. Push to a branch and open a pull request, or push straight to `main`.
7. Tell your coach in chat. Your coach reviews the work in pull request comments.

The Notion **Exercises** database is the checklist. Tick an exercise **Done** there after you have pushed it.

Predict-the-output exercises have no unit tests. Write the prediction in `answer.md` before you run the snippet.

## Run the tests

The tooling is Node, TypeScript, and Vitest. Install dependencies with npm.

```bash
npm install
npm test
```

`npm test` runs every exercise that has tests. To run one exercise, pass its module and number:

```bash
npm test -- m01/05
```

That example runs only `modules/m01-javascript-typescript/05-once-memoize-counter/`.

Typecheck the workspace:

```bash
npm run typecheck
```

`npm run typecheck` stays failing until exercise 8's types match the type tests. That failure is the exercise 8 spec, not a broken setup. Running `npm test -- m01/05` does not wait on exercise 8.

Unimplemented stubs fail their tests. That is expected until you write the exercise.

Watch mode, if you want it:

```bash
npm run test:watch -- m01/05
```

## What belongs in git

Commit your solution code and filled-in `answer.md` files. `node_modules/` stays out of git.

## Capstone

Exercise 9 is marked **No AI help** at the top of its README. Follow that note before you start it.
