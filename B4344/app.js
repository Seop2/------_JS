const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const c = Number(input[0]);
const testCaseArr = [];
for (let i = 0; i < c; i++) {
  testCaseArr.push(input[i + 1].split(" ").map(Number));
}

function solution(arr) {
  for (let i = 0; i < arr.length; i++) {
    //학생수 , 점수 구조분해할당으로 분리
    const [memberCount, ...scores] = arr[i];
    //총합구하기
    const sum = scores.reduce((a, b) => a + b, 0);
    //평균
    const avg = sum / memberCount;
    //평균 넘는 학생
    const overMemberCount = scores.filter((v) => v > avg).length;
    //비울 구하기
    const result = ((overMemberCount / memberCount) * 100).toFixed(3);
    //츨력
    console.log(`${result}%`);
  }
}
solution(testCaseArr);
