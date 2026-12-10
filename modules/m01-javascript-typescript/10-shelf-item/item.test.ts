import { describe, expect, it } from "vitest";
import { addItem, filterByTag, searchItems, sortByUpdated, updateItem, type Item } from "./item";

function item(overrides: Partial<Item> = {}): Item {
  return {
    id: "a",
    title: "Blue Lamp",
    tags: ["home"],
    updatedAt: 10,
    ...overrides,
  };
}

function clone(items: readonly Item[]): Item[] {
  const copy: Item[] = [];
  for (const entry of items) {
    copy.push({ ...entry, tags: [...entry.tags] });
  }
  return copy;
}

function ids(items: readonly Item[]): string[] {
  const result: string[] = [];
  for (const entry of items) {
    result.push(entry.id);
  }
  return result;
}

describe("addItem", () => {
  it("appends an item in a new array", () => {
    const items = [item({ id: "a" })];
    const before = clone(items);
    const added = item({ id: "b", title: "Desk" });
    const next = addItem(items, added);

    expect(next).not.toBe(items);
    expect(ids(next)).toEqual(["a", "b"]);
    expect(next[1]).toBe(added);
    expect(items).toEqual(before);
  });

  it("adds to an empty shelf", () => {
    const added = item();
    expect(addItem([], added)).toEqual([added]);
  });

  it("throws when the id already exists and leaves the list alone", () => {
    const items = [item({ id: "a1" }), item({ id: "a2", title: "Desk" })];
    const before = clone(items);
    expect(() => addItem(items, item({ id: "a1", title: "Other" }))).toThrow(/a1/);
    expect(items).toEqual(before);
  });
});

describe("updateItem", () => {
  it("merges a patch into a new object and leaves the rest in place", () => {
    const items = [
      item({ id: "a", title: "Old", tags: ["x"], updatedAt: 1 }),
      item({ id: "b", title: "Other", tags: ["y"], updatedAt: 2 }),
    ];
    const before = clone(items);
    const next = updateItem(items, "a", { title: "New" });

    expect(next).not.toBe(items);
    expect(next[0]).not.toBe(items[0]);
    expect(next[0]).toEqual({ id: "a", title: "New", tags: ["x"], updatedAt: 1 });
    expect(next[1]).toBe(items[1]);
    expect(items).toEqual(before);
  });

  it("replaces tags instead of appending them", () => {
    const items = [item({ id: "a", tags: ["x", "y"] })];
    const next = updateItem(items, "a", { tags: ["z"] });
    expect(next[0].tags).toEqual(["z"]);
    expect(items[0].tags).toEqual(["x", "y"]);
  });

  it("throws when the id is missing and leaves the list alone", () => {
    const items = [item({ id: "a" })];
    const before = clone(items);
    expect(() => updateItem(items, "missing", { title: "Nope" })).toThrow(/missing/);
    expect(items).toEqual(before);
  });
});

describe("filterByTag", () => {
  it("keeps matching tags in order and ignores the title", () => {
    const items = [
      item({ id: "a", title: "home", tags: ["office"] }),
      item({ id: "b", title: "Lamp", tags: ["home", "bright"] }),
      item({ id: "c", title: "Chair", tags: ["Home"] }),
      item({ id: "d", title: "Cord", tags: ["home"] }),
    ];
    const before = clone(items);
    const next = filterByTag(items, "home");

    expect(ids(next)).toEqual(["b", "d"]);
    expect(next).not.toBe(items);
    expect(items).toEqual(before);
  });

  it("returns an empty array when nothing matches", () => {
    expect(filterByTag([item()], "missing")).toEqual([]);
    expect(filterByTag([], "home")).toEqual([]);
  });
});

describe("sortByUpdated", () => {
  const items = [
    item({ id: "a", title: "A", updatedAt: 2 }),
    item({ id: "b", title: "B", updatedAt: 1 }),
    item({ id: "c", title: "C", updatedAt: 2 }),
    item({ id: "d", title: "D", updatedAt: 0 }),
  ];

  it("sorts ascending and keeps ties in their original order", () => {
    const before = clone(items);
    expect(ids(sortByUpdated(items, "asc"))).toEqual(["d", "b", "a", "c"]);
    expect(items).toEqual(before);
  });

  it("sorts descending and keeps ties in their original order", () => {
    expect(ids(sortByUpdated(items, "desc"))).toEqual(["a", "c", "b", "d"]);
  });

  it("returns a new array for a single item", () => {
    const only = [item()];
    const next = sortByUpdated(only, "asc");
    expect(next).toEqual(only);
    expect(next).not.toBe(only);
  });
});

describe("searchItems", () => {
  const items = [
    item({ id: "a", title: "Blue Lamp", tags: ["home"] }),
    item({ id: "b", title: "lamp shade", tags: [] }),
    item({ id: "c", title: "Desk", tags: ["lamp"] }),
  ];

  it("matches a case-insensitive title substring", () => {
    const before = clone(items);
    expect(ids(searchItems(items, "lamp"))).toEqual(["a", "b"]);
    expect(ids(searchItems(items, "LAMP"))).toEqual(["a", "b"]);
    expect(ids(searchItems(items, "blue"))).toEqual(["a"]);
    expect(items).toEqual(before);
  });

  it("returns every item for an empty query, in a new array", () => {
    const next = searchItems(items, "");
    expect(next).toEqual(items);
    expect(next).not.toBe(items);
  });

  it("returns an empty array when nothing matches", () => {
    expect(searchItems(items, "zzz")).toEqual([]);
  });
});
