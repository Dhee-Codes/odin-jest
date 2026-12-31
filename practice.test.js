import {
  analyzeArray,
  calculator,
  capitalize,
  caesarCipher,
  reverseString,
} from "./practice.js";

test("Capitalize odin", () => {
  expect(capitalize("odin")).toBe("Odin");
});

test("Reverse Odin", () => {
  expect(reverseString("Odin")).toBe("nidO");
});

test("Calculator", () => {
  expect(calculator.add(1, 2)).toBe(3);
  expect(calculator.subtract(6, 3)).toBe(3);
  expect(calculator.divide(6, 3)).toBe(2);
  expect(calculator.divide(6, 0)).toBe("Math error");
  expect(calculator.multiply(4, 2)).toBe(8);
})

test("Ceasar Cipher", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
  expect(caesarCipher("HeLLo", 3)).toBe("KhOOr");
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("Array analyzer", () => {
  expect(analyzeArray([1,8,3,4,2,6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
})