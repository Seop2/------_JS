//문자열 반복
const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split(" ");

//N, B
const N = input[0];
const B = input[1];

solution(N, B);

function solution(N, B) {
  console.log(parseInt(N, Number(B)));
}
