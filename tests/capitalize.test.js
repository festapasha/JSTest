import { capitalize } from "../src/capitalize.js";
import { test, expect } from "@jest/globals";

test("capitalizes the first character of a string", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("capitalizes a lowercase word", () => {
  expect(capitalize("javascript")).toBe("Javascript");
});