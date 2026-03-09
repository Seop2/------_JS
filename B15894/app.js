const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim();
const n = Number(input);

function solution(n) {
  console.log(4 * n);
}

solution(n);
