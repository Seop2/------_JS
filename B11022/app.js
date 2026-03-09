const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

//테스트갯수 : T
const T = Number(input[0]);
const testCaseArray = [];
//두 정수 A B
// 5
// 1 1
// 12 34
// 5 500
// 40 60
// 1000 1000

for (let i = 1; i <= T; i++) {
  const testValues = input[i].split(" ").map(Number);
  testCaseArray.push({ A: testValues[0], B: testValues[1] });
}

solution(T, testCaseArray);

function solution(T, testCaseArray) {
  for (let i = 0; i < T; i++) {
    const A = testCaseArray[i].A;
    const B = testCaseArray[i].B;
    console.log(`Case #${i + 1}: ${A} + ${B} = ${A + B}`);
  }
}
