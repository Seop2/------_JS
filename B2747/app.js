const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const n = Number(input);

const memo = {};
const result = solution(n);

function solution(number) {
  if (number <= 1) {
    return number;
  }
  if (memo[number]) {
    return memo[number]; //number 입력값 결과
  }
  memo[number] = solution(number - 1) + solution(number - 2); //재귀호출 + 저장
  return memo[number];
}
console.log(result);
