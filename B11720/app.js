const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const number = input[1].split("").map(Number);
function solution(arr) {
  const result = arr.reduce((a, b) => a + b, 0);
  console.log(result);
}
solution(number);
