import { describe, expect, it } from "vitest";
import { totalWithTip, totalWithTipArrow } from "./functions";

const cases: Array<[number, number, number]> = [
  [1000, 20, 1200],
  [1000, 0, 1000],
  [0, 18, 0],
  [1050, 10, 1155],
  [199, 15, 229],
  [10, 15, 12],
  [1, 1, 1],
];

describe("totalWithTip", () => {
  it.each(cases)("totalWithTip(%i, %i) is %i", (subtotal, tip, total) => {
    expect(totalWithTip(subtotal, tip)).toBe(total);
  });
});

describe("totalWithTipArrow", () => {
  it("is an arrow function", () => {
    expect(totalWithTipArrow.prototype).toBeUndefined();
  });

  it.each(cases)("totalWithTipArrow(%i, %i) is %i", (subtotal, tip, total) => {
    expect(totalWithTipArrow(subtotal, tip)).toBe(total);
  });
});
