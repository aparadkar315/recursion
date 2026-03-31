import { test, expect, describe } from "@jest/globals";
import { fibs, fibsRec } from "./fibonacci.js";

describe("fibs module", () => {
  test("should exist fibs", () => {
    expect(fibs).toBeDefined();
  });

  test("return first n fibonnaci numbers", () => {
    expect(fibs(8)).toEqual([0, 1, 1, 2, 3, 5, 8, 13]);
  });
});

describe("fibsRec module", () => {
  test("should exist fibsRec", () => {
    expect(fibsRec).toBeDefined();
  });

  test("return first n fibonnaci numbers", () => {
    expect(fibsRec(8)).toStrictEqual([0, 1, 1, 2, 3, 5, 8, 13]);
  });
});
