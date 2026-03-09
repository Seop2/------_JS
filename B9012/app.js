const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
//테스트 갯수 : T
const T = input[0];

const testArray = [];
for (let i = 0; i < T; i++) {
  testArray.push(input[i + 1].trim());
}

solution(T, testArray);

function solution(T, testArray) {
  //올바른괄호문자열(VPS) yes 아니면 no 출력
  let result = "";
  for (let i = 0; i < T; i++) {
    const str = testArray[i];
    const stack = [];
    let isValid = true;
    for (const ch of str) {
      if (ch === "(") {
        stack.push(ch);
      } else if (ch === ")") {
        //여는 괄호가 없을때
        if (stack.length === 0) {
          isValid = false;
          break;
        }
        stack.pop(); //한쌍의 괄호가 될 시 삭제
      }
    }
    if (!isValid || stack.length > 0) {
      result = "NO";
    } else {
      result = "YES";
    }
    console.log(result);
  }
}
