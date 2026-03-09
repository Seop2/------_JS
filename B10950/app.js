const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const testcaseArray = [];
const T = Number(input[0]);
for (let i = 1; i <= T; i++) {
  const testValues = input[i].split(" ").map(Number);
  testcaseArray.push({ A: testValues[0], B: testValues[1] });
}

solution(T, testcaseArray);

function solution(T, testcaseArray) {
  for (let i = 0; i < T; i++) {
    const A = testcaseArray[i].A;
    const B = testcaseArray[i].B;
    console.log(A + B);
  }
}
