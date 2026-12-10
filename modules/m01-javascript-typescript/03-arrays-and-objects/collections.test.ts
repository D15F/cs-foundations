import { afterEach, describe, expect, it, vi } from "vitest";
import {
  createProduct,
  discounted,
  filter,
  findProduct,
  forEachProduct,
  inStockNames,
  map,
  productNames,
  reduce,
  totalPrice,
  updatePrice,
  type Product,
} from "./collections";

afterEach(() => {
  vi.restoreAllMocks();
});

function sample(): Product[] {
  return [
    createProduct("p1", "Pen", 250, true),
    createProduct("p2", "Notebook", 900, false),
    createProduct("p3", "Lamp", 2400, true),
  ];
}

function snapshot(products: readonly Product[]): Product[] {
  return products.map((product) => ({ ...product }));
}

describe("create, read, update, loop", () => {
  it("creates a product object", () => {
    expect(createProduct("p1", "Pen", 250, true)).toEqual({
      id: "p1",
      name: "Pen",
      price: 250,
      inStock: true,
    });
  });

  it("reads a product by id and misses with undefined", () => {
    const products = sample();
    expect(findProduct(products, "p2")).toEqual(products[1]);
    expect(findProduct(products, "missing")).toBeUndefined();
    expect(findProduct([], "p1")).toBeUndefined();
  });

  it("updates a price in a new array without mutating the input", () => {
    const products = sample();
    const before = snapshot(products);
    const next = updatePrice(products, "p2", 750);

    expect(next).not.toBe(products);
    expect(next).toHaveLength(3);
    expect(next[1]).not.toBe(products[1]);
    expect(next[1]).toEqual({ id: "p2", name: "Notebook", price: 750, inStock: false });
    expect(next[0]).toBe(products[0]);
    expect(next[2]).toBe(products[2]);
    expect(products).toEqual(before);
  });

  it("keeps every product when the id is missing", () => {
    const products = sample();
    const before = snapshot(products);
    expect(updatePrice(products, "missing", 1)).toEqual(before);
    expect(products).toEqual(before);
  });

  it("visits every product in order", () => {
    const products = sample();
    const seen: Array<[string, number]> = [];
    forEachProduct(products, (product, index) => {
      seen.push([product.id, index]);
    });
    expect(seen).toEqual([
      ["p1", 0],
      ["p2", 1],
      ["p3", 2],
    ]);
  });

  it("visits nothing for an empty list", () => {
    const visit = vi.fn();
    forEachProduct([], visit);
    expect(visit).not.toHaveBeenCalled();
  });

  it("returns names from a loop, not the built-in map, filter, or reduce", () => {
    const products = sample();
    const mapSpy = vi.spyOn(Array.prototype, "map");
    const filterSpy = vi.spyOn(Array.prototype, "filter");
    const reduceSpy = vi.spyOn(Array.prototype, "reduce");
    const names = productNames(products);
    const empty = productNames([]);
    expect(mapSpy).not.toHaveBeenCalled();
    expect(filterSpy).not.toHaveBeenCalled();
    expect(reduceSpy).not.toHaveBeenCalled();
    vi.restoreAllMocks();

    expect(names).toEqual(["Pen", "Notebook", "Lamp"]);
    expect(empty).toEqual([]);
  });
});

describe("map, filter, and reduce", () => {
  it("maps values and indexes into a new array", () => {
    const items = ["a", "b", "c"];
    const mapSpy = vi.spyOn(Array.prototype, "map");
    const result = map(items, (item, index) => item + index);
    const empty = map<string, string>([], (item) => item);
    expect(mapSpy).not.toHaveBeenCalled();
    vi.restoreAllMocks();

    expect(result).toEqual(["a0", "b1", "c2"]);
    expect(result).not.toBe(items);
    expect(items).toEqual(["a", "b", "c"]);
    expect(empty).toEqual([]);
  });

  it("filters with the item and the index", () => {
    const items = [1, 2, 3, 4];
    const filterSpy = vi.spyOn(Array.prototype, "filter");
    const result = filter(items, (item, index) => item % 2 === 0 || index === 0);
    const none = filter(items, () => false);
    const empty = filter<number>([], () => true);
    expect(filterSpy).not.toHaveBeenCalled();
    vi.restoreAllMocks();

    expect(result).toEqual([1, 2, 4]);
    expect(result).not.toBe(items);
    expect(none).toEqual([]);
    expect(empty).toEqual([]);
  });

  it("reduces from the initial value and skips the callback when empty", () => {
    const fn = vi.fn((accumulator: string, item: string, index: number) => accumulator + item + index);
    const reduceSpy = vi.spyOn(Array.prototype, "reduce");
    const joined = reduce(["a", "b"], fn, "");
    const callsAfterValues = fn.mock.calls.length;
    const empty = reduce([], fn, "start");
    const callsAfterEmpty = fn.mock.calls.length;
    const sum = reduce([3, 5], (total, item) => total + item, 0);
    expect(reduceSpy).not.toHaveBeenCalled();
    vi.restoreAllMocks();

    expect(joined).toBe("a0b1");
    expect(callsAfterValues).toBe(2);
    expect(empty).toBe("start");
    expect(callsAfterEmpty).toBe(2);
    expect(sum).toBe(8);
  });
});

describe("helpers written with map, filter, and reduce", () => {
  it("returns in-stock names in order", () => {
    const products = sample();
    const before = snapshot(products);
    const mapSpy = vi.spyOn(Array.prototype, "map");
    const filterSpy = vi.spyOn(Array.prototype, "filter");
    const names = inStockNames(products);
    const empty = inStockNames([]);
    expect(mapSpy).not.toHaveBeenCalled();
    expect(filterSpy).not.toHaveBeenCalled();
    vi.restoreAllMocks();

    expect(names).toEqual(["Pen", "Lamp"]);
    expect(empty).toEqual([]);
    expect(products).toEqual(before);
  });

  it("sums every price, including out-of-stock products", () => {
    const products = sample();
    const reduceSpy = vi.spyOn(Array.prototype, "reduce");
    const total = totalPrice(products);
    const empty = totalPrice([]);
    expect(reduceSpy).not.toHaveBeenCalled();
    vi.restoreAllMocks();

    expect(total).toBe(3550);
    expect(empty).toBe(0);
  });

  it("discounts every price without mutating the input", () => {
    const products = sample();
    const before = snapshot(products);
    const mapSpy = vi.spyOn(Array.prototype, "map");
    const next = discounted(products, 15);
    const unchanged = discounted(products, 0);
    expect(mapSpy).not.toHaveBeenCalled();
    vi.restoreAllMocks();

    const prices: number[] = [];
    const unchangedPrices: number[] = [];
    for (const product of next) {
      prices.push(product.price);
    }
    for (const product of unchanged) {
      unchangedPrices.push(product.price);
    }

    expect(next).not.toBe(products);
    expect(prices).toEqual([213, 765, 2040]);
    expect(next[0]).toEqual({ id: "p1", name: "Pen", price: 213, inStock: true });
    expect(next[0]).not.toBe(products[0]);
    expect(products).toEqual(before);
    expect(unchangedPrices).toEqual([250, 900, 2400]);
  });
});
