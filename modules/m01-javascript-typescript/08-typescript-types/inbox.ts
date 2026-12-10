export function createTicket(id: any, title: any, priority: any): any {
  return { kind: "ticket", id, title, priority };
}

export function createNote(id: any, body: any): any {
  return { kind: "note", id, body };
}

export function summarize(item: any): any {
  if (item.kind === "ticket") {
    return `${item.priority}: ${item.title}`;
  }
  return item.body;
}

export function firstItem<T>(items: any): any {
  return items[0];
}

export function indexById(items: any): any {
  const out: any = {};
  for (const item of items) {
    out[item.id] = item;
  }
  return out;
}
