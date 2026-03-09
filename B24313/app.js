const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const testCaseArray = [];
for (let i = 0; i < input.length; i++) {
  const testValues = input[i].split(" ").map(Number);
  testCaseArray.push(testValues);
}

function solution(array) {
  const [a1, a0] = array[0];
  const c = array[1];
  const n0 = array[2];

  console.log(a0 <= c - a1 * n0 && c >= a1 ? 1 : 0);
}

solution(testCaseArray);
