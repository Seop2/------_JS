const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
//단어  : s
const s = input[0];
const i = Number(input[1]);
solution(s, i);

function solution(s, i) {
  //S의 i번째 글자 출력
  console.log(s.charAt(i - 1));
}
