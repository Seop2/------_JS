const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const testCaseArr = input[1].split(" ").map(Number);
function solution(arr) {
  const max = Math.max(...arr);
  const sum = arr.map((v) => (v / max) * 100).reduce((a, b) => a + b, 0);

  const avg = sum / arr.length;
  console.log(avg);
}
solution(testCaseArr);
