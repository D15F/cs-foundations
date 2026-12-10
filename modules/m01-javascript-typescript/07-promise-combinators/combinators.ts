export class TimeoutError extends Error {
  readonly ms: number;

  constructor(ms: number) {
    super(`Timed out after ${ms}ms`);
    this.name = "TimeoutError";
    this.ms = ms;
  }
}

export function all<T>(values: readonly (T | Promise<T>)[]): Promise<T[]> {
  void values;
  throw new Error("Not implemented");
}

export function race<T>(values: readonly (T | Promise<T>)[]): Promise<T> {
  void values;
  throw new Error("Not implemented");
}

export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  void promise;
  void ms;
  throw new Error("Not implemented");
}
