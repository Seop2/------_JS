const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

//숫자의 갯수
const numCnt = Number(input[0]);
//숫자
let num = input[1];
solution(num);

function solution(num) {
  let arr = num.split("").map(Number);
  const sum = arr.reduce((acc, cur) => acc + cur, 0);
  console.log(sum);
}
