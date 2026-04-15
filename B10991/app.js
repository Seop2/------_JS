const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const n = Number(input[0]);

function solution(number) {
  let result = "";
  let star = "*" + " ";
  for (let i = 1; i <= number; i++) {
    let outerSpace = " ".repeat(number - i);
    if (i === 1) result += outerSpace + "*\n";
    else {
      result += outerSpace + star.repeat(i) + "\n";
    }
  }
  console.log(result);
}

solution(n);
