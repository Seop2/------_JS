const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split(" ").map(Number);

function solution(input) {
  const x = input[0];
  const y = input[1];
  const w = input[2];
  const h = input[3];
  const result = [x, y, w - x, h - y].sort((a, b) => a - b);
  console.log(result[0]);
}

solution(input);
