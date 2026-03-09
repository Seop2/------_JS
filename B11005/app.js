//문자열 반복
const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split(" ").map(Number);

//N, B
const N = input[0];
const B = input[1];

solution(N, B);

function solution(N, B) {
  //대문자로 출력
  console.log(N.toString(B).toUpperCase());
}
