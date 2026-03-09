const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const N = Number(input[0]); //녹색거탑의 높이

function solution(number) {
  //정상에서 바닥으로 내려오는 경우의 수
  const result = 2 ** number;
  console.log(result);
}

solution(N);
