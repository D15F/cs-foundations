export type Item = {
  id: string;
  title: string;
  tags: string[];
  updatedAt: number;
};

export function addItem(items: readonly Item[], item: Item): Item[] {
  void items;
  void item;
  throw new Error("Not implemented");
}

export function updateItem(
  items: readonly Item[],
  id: string,
  patch: Partial<Pick<Item, "title" | "tags" | "updatedAt">>,
): Item[] {
  void items;
  void id;
  void patch;
  throw new Error("Not implemented");
}

export function filterByTag(items: readonly Item[], tag: string): Item[] {
  void items;
  void tag;
  throw new Error("Not implemented");
}

export function sortByUpdated(items: readonly Item[], direction: "asc" | "desc"): Item[] {
  void items;
  void direction;
  throw new Error("Not implemented");
}

export function searchItems(items: readonly Item[], query: string): Item[] {
  void items;
  void query;
  throw new Error("Not implemented");
}
