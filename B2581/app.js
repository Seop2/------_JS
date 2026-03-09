const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const M = Number(input[0]);
const N = Number(input[1]);

function isPrime(number) {
  if (number === 1) return false;
  for (let i = 2; i <= Math.sqrt(number); i++) {
    if (number % i === 0) return false;
  }
  return true;
}

function solution(m, n) {
  const arr = [];
  for (let i = m; i <= n; i++) {
    if (isPrime(i)) {
      arr.push(i);
    }
  }
  if (arr.length === 0) {
    return console.log(-1);
  }
  const sum = arr.reduce((a, b) => a + b, 0);
  console.log(sum);
  console.log(arr[0]);
}

solution(M, N);
