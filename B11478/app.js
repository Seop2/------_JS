const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const S = input[0];
function solution(string) {
  //문자열의 서로 다른 부분 문자열의 갯수
  let strSet = new Set();
  for (let i = 0; i < string.length; i++) {
    for (let j = i; j < string.length; j++) {
      strSet.add(string.substring(i, j + 1));
    }
  }
  console.log(strSet.size);
}
solution(S);
