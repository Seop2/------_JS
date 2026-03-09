const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const T = Number(input[0]);
const testArray = [];
testArray.push(input[1].split(" ").map(Number));

//소수 찾는 알고리즘
function isPrime(num) {
  if (num === 1) return false;
  for (let i = 2; i <= Math.sqrt(num); i++) {
    if (num % i === 0) return false;
  }
  return true;
}

function solution(T, testArray) {
  let count = 0;
  for (let i = 0; i < T; i++) {
    if (isPrime(testArray[0][i])) count++;
  }
  console.log(count);
}

solution(T, testArray);
