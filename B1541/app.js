const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const testArray = input[0].split("-");

function solution(array) {
  const sums = array.map((part) =>
    part
      .split("+")
      .map(Number)
      .reduce((a, b) => a + b, 0),
  );

  let answer = sums[0];
  for (let i = 1; i < sums.length; i++) {
    answer -= sums[i];
  }
  console.log(answer);
}

solution(testArray);
