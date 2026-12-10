import { describe, expect, it, vi } from "vitest";
import { createCounter, memoize, once } from "./closures";

describe("once", () => {
  it("calls the function once and keeps returning the first result", () => {
    const fn = vi.fn((left: number, right: number) => left + right);
    const wrapped = once(fn);

    expect(wrapped(1, 2)).toBe(3);
    expect(wrapped(9, 9)).toBe(3);
    expect(wrapped(1, 2)).toBe(3);
    expect(fn).toHaveBeenCalledTimes(1);
    expect(fn).toHaveBeenCalledWith(1, 2);
  });

  it("remembers undefined and does not call the function again", () => {
    const fn = vi.fn(() => undefined);
    const wrapped = once(fn);

    expect(wrapped()).toBeUndefined();
    expect(wrapped()).toBeUndefined();
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("tries again when the function throws", () => {
    const fn = vi.fn();
    fn.mockImplementationOnce(() => {
      throw new Error("fail");
    });
    fn.mockImplementationOnce(() => "ok");
    const wrapped = once(fn);

    expect(() => wrapped()).toThrow("fail");
    expect(wrapped()).toBe("ok");
    expect(wrapped()).toBe("ok");
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("gives each wrapped function its own memory", () => {
    const fn = vi.fn((value: string) => value.toUpperCase());
    const first = once(fn);
    const second = once(fn);

    expect(first("a")).toBe("A");
    expect(second("b")).toBe("B");
    expect(fn).toHaveBeenCalledTimes(2);
  });
});

describe("memoize", () => {
  it("caches by argument and calls through again for a new argument", () => {
    const fn = vi.fn((value: number) => value * value);
    const cached = memoize(fn);

    expect(cached(3)).toBe(9);
    expect(cached(3)).toBe(9);
    expect(cached(4)).toBe(16);
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("treats 0, false, empty string, null, and undefined as real keys", () => {
    const fn = vi.fn((value: number | boolean | string | null | undefined) => `v:${String(value)}`);
    const cached = memoize(fn);

    expect(cached(0)).toBe("v:0");
    expect(cached(0)).toBe("v:0");
    expect(cached(false)).toBe("v:false");
    expect(cached("")).toBe("v:");
    expect(cached(null)).toBe("v:null");
    expect(cached(undefined)).toBe("v:undefined");
    expect(cached(0)).toBe("v:0");
    expect(fn).toHaveBeenCalledTimes(5);
  });

  it("caches NaN as one key", () => {
    const fn = vi.fn((value: number) => value);
    const cached = memoize(fn);

    expect(cached(NaN)).toBeNaN();
    expect(cached(NaN)).toBeNaN();
    expect(fn).toHaveBeenCalledTimes(1);
  });

  it("caches objects by reference", () => {
    const fn = vi.fn((value: { n: number }) => value.n + 1);
    const cached = memoize(fn);
    const item = { n: 1 };
    const copy = { n: 1 };

    expect(cached(item)).toBe(2);
    item.n = 10;
    expect(cached(item)).toBe(2);
    expect(cached(copy)).toBe(2);
    expect(fn).toHaveBeenCalledTimes(2);
  });

  it("does not cache a throw", () => {
    let calls = 0;
    const cached = memoize((value: number) => {
      calls += 1;
      if (calls === 1) {
        throw new Error("nope");
      }
      return value + 1;
    });

    expect(() => cached(1)).toThrow("nope");
    expect(cached(1)).toBe(2);
    expect(cached(1)).toBe(2);
    expect(calls).toBe(2);
  });
});

describe("createCounter", () => {
  it("starts at 0 and returns the new count from inc and dec", () => {
    const counter = createCounter();

    expect(counter.value()).toBe(0);
    expect(counter.inc()).toBe(1);
    expect(counter.inc()).toBe(2);
    expect(counter.value()).toBe(2);
    expect(counter.dec()).toBe(1);
    expect(counter.value()).toBe(1);
  });

  it("starts at the given number", () => {
    const counter = createCounter(10);

    expect(counter.value()).toBe(10);
    expect(counter.dec()).toBe(9);
    expect(counter.inc()).toBe(10);
  });

  it("keeps counters independent", () => {
    const first = createCounter();
    const second = createCounter(5);

    expect(first.inc()).toBe(1);
    expect(second.inc()).toBe(6);
    expect(first.dec()).toBe(0);
    expect(second.value()).toBe(6);
    expect(first.value()).toBe(0);
  });

  it("does not change the count when value is read", () => {
    const counter = createCounter(3);
    expect(counter.value()).toBe(3);
    expect(counter.value()).toBe(3);
  });
});
