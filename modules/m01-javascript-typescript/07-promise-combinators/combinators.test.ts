import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { TimeoutError, all, race, withTimeout } from "./combinators";

type Deferred<T> = {
  promise: Promise<T>;
  resolve: (value: T) => void;
  reject: (reason?: unknown) => void;
};

function settledRejection<T = never>(reason: unknown): Promise<T> {
  const promise = Promise.reject<T>(reason);
  promise.catch(() => {});
  return promise;
}

function deferred<T>(): Deferred<T> {
  let resolve: (value: T) => void = () => {};
  let reject: (reason?: unknown) => void = () => {};
  const promise = new Promise<T>((res, rej) => {
    resolve = res;
    reject = rej;
  });
  return { promise, resolve, reject };
}

async function flush(): Promise<void> {
  await Promise.resolve();
  await Promise.resolve();
}

describe("all", () => {
  it("resolves an empty list", async () => {
    await expect(all([])).resolves.toEqual([]);
  });

  it("keeps input order when values settle out of order", async () => {
    const first = deferred<string>();
    const second = deferred<string>();
    const pending = all([first.promise, second.promise, "c"]);

    second.resolve("b");
    await flush();
    let settled = false;
    void pending.then(() => {
      settled = true;
    });
    await flush();
    expect(settled).toBe(false);

    first.resolve("a");
    await expect(pending).resolves.toEqual(["a", "b", "c"]);
  });

  it("accepts plain values mixed with promises", async () => {
    await expect(all([1, Promise.resolve(2), 3])).resolves.toEqual([1, 2, 3]);
  });

  it("rejects with the earliest rejection", async () => {
    const first = deferred<number>();
    const second = deferred<number>();
    const pending = all([first.promise, second.promise]);

    second.reject(new Error("second"));
    await expect(pending).rejects.toThrow("second");
    first.resolve(1);
  });

  it("keeps the first rejection when both inputs are already rejected", async () => {
    const pending = all([
      settledRejection(new Error("first")),
      settledRejection(new Error("second")),
    ]);
    await expect(pending).rejects.toThrow("first");
  });

  it("rejects with a non-Error reason", async () => {
    await expect(all([Promise.resolve(1), settledRejection("nope")])).rejects.toBe("nope");
  });

  it("does not call the built-in combinators", () => {
    const source = readFileSync(new URL("./combinators.ts", import.meta.url), "utf8");
    expect(source).not.toMatch(/Promise\s*\.\s*(all|race|any|allSettled)\s*\(/);
  });
});

describe("race", () => {
  it("fulfills with the first input to fulfill", async () => {
    const first = deferred<string>();
    const second = deferred<string>();
    const pending = race([first.promise, second.promise]);

    second.resolve("b");
    await expect(pending).resolves.toBe("b");
    first.resolve("a");
    await flush();
    await expect(pending).resolves.toBe("b");
  });

  it("rejects when the first settlement is a rejection", async () => {
    const first = deferred<string>();
    const second = deferred<string>();
    const pending = race([first.promise, second.promise]);

    first.reject(new Error("a"));
    await expect(pending).rejects.toThrow("a");
    second.resolve("b");
  });

  it("lets a plain value win against a pending promise", async () => {
    const pending = deferred<number>();
    await expect(race([pending.promise, 1])).resolves.toBe(1);
  });

  it("settles already-ready inputs in list order", async () => {
    await expect(race([Promise.resolve("p"), "value"])).resolves.toBe("p");
    await expect(race(["value", Promise.resolve("p")])).resolves.toBe("value");
  });

  it("does not settle an empty list", async () => {
    let settled = false;
    void race([]).then(
      () => {
        settled = true;
      },
      () => {
        settled = true;
      },
    );
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(settled).toBe(false);
  });
});

describe("withTimeout", () => {
  it("returns the value when the promise settles first", async () => {
    const pending = deferred<string>();
    const result = withTimeout(pending.promise, 50);
    pending.resolve("ok");
    await expect(result).resolves.toBe("ok");
  });

  it("lets an already settled promise win over a zero delay", async () => {
    await expect(withTimeout(Promise.resolve("now"), 0)).resolves.toBe("now");
    await expect(withTimeout(settledRejection(new Error("already")), 0)).rejects.toThrow("already");
  });

  it("rejects with the original reason when the promise rejects first", async () => {
    const result = withTimeout(settledRejection(new Error("nope")), 50);
    await expect(result).rejects.toThrow("nope");
  });

  it("rejects with TimeoutError when the timer fires first", async () => {
    const pending = deferred<string>();
    const result = withTimeout(pending.promise, 25);
    const assertion = expect(result).rejects.toBeInstanceOf(TimeoutError);
    await new Promise((resolve) => setTimeout(resolve, 40));
    const error = await result.catch((caught: unknown) => caught);
    expect(error).toMatchObject({ name: "TimeoutError", ms: 25 });
    await assertion;
    pending.resolve("late");
  });
});
