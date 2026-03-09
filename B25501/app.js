const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const T = Number(input[0]); //테스트케이스 수
const testCaseArray = [];
for (let i = 0; i < T; i++) {
  testCaseArray.push(input[i + 1]);
}
let cnt = 0;
function recursion(s, l, r) {
  cnt += 1;
  if (l >= r) return 1;
  else if (s[l] != s[r]) return 0;
  else return recursion(s, l + 1, r - 1);
}
function isPalindrome(str) {
  return recursion(str, 0, str.length - 1);
}
function solution(array) {
  //isPalindrome 반환값, 재귀함수 호출 횟수 공백구분 출력
  //팰린드롬이면 1 아니면 0
  for (let i = 0; i < array.length; i++) {
    cnt = 0;
    console.log(isPalindrome(array[i]), cnt);
  }
}

solution(testCaseArray);
