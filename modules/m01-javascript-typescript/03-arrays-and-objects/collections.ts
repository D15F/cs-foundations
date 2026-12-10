export type Product = {
  id: string;
  name: string;
  price: number;
  inStock: boolean;
};

export function createProduct(id: string, name: string, price: number, inStock: boolean): Product {
  void id;
  void name;
  void price;
  void inStock;
  throw new Error("Not implemented");
}

export function findProduct(products: readonly Product[], id: string): Product | undefined {
  void products;
  void id;
  throw new Error("Not implemented");
}

export function updatePrice(products: readonly Product[], id: string, price: number): Product[] {
  void products;
  void id;
  void price;
  throw new Error("Not implemented");
}

export function forEachProduct(
  products: readonly Product[],
  visit: (product: Product, index: number) => void,
): void {
  void products;
  void visit;
  throw new Error("Not implemented");
}

export function productNames(products: readonly Product[]): string[] {
  void products;
  throw new Error("Not implemented");
}

export function map<T, U>(items: readonly T[], fn: (item: T, index: number) => U): U[] {
  void items;
  void fn;
  throw new Error("Not implemented");
}

export function filter<T>(items: readonly T[], fn: (item: T, index: number) => boolean): T[] {
  void items;
  void fn;
  throw new Error("Not implemented");
}

export function reduce<T, U>(
  items: readonly T[],
  fn: (accumulator: U, item: T, index: number) => U,
  initial: U,
): U {
  void items;
  void fn;
  void initial;
  throw new Error("Not implemented");
}

export function inStockNames(products: readonly Product[]): string[] {
  void products;
  throw new Error("Not implemented");
}

export function totalPrice(products: readonly Product[]): number {
  void products;
  throw new Error("Not implemented");
}

export function discounted(products: readonly Product[], percent: number): Product[] {
  void products;
  void percent;
  throw new Error("Not implemented");
}
