const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim();
//단어  : s
const s = input;

solution(s);

function solution(s) {
  //S의 i번째 글자 출력
  console.log(s.length);
}
