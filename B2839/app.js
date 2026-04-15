const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const number = Number(input[0]);

function solution(num) {
  let cnt = 0; //봉지의 갯수
  let flag = false; //나누어 떨어지는 지 여부
  while (num >= 0) {
    if (num === 0 || num % 5 === 0) {
      cnt += Math.floor(num / 5);
      console.log(cnt);
      flag = true;
      break;
    }
    num -= 3;
    cnt += 1;
  }
  if (!flag) console.log(-1);
}

solution(number);
