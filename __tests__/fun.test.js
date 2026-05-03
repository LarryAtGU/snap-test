import { sum, sub } from "../src/fun";

test("test sum", () => {
  expect(sum(1, 2)).toBe(3);
});
test("another test to test sub", () => {
  expect(sub(10, 3)).toBe(7);
});
