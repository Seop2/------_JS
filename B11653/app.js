const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim();
const num = Number(input);

//소인수 분해
function solution(number) {
  const result = [];
  let i = 2;
  while (i <= number) {
    if (number % i === 0) {
      number /= i;
      result.push(i);
    } else {
      i++;
    }
  }
  console.log(result.join("\n"));
}

solution(num);
