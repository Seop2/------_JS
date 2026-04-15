const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const n = Number(input[0]);

function solution(number) {
  for (let i = number; i >= 1; i--) {
    console.log(" ".repeat(number - i) + "*".repeat(2 * i - 1));
  }
  for (let i = 2; i <= number; i++) {
    console.log(" ".repeat(number - i) + "*".repeat(2 * i - 1));
  }
}

solution(n);
