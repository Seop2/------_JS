// 4949 균형잡힌 세상
const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

solution(input);

function solution(input) {
  for (let target of input) {
    if (target === ".") break;

    //스택 배열 생성
    const stack = [];
    let isBalanced = true;

    //한글자씩 검사
    for (const ch of target) {
      if (ch === "(" || ch === "[") {
        stack.push(ch);
      } else if (ch === ")") {
        if (stack.pop() !== "(") {
          isBalanced = false;
          break;
        }
      } else if (ch === "]") {
        if (stack.pop() !== "[") {
          isBalanced = false;
          break;
        }
      }
    }

    // 줄 전체 검사 후 yes or no 출력
    if (isBalanced && stack.length === 0) {
      console.log("yes");
    } else {
      console.log("no");
    }
  }
}
