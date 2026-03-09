const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const N = Number(input[0]);

function solution(number) {
  //상의 N 하의 N N개의 색상은 모두 다름
  //상의 하의가 서로 다른 색상인 조합은 몇가지 인가?
  let count = 0;
  //상의 3벌 하의 3벌
  for (let i = 0; i < number; i++) {
    for (let j = 0; j < number - 1; j++) {
      count++;
    }
  }
  console.log(count);
}

solution(N);
