const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n").map(Number);

function factor(num) {
  const arr = [];
  for (let i = 1; i <= num; i++) {
    if (num % i === 0) {
      arr.push(i);
    }
  }
  return arr;
}

function isPerfect(n) {
  const arr = factor(n);
  const nums = arr.slice(0, -1).join(" + ");
  const sum = arr.slice(0, -1).reduce((a, b) => a + b, 0);

  if (n === sum) {
    console.log(`${sum} = ${nums}`);
  } else {
    console.log(`${n} is NOT perfect.`);
  }
}

function solution(array) {
  for (let i = 0; i < array.length - 1; i++) {
    isPerfect(array[i]);
  }
}

solution(input);
