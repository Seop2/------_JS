const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const testCase = Number(input[0]);
const testCaseArray = [];
for (let i = 0; i < testCase; i++) {
  testCaseArray.push(input[i + 1]);
}

function solution(array) {
  //정렬한 단어 출력 - > 중복 x (set) ,길이기준 오름차순 , 사전순
  const uniq = [...new Set(array)];
  const result = uniq.sort((a, b) => a.length - b.length || a.localeCompare(b)); //문자열 사전순 비교 메서드
  console.log(result.join("\n"));
}

solution(testCaseArray);
