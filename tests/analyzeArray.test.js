import { analyzeArray } from "../src/analyzeArray.js";
import { test, expect } from "@jest/globals";

test("analyzes an array of numbers", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});