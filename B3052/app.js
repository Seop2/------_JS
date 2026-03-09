const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const testCaseArr = input.slice(0).map(Number);

function solution(arr) {
  const result = [...new Set(arr.map((el) => el % 42))];
  console.log(result.length);
}
solution(testCaseArr);
