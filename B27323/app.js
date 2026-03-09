const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const num1 = Number(input[0]);
const num2 = Number(input[1]);

function solution(num1, num2) {
  const result = num1 * num2;
  console.log(result);
}

solution(num1, num2);
