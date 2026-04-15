const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const n = Number(input[0]);

function solution(number) {
  for (let i = 1; i <= number; i++) {
    console.log("*".repeat(i) + " ".repeat((number - i) * 2) + "*".repeat(i));
  }
  for (let i = 1; i <= number; i++) {
    console.log(
      "*".repeat(number - i) + " ".repeat(2 * i) + "*".repeat(number - i),
    );
  }
}

solution(n);
