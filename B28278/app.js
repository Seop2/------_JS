const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
//태스트 수  : N
const N = Number(input[0]);

const testArray = [];
for (let i = 0; i < N; i++) {
  testArray.push(input[i + 1]);
}

solution(N, testArray);

function solution(N, testArray) {
  const result = [];
  const stack = [];
  for (let i = 0; i < N; i++) {
    const [action, value] = testArray[i].split(" ");
    if (action === "1") {
      stack.push(Number(value));
    } else if (action === "2") {
      if (stack.length > 0) {
        result.push(stack.pop());
      } else {
        result.push(-1);
      }
    } else if (action === "3") {
      result.push(stack.length);
    } else if (action === "4") {
      result.push(stack.length === 0 ? 1 : 0);
    } else if (action === "5") {
      result.push(stack.length > 0 ? stack[stack.length - 1] : -1);
    }
  }
  console.log(result.join("\n"));
}
