// 12789 도키도키
const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const n = Number(input[0]);
const testArray = input[1].split(" ").map(Number);

solution(n, testArray);

function solution(n, testArray) {
  const stack = [];
  let need = 1; //간식번호
  let idx = 0; //대기줄맨 앞
  while (idx < n) {
    const currnet = testArray[idx];
    if (currnet === need) {
      need++;
      idx++;
    } else {
      stack.push(currnet);
      idx++;
    }
    while (stack.length > 0 && stack[stack.length - 1] === need) {
      stack.pop();
      need++;
    }
  }
  if (need === n + 1) {
    console.log("Nice");
  } else {
    console.log("Sad");
  }
}
