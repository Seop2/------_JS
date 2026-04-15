const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const n = Number(input[0]);

function solution(number) {
  for (let i = 1; i <= number; i++) {
    console.log(" ".repeat(i - 1) + "*".repeat(2 * number - (2 * i - 1)));
  }
}

solution(n);
