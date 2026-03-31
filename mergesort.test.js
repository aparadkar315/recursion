import { test, expect, describe } from "@jest/globals";
import { mergeSort } from "./mergesort.js";

describe("mergeSort module", () => {
  test("should exist mergeSort", () => {
    expect(mergeSort).toBeDefined();
  });

  let testCases = [
    { actual: [], sorted: [] },
    { actual: [73], sorted: [73] },
    { actual: [1, 2, 3, 4, 5], sorted: [1, 2, 3, 4, 5] },
    { actual: [3, 2, 1, 13, 8, 5, 0, 1], sorted: [0, 1, 1, 2, 3, 5, 8, 13] },
    { actual: [105, 79, 100, 110], sorted: [79, 100, 105, 110] },
  ];

  test("return sorted array", () => {
    testCases.forEach((item) =>
      expect(mergeSort(item.actual)).toStrictEqual(item.sorted),
    );
  });
});
