const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split(" ").map(Number);

function solution(array) {
  const [a, b, c] = array;
  const max = Math.max(a, b, c);
  const sum = a + b + c;
  //삼각형 조건
  if (sum - max > max) {
    console.log(sum);
  } else {
    //최대 둘레
    console.log((sum - max) * 2 - 1);
  }
}

solution(input);
