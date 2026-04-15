const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const n = Number(input);
function solution(number) {
  for (let i = number; i >= 1; i--) {
    console.log(" ".repeat(number - i) + "*".repeat(i));
  }
}

solution(n);
