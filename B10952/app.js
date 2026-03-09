//문자열 반복
const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const testCaseArray = [];
for (let i = 0; i < input.length; i++) {
  testCaseArray.push(input[i].split(" ").map(Number));
}

solution(testCaseArray);

function solution(testCaseArray) {
  for (let i = 0; i < testCaseArray.length - 1; i++) {
    const A = testCaseArray[i][0];
    const B = testCaseArray[i][1];
    console.log(A + B);
  }
}
