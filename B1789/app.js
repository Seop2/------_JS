const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const S = Number(input[0]); //자연수의 합

function solution(sum) {
  let cur = 0; //누적합
  let N = 0;
  while (cur < sum) {
    N++;
    cur += N;
    if (cur > sum) N--;
  }
  console.log(N);
}

solution(S);
