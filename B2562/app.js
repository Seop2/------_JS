const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const testCaseArr = input.slice(0).map(Number);

function solution(arr) {
  const max = arr.reduce((a, b) => Math.max(a, b));

  const maxIndex = arr.indexOf(max);
  //최댓값
  console.log(max);
  //몇번째
  console.log(maxIndex + 1);
}
solution(testCaseArr);
