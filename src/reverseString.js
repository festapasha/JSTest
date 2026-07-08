export function reverseString(string) {
  return string.split("").reverse().join("");
}

test("works with a single character", () => {
  expect(reverseString("a")).toBe("a");
});