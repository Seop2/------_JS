const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const n = Number(input);

const result = solution(n);
function solution(number) {
  if (number <= 1) {
    return number;
  }
  return solution(number - 1) + solution(number - 2);
}
console.log(result);
