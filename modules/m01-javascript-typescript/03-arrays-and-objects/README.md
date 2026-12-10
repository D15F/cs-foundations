# 03. Arrays and objects

**Type:** Foundations check

**Time:** about 20–30 minutes

**Done when:** `npm test -- m01/03` passes, and `answer.md` describes your loop, `map`, `filter`, and `reduce`.

**Write your code in:** `collections.ts`

**Write your explanation in:** `answer.md`

## Prompt

Create, read, update, and loop over an array of objects, then do the same with `map`, `filter`, and `reduce` written by hand.

## Behavior

A `Product` is `{ id, name, price, inStock }`. `price` is an integer number of cents.

- `createProduct` returns that object.
- `findProduct` returns the product with that `id`, or `undefined` when it is missing.
- `updatePrice` returns a new array. The product with that `id` is a new object with the new price. Other products stay as they are. The input array and the original product objects are not mutated. If the `id` is missing, return an array of the same products.
- `forEachProduct` calls `visit(product, index)` for each product, in order.
- `productNames` returns the names in order. Walk the array with a loop (`for`, `for...of`, or `while`).

Write these yourself. Do not call the built-in `map`, `filter`, or `reduce`.

- `map(items, fn)` returns a new array of `fn(item, index)` in order.
- `filter(items, fn)` returns a new array of the items where `fn(item, index)` is truthy, in order.
- `reduce(items, fn, initial)` starts from `initial`. For each item, the next accumulator is `fn(accumulator, item, index)`. An empty list returns `initial` and does not call `fn`.

Use your `map`, `filter`, and `reduce` for the three helpers below. Do not mutate the input.

- `inStockNames` returns the names of products whose `inStock` is true, in order.
- `totalPrice` returns the sum of every product's price.
- `discounted(products, percent)` returns new products. Each price is `Math.round(price * (100 - percent) / 100)`. `percent` is a whole number. Other fields stay the same.

Do not edit the tests. They are the spec.
