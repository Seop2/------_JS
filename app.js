const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const n = Number(input[0]);

function solution(number) {
  let result = "";
  for (let i = 1; i <= number; i++) {
    const outerSpace = " ".repeat(number - i);
    const innerSpace = " ".repeat(2 * i - 1);
    if (i === 1) result += outerSpace + "*";
    else if (i === number) result += "*".repeat(2 * i - 1);
    else if (i >= 3) {
      result += outerSpace + innerSpace + "*\n";
    }
  }
  console.log(result);
}

solution(n);
