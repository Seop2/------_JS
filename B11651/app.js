const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const T = Number(input[0]);
const testArray = [];
for (let i = 1; i <= T; i++) {
  testArray.push(input[i].split(" ").map(Number));
}

solution(testArray);

function solution(testArray) {
  testArray.sort((a, b) => {
    if (a[1] === b[1]) {
      return a[0] - b[0];
    } else {
      return a[1] - b[1];
    }
  });
  const result = testArray.map((v) => v.join(" ")).join("\n");
  console.log(result);
}
