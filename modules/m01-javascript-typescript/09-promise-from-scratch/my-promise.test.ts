import { describe, expect, it } from "vitest";
import { MyPromise } from "./my-promise";

async function flush(times = 8): Promise<void> {
  for (let i = 0; i < times; i += 1) {
    await Promise.resolve();
  }
}

describe("constructor", () => {
  it("runs the executor immediately", async () => {
    const order: string[] = [];
    const promise = new MyPromise<number>((resolve) => {
      order.push("executor");
      resolve(1);
    });
    order.push("after");
    expect(order).toEqual(["executor", "after"]);
    await expect(promise).resolves.toBe(1);
  });

  it("rejects when the executor throws", async () => {
    const promise = new MyPromise(() => {
      throw new Error("boom");
    });
    await expect(promise).rejects.toThrow("boom");
  });

  it("ignores a second resolve", async () => {
    const promise = new MyPromise<number>((resolve) => {
      resolve(1);
      resolve(2);
    });
    await expect(promise).resolves.toBe(1);
  });

  it("ignores a reject after resolve", async () => {
    const promise = new MyPromise<number>((resolve, reject) => {
      resolve(1);
      reject(new Error("late"));
    });
    await expect(promise).resolves.toBe(1);
  });

  it("ignores a second reject", async () => {
    const promise = new MyPromise((_resolve, reject) => {
      reject(new Error("first"));
      reject(new Error("second"));
    });
    await expect(promise).rejects.toThrow("first");
  });

  it("adopts a MyPromise passed to resolve", async () => {
    const inner = MyPromise.resolve(7);
    const promise = new MyPromise<number>((resolve) => {
      resolve(inner);
    });
    await expect(promise).resolves.toBe(7);
  });

  it("adopts a rejection from a MyPromise passed to resolve", async () => {
    const inner = MyPromise.reject<number>(new Error("inner"));
    const promise = new MyPromise<number>((resolve) => {
      resolve(inner);
    });
    await expect(promise).rejects.toThrow("inner");
  });
});

describe("then", () => {
  it("runs callbacks after the current synchronous turn", async () => {
    const order: string[] = [];
    const promise = new MyPromise<number>((resolve) => {
      order.push("executor");
      resolve(1);
    });
    promise.then(() => {
      order.push("then");
    });
    queueMicrotask(() => {
      order.push("queued-after");
    });
    order.push("sync");
    await promise;
    await flush();
    expect(order).toEqual(["executor", "sync", "then", "queued-after"]);
  });

  it("runs listeners registered before resolve, in order, as microtasks", async () => {
    const order: string[] = [];
    let resolvePromise: (value: number) => void = () => {};
    const promise = new MyPromise<number>((resolve) => {
      resolvePromise = resolve;
    });
    promise.then(() => {
      order.push("a");
    });
    promise.then(() => {
      order.push("b");
    });
    order.push("sync");
    resolvePromise(1);
    order.push("after-resolve");
    await promise;
    expect(order).toEqual(["sync", "after-resolve", "a", "b"]);
  });

  it("chains returned values", async () => {
    const result = MyPromise.resolve(2)
      .then((value) => value + 1)
      .then((value) => value * 3);
    await expect(result).resolves.toBe(9);
  });

  it("adopts a MyPromise returned from then", async () => {
    const result = MyPromise.resolve(1).then((value) => MyPromise.resolve(value + 10));
    await expect(result).resolves.toBe(11);
  });

  it("rejects the chain when then returns a rejected MyPromise", async () => {
    const result = MyPromise.resolve(1).then(() => MyPromise.reject(new Error("inner")));
    await expect(result).rejects.toThrow("inner");
  });

  it("rejects the chain when the callback throws", async () => {
    const result = MyPromise.resolve(1).then(() => {
      throw new Error("callback");
    });
    await expect(result).rejects.toThrow("callback");
  });

  it("passes a fulfillment through when onFulfilled is missing", async () => {
    const result = MyPromise.resolve(5).then();
    await expect(result).resolves.toBe(5);
  });

  it("passes a rejection through when onRejected is missing", async () => {
    const result = MyPromise.reject<number>(new Error("x")).then((value) => value);
    await expect(result).rejects.toThrow("x");
  });

  it("schedules a following then after a queueMicrotask that was queued first", async () => {
    const order: string[] = [];
    MyPromise.resolve("go")
      .then(() => {
        order.push("a");
      })
      .then(() => {
        order.push("b");
      });
    queueMicrotask(() => {
      order.push("micro");
    });
    order.push("sync");
    await flush();
    expect(order).toEqual(["sync", "a", "micro", "b"]);
  });

  it("returns a new promise", () => {
    const promise = MyPromise.resolve(1);
    expect(promise.then((value) => value)).not.toBe(promise);
  });
});

describe("catch", () => {
  it("recovers from a rejection", async () => {
    const result = MyPromise.reject<number>(new Error("x")).catch(() => 2);
    await expect(result).resolves.toBe(2);
  });

  it("chains after a recovery", async () => {
    const result = MyPromise.reject<number>(new Error("x"))
      .catch(() => 2)
      .then((value) => value + 1);
    await expect(result).resolves.toBe(3);
  });

  it("does not run when the promise fulfills", async () => {
    let called = false;
    const result = MyPromise.resolve(1).catch(() => {
      called = true;
      return 0;
    });
    await expect(result).resolves.toBe(1);
    expect(called).toBe(false);
  });

  it("rejects when the catch callback throws", async () => {
    const result = MyPromise.reject(new Error("x")).catch(() => {
      throw new Error("still");
    });
    await expect(result).rejects.toThrow("still");
  });

  it("keeps a non-Error rejection reason", async () => {
    await expect(MyPromise.reject("nope")).rejects.toBe("nope");
  });
});

describe("finally", () => {
  it("runs after fulfillment and keeps the value", async () => {
    const seen: string[] = [];
    const result = MyPromise.resolve("keep").finally(() => {
      seen.push("finally");
      return "ignore";
    });
    await expect(result).resolves.toBe("keep");
    expect(seen).toEqual(["finally"]);
  });

  it("runs after rejection and keeps the reason", async () => {
    const seen: string[] = [];
    const result = MyPromise.reject(new Error("x")).finally(() => {
      seen.push("finally");
    });
    await expect(result).rejects.toThrow("x");
    expect(seen).toEqual(["finally"]);
  });

  it("rejects when the callback throws", async () => {
    const result = MyPromise.resolve(1).finally(() => {
      throw new Error("from-finally");
    });
    await expect(result).rejects.toThrow("from-finally");
  });

  it("rejects when the callback returns a rejected MyPromise", async () => {
    const result = MyPromise.resolve("keep").finally(() => MyPromise.reject(new Error("from-finally")));
    await expect(result).rejects.toThrow("from-finally");
  });

  it("waits for a pending MyPromise returned from the callback", async () => {
    let release: () => void = () => {};
    const gate = new MyPromise<void>((resolve) => {
      release = resolve;
    });
    let seen: string | undefined;
    const pending = MyPromise.resolve("keep")
      .finally(() => gate)
      .then((value) => {
        seen = value;
      });

    await flush();
    expect(seen).toBeUndefined();
    release();
    await pending;
    expect(seen).toBe("keep");
  });

  it("runs before the next then", async () => {
    const order: string[] = [];
    await MyPromise.resolve("v")
      .finally(() => {
        order.push("finally");
      })
      .then(() => {
        order.push("after");
      });
    expect(order).toEqual(["finally", "after"]);
  });
});

describe("static helpers", () => {
  it("resolves a plain value", async () => {
    await expect(MyPromise.resolve(4)).resolves.toBe(4);
  });

  it("adopts a MyPromise", async () => {
    const inner = MyPromise.resolve(7);
    await expect(MyPromise.resolve(inner)).resolves.toBe(7);
  });

  it("rejects with the given reason", async () => {
    await expect(MyPromise.reject(new Error("no"))).rejects.toThrow("no");
  });
});
