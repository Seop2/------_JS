//문자열 반복
const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

//테스트 케이스 갯수 : T
//반복횟수 R , 문자열 S
const T = Number(input[0]);
const testCaseArray = [];
for (let i = 0; i < T; i++) {
  const [R, S] = input[i + 1].split(" ");
  testCaseArray.push([Number(R), S]);
}

solution(T, testCaseArray);

function solution(T, testCaseArray) {
  for (let i = 0; i < T; i++) {
    const [R, S] = testCaseArray[i];
    let result = "";
    for (const ch of S) {
      result += ch.repeat(R); //문자열 반복
    }
    console.log(result);
  }
}
