export function once<A extends unknown[], R>(fn: (...args: A) => R): (...args: A) => R {
  void fn;
  throw new Error("Not implemented");
}

export function memoize<A, R>(fn: (arg: A) => R): (arg: A) => R {
  void fn;
  throw new Error("Not implemented");
}

export type Counter = {
  inc(): number;
  dec(): number;
  value(): number;
};

export function createCounter(start?: number): Counter {
  void start;
  throw new Error("Not implemented");
}
