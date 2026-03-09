const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const testCase = Number(input[0]);
const testCaseArray = [];
for (let i = 0; i < testCase; i++) {
  const [age, name] = input[i + 1].split(" ");
  testCaseArray.push([Number(age), name]);
}

function solution(array) {
  const sorted = array.sort((a, b) => a[0] - b[0]);
  const result = sorted.map(([age, name]) => `${age} ${name}`).join("\n");
  console.log(result);
}

solution(testCaseArray);
