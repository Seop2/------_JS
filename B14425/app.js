const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const [N, M] = input[0].split(" ").map(Number);
const S = [];

for (let i = 1; i <= N; i++) {
  S.push(input[i]);
}
const testCaseArray = [];
for (let i = N + 1; i < input.length; i++) {
  testCaseArray.push(input[i]);
}

function solution(array) {
  let count = 0;
  const sArr = new Set(S);
  for (let i = 0; i < array.length; i++) {
    if (sArr.has(array[i])) count++;
  }
  console.log(count);
}
solution(testCaseArray);
