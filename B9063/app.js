const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const N = Number(input[0]);
const testArray = [];
for (let i = 1; i <= N; i++) {
  const testValues = input[i].split(" ").map(Number);
  testArray.push({ A: testValues[0], B: testValues[1] });
}

function solution(N, testArray) {
  let result = 0;
  if (N === 1) {
    result = 0;
    console.log(result);
    return;
  }
  const xArr = [];
  const yArr = [];
  for (let i = 0; i < N; i++) {
    xArr.push(testArray[i].A);
    yArr.push(testArray[i].B);
  }

  const a = Math.max(...xArr) - Math.min(...xArr);
  const b = Math.max(...yArr) - Math.min(...yArr);

  result = a * b;
  console.log(result);
}

solution(N, testArray);
