// Longest palindromic substring length for each input line.
// Input lines are printable ASCII, so one byte is one character and
// Manacher's algorithm can run directly over the file bytes in O(n).

import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

let radii = new Int32Array(8192);

function longestInLine(data: Buffer, start: number, end: number): number {
  const n = end - start;
  if (n <= 1) return n;
  if (radii.length < n) radii = new Int32Array(n * 2);
  const d = radii;
  let best = 1;

  // Odd-length palindromes: d[i] is the radius count around centre i,
  // so the palindrome length there is 2 * d[i] - 1.
  let left = 0;
  let right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 1 : Math.min(d[left + right - i], right - i + 1);
    while (
      i - k >= 0 &&
      i + k < n &&
      data[start + i - k] === data[start + i + k]
    ) {
      k++;
    }
    d[i] = k;
    if (2 * k - 1 > best) best = 2 * k - 1;
    if (i + k - 1 > right) {
      left = i - k + 1;
      right = i + k - 1;
    }
  }
  // An even palindrome is at most n (n even) or n - 1 (n odd) long.
  if (best === n || (n % 2 === 1 && best === n - 1)) return best;

  // Even-length palindromes: d[i] is the radius count around the gap
  // before i, so the palindrome length there is 2 * d[i].
  left = 0;
  right = -1;
  for (let i = 0; i < n; i++) {
    let k = i > right ? 0 : Math.min(d[left + right - i + 1], right - i + 1);
    while (
      i - k - 1 >= 0 &&
      i + k < n &&
      data[start + i - k - 1] === data[start + i + k]
    ) {
      k++;
    }
    d[i] = k;
    if (2 * k > best) best = 2 * k;
    if (i + k - 1 > right) {
      left = i - k;
      right = i + k - 1;
    }
  }
  return best;
}

function solve(data: Buffer): string {
  const answers: string[] = [];
  let start = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 10) {
      let end = i;
      if (end > start && data[end - 1] === 13) end--;
      answers.push(String(longestInLine(data, start, end)));
      start = i + 1;
    }
  }
  // A final line without a trailing LF still counts; the empty piece
  // after a trailing LF does not.
  if (start < data.length) {
    let end = data.length;
    if (end > start && data[end - 1] === 13) end--;
    answers.push(String(longestInLine(data, start, end)));
  }
  return answers.length === 0 ? "" : answers.join("\n") + "\n";
}

function main(): void {
  let inputName: string | null = null;
  try {
    const names = readdirSync("/input").filter((name) => name.endsWith(".in"));
    names.sort();
    if (names.length > 0) inputName = names[0];
  } catch {
    inputName = null;
  }
  if (inputName !== null) {
    const data = readFileSync(join("/input", inputName));
    mkdirSync("/output", { recursive: true });
    const outputName = inputName.slice(0, -3) + ".out";
    writeFileSync(join("/output", outputName), solve(data));
  } else {
    const data = readFileSync(0);
    process.stdout.write(solve(data));
  }
}

main();
