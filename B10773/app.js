const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
//태스트 수  : K
const K = Number(input[0]);

const testArray = [];
for (let i = 0; i < K; i++) {
  testArray.push(Number(input[i + 1]));
}

solution(K, testArray);

function solution(K, testArray) {
  const stack = [];

  for (let i = 0; i < K; i++) {
    if (testArray[i] === 0) {
      //가장 최근의 수를지우고
      stack.pop();
    } else {
      stack.push(testArray[i]);
    }
  }
  console.log(
    stack.length === 0 ? 0 : stack.reduce((acc, cur) => acc + cur, 0)
  );
}
