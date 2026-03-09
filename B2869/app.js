const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split(" ");

const testArray = [];
for (let i = 0; i < input.length; i++) {
  testArray.push(Number(input[i]));
}

solution(testArray);

function solution(testArray) {
  const a = testArray[0];
  const b = testArray[1];
  const v = testArray[2];
  const daily = a - b;
  const days = Math.ceil((v - a) / daily) + 1;
  console.log(days);
}
