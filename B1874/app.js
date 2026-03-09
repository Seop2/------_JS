const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
//태스트 수  : N
const N = Number(input[0]);

const testArray = [];
for (let i = 0; i < N; i++) {
  testArray.push(Number(input[i + 1]));
}

solution(N, testArray);

function solution(N, testArray) {
  const result = [];
  const stack = [];
  let pushNumber = 1;
  // push연산은 +로, pop 연산은 -로 표현
  //1부터 오름차순으로 push
  for (let i = 0; i < N; i++) {
    const target = testArray[i];
    while (pushNumber <= target) {
      stack.push(pushNumber);
      result.push("+");
      pushNumber++;
    }

    const top = stack[stack.length - 1];
    if (top === target) {
      stack.pop();
      result.push("-");
    } else {
      console.log("NO");
      return;
    }
  }

  console.log(result.join("\n"));
}
