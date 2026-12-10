export class MyPromise<T> {
  constructor(
    executor: (
      resolve: (value: T | MyPromise<T>) => void,
      reject: (reason?: unknown) => void,
    ) => void,
  ) {
    void executor;
    throw new Error("Not implemented");
  }

  then<R = T>(
    onFulfilled?: ((value: T) => R | MyPromise<R>) | null,
    onRejected?: ((reason: unknown) => R | MyPromise<R>) | null,
  ): MyPromise<R> {
    void onFulfilled;
    void onRejected;
    throw new Error("Not implemented");
  }

  catch<R = never>(onRejected: (reason: unknown) => R | MyPromise<R>): MyPromise<R> {
    void onRejected;
    throw new Error("Not implemented");
  }

  finally(onFinally: () => unknown): MyPromise<T> {
    void onFinally;
    throw new Error("Not implemented");
  }

  static resolve<T>(value: T | MyPromise<T>): MyPromise<T> {
    void value;
    throw new Error("Not implemented");
  }

  static reject<T = never>(reason?: unknown): MyPromise<T> {
    void reason;
    throw new Error("Not implemented");
  }
}
