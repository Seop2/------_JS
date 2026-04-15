const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const T = Number(input[0]);
const testCaseArr = input.slice(1).map((line) => line.split(" "));

function solution(arr) {
  let result = "";
  for (let i = 0; i < arr.length; i++) {
    const [countStr, str] = arr[i];
    const count = Number(countStr);

    for (let char of str) {
      result += char.repeat(count);
    }
    result += "\n";
  }
  console.log(result.trim());
}
solution(testCaseArr);
