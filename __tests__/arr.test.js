import { arrDouble, arrOdd, arrTotal } from "../src/arr";

const arr = Array(10)
  .fill(0)
  .map((_, i) => i + 1);

test("test arrDouble", () => {
  expect(arrTotal(arr)).toBe(55);
});

test("test arrOdd", () => {
  expect(arrOdd(arr)).toEqual([1, 3, 5, 7, 9]);
});

test("test arrDouble", () => {
  expect(arrDouble(arr)).toEqual([2, 4, 6, 8, 10, 12, 14, 16, 18, 20]);
});
