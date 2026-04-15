const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const testStr = input[0];

function solution(str) {
  for (let i = 0; i < str.length; i += 10) {
    console.log(str.slice(i, i + 10));
  }
}

solution(testStr);
