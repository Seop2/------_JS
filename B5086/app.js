const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const testArray = [];
for (let i = 0; i < input.length; i++) {
  testArray.push(input[i].split(" ").map(Number));
}

solution(testArray);

function solution(testArray) {
  for (let i = 0; i < testArray.length - 1; i++) {
    let first = testArray[i][0];
    let second = testArray[i][1];
    if (first % second === 0) {
      console.log("multiple");
    } else if (second % first === 0) {
      console.log("factor");
    } else {
      console.log("neither");
    }
  }
}
