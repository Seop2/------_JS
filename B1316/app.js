const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const testArray = input.slice(1);

/**
 * 각 알파벳을 하나씩 확인 할 수 있다.
 * a-z까지 총26개의 알파벳이 있다.
 * 각 알파벳에 대해서 연속해서 등장한 횟수가 1번인지 체크
 * @param {*} testArray
 */
function check(word) {
  const seen = new Set();
  let prev = "";
  for (const ch of word) {
    if (ch !== prev) {
      if (seen.has(ch)) {
        return false;
      }
      seen.add(ch);
    }
    prev = ch;
  }
  return true;
}
function solution(testArray) {
  let count = 0;
  for (let i = 0; i < testArray.length; i++) {
    if (check(testArray[i])) count++;
  }
  console.log(count);
}
solution(testArray);
