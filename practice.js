export function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

export function reverseString(str) {
  return [...str].reverse().join("");
}

export const calculator = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  divide: (a, b) => b === 0 ? "Math error" : a / b,
  multiply: (a, b) => a * b,
};

export function caesarCipher(str, shift) {
  let result = "";

  for (const char of str) {
    let start;
    if (char >= "a" && char <= "z") start = "a".charCodeAt(0);
    else if (char >= "A" && char <= "Z") start = "A".charCodeAt(0);

    if (start === undefined) {
      result += char;
      continue;
    }

    const position = char.charCodeAt(0) - start;
    const moved = (((position + shift) % 26) + 26) % 26;
    result += String.fromCharCode(moved + start);
  }

  return result;
}

export function analyzeArray(arr) {
  return {
    average: (arr.reduce((acc, num) => acc + num, 0) / arr.length),
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length,
  }
}
