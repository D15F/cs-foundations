# 10. Shelf item module

**Type:** Shelf milestone

**Done when:** `npm test -- m01/10` passes.

**Write your code in:** `item.ts`

## Prompt

Shelf: a typed `Item` module with add, update, filter, sort, and search functions, unit-tested from a script.

## Behavior

An `Item` is `{ id, title, tags, updatedAt }`. `updatedAt` is a number (milliseconds). `tags` is an array of strings.

Return new arrays. Do not mutate the input array or the item objects already in it.

- `addItem` appends `item`. If an item with that `id` is already in the list, throw an error whose message includes the id.
- `updateItem` shallow-merges `patch` into the item with that `id` and returns the new object in a new array. Other items stay as they are. If the `id` is missing, throw an error whose message includes the id. A patch replaces `tags` when `tags` is present; it does not append.
- `filterByTag` keeps items whose `tags` include `tag`, in the original order. The match is case-sensitive. It does not look at `title`.
- `sortByUpdated` returns a new array ordered by `updatedAt`. `"asc"` puts the smallest first. `"desc"` puts the largest first. When `updatedAt` ties, keep the original relative order.
- `searchItems` keeps items whose `title` contains `query`, case-insensitive. An empty query keeps every item. No match returns `[]`. The search does not look at `tags`.

Run this exercise with:

```bash
npm test -- m01/10
```

Do not edit the tests. They are the spec.
