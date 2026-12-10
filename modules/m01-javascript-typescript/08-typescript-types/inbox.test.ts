import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { expectTypeOf, expect, it } from "vitest";
import { createNote, createTicket, firstItem, indexById, summarize } from "./inbox";

type Priority = "low" | "normal" | "high";

type Ticket = {
  kind: "ticket";
  id: string;
  title: string;
  priority: Priority;
};

type Note = {
  kind: "note";
  id: string;
  body: string;
};

type Item = Ticket | Note;

it("keeps the runtime behavior", () => {
  expect(createTicket("t1", "Leak", "high")).toEqual({
    kind: "ticket",
    id: "t1",
    title: "Leak",
    priority: "high",
  });
  expect(createNote("n1", "hello")).toEqual({
    kind: "note",
    id: "n1",
    body: "hello",
  });
  expect(summarize(createTicket("t1", "Leak", "high"))).toBe("high: Leak");
  expect(summarize(createNote("n1", "hello"))).toBe("hello");
  expect(firstItem([10, 20])).toBe(10);
  expect(firstItem(["a"])).toBe("a");
  expect(firstItem([])).toBeUndefined();
  expect(
    indexById([createNote("n1", "hello"), createTicket("t1", "Leak", "low")]),
  ).toEqual({
    n1: { kind: "note", id: "n1", body: "hello" },
    t1: { kind: "ticket", id: "t1", title: "Leak", priority: "low" },
  });
});

it("adds a discriminated union and a generic", () => {
  expectTypeOf(createTicket).parameters.toEqualTypeOf<[string, string, Priority]>();
  expectTypeOf(createTicket("t1", "Leak", "high")).toEqualTypeOf<Ticket>();
  expectTypeOf(createNote).parameters.toEqualTypeOf<[string, string]>();
  expectTypeOf(createNote("n1", "hello")).toEqualTypeOf<Note>();
  expectTypeOf(summarize).parameters.toEqualTypeOf<[Item]>();
  expectTypeOf(summarize).returns.toEqualTypeOf<string>();
  expectTypeOf(firstItem([1, 2, 3])).toEqualTypeOf<number | undefined>();
  expectTypeOf(firstItem(["a", "b"])).toEqualTypeOf<string | undefined>();
  expectTypeOf(indexById).parameters.toEqualTypeOf<[Item[]]>();
  expectTypeOf(
    indexById([createNote("n1", "hello"), createTicket("t1", "Leak", "low")]),
  ).toEqualTypeOf<Record<string, Item>>();

  const tsc = fileURLToPath(new URL("../../../node_modules/typescript/bin/tsc", import.meta.url));
  const project = fileURLToPath(new URL("./tsconfig.json", import.meta.url));
  const result = spawnSync(process.execPath, [tsc, "--noEmit", "--pretty", "false", "-p", project], {
    encoding: "utf8",
  });
  const output = `${result.stdout ?? ""}${result.stderr ?? ""}`;
  expect(result.status, output).toBe(0);
});
