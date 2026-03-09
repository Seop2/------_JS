const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const N = Number(input[0]);
const testCaseArray = [];
for (let i = 0; i < N; i++) {
  const testCaseValue = input[i + 1].split(" ");
  testCaseArray.push(testCaseValue);
}

function reverseStr(value) {
  return value.split("").reverse().join("");
}

function solution(array) {
  const out = [];

  for (let i = 0; i < array.length; i++) {
    const arr = array[i];
    const reverseWord = [];
    for (let j = 0; j < arr.length; j++) {
      reverseWord.push(reverseStr(arr[j]));
    }
    out.push(reverseWord.join(" "));
  }

  console.log(out.join("\n"));
}

solution(testCaseArray);
