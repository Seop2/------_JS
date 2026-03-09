const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim();

//테스트갯수 : N
const N = Number(input);

solution(N);

function solution(N) {
  for (let i = 1; i <= N; i++) {
    console.log("*".repeat(i));
  }
}
