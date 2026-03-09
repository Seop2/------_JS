const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
//명령의 수  : N
const N = Number(input[0]);

const testArray = [];
for (let i = 0; i < N; i++) {
  testArray.push(input[i + 1]);
}

solution(N, testArray);

function solution(N, testArray) {
  //push, pop,size, empty, top
  const stack = [];
  let result = [];
  for (let i = 0; i < N; i++) {
    const [action, value] = testArray[i].split(" ");
    if (action === "push") {
      stack.push(Number(value));
    } else if (action === "pop") {
      if (stack.length === 0) {
        result.push(-1);
      } else {
        result.push(stack.pop());
      }
    } else if (action === "size") {
      result.push(stack.length);
    } else if (action === "empty") {
      result.push(stack.length === 0 ? 1 : 0);
    } else if (action === "top") {
      if (stack.length === 0) {
        result.push(-1);
      } else {
        result.push(stack[stack.length - 1]);
      }
    }
  }
  console.log(result.join("\n"));
}
