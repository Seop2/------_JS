const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split(" ").map(Number);

solution(input[0], input[1]);

function solution(num1, num2) {
  const arr = [];
  for (let i = 1; i <= num1; i++) {
    if (num1 % i === 0) {
      arr.push(i);
    }
  }

  if (arr.length < num2) {
    return console.log(0);
  }
  console.log(arr[num2 - 1]);
}
