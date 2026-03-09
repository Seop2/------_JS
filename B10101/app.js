const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const testArray = [];
for (let i = 0; i < input.length; i++) {
  testArray.push(Number(input[i]));
}

function solution(testArray) {
  const x = testArray[0];
  const y = testArray[1];
  const z = testArray[2];
  if (x === 60 && (y === 60) & (z === 60)) {
    console.log("Equilateral");
  } else if (x + y + z === 180) {
    if (x === y || x === z || y === z) {
      console.log("Isosceles");
    } else {
      console.log("Scalene");
    }
  } else {
    console.log("Error");
  }
}

solution(testArray);
