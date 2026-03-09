const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
//a**2 + b**2 = c**2;
const T = input.length;
const testArray = [];
for (let i = 0; i < T; i++) {
  const arr = input[i]
    .split(" ")
    .map(Number)
    .sort((a, b) => a - b);
  testArray.push(arr);
}

solution(testArray);

function solution(testArray) {
  for (let i = 0; i < testArray.length; i++) {
    const a = testArray[i][0];
    const b = testArray[i][1];
    const c = testArray[i][2];
    if (a === 0 && b === 0 && c === 0) {
      break;
    }
    if (a ** 2 + b ** 2 === c ** 2) {
      console.log("right");
    } else {
      console.log("wrong");
    }
  }
}
