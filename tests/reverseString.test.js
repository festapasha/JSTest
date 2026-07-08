import { reverseString } from "../src/reverseString.js";
import { test, expect } from "@jest/globals";

test("reverses a string", () => {
  expect(reverseString("hello")).toBe("olleh");
});