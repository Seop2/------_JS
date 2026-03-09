const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

//testCaseCnt
const T = Number(input[0]);
const testArray = [];
for (let i = 0; i < T; i++) {
  testArray.push(input[i + 1]);
}

solution(T, testArray);

function solution(T, testArray) {
  //첫글자 마지막 글자 출력
  for (let i = 0; i < T; i++) {
    const start = testArray[i][0];
    const last = testArray[i][testArray[i].length - 1];
    console.log(start + last);
  }
}
