import { caesarCipher } from "../src/caesarCipher.js";
import { test, expect } from "@jest/globals";

test("shifts letters by the given factor", () => {
  expect(caesarCipher("hello", 3)).toBe("khoor");
});

test("wraps letters from z back to a", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("preserves letter case", () => {
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
});

test("keeps punctuation unchanged", () => {
  expect(caesarCipher("Hello, World!", 3))
    .toBe("Khoor, Zruog!");
});