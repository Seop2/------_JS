const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim();

const n = Number(input);

function calculateConstruct(value) {
  return [...value.toString()]
    .map((item) => Number(item))
    .reduce((a, b) => a + b, Number(value));
}

function solution(n) {
  let result = 0;
  for (let i = 0; i < n; i++) {
    const construct = calculateConstruct(i);

    if (construct === n) {
      result = i;
      break;
    }
  }
  console.log(result);
}

solution(n);
