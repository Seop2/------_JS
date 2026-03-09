const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const testArray = [];
for (let i = 0; i < 3; i++) {
  testArray.push(input[i].split(" ").map(Number));
}

function solution(array) {
  //직사각형 네번쩨 죄표
  // x , y
  const xArr = [];
  const yArr = [];

  for (let i = 0; i < array.length; i++) {
    xArr.push(array[i][0]);
    yArr.push(array[i][1]);
  }
  xArr.sort();
  yArr.sort();
  const x = xArr[0] === xArr[1] ? xArr[2] : xArr[0];
  const y = yArr[0] === yArr[1] ? yArr[2] : yArr[0];
  console.log(x, y);
}

solution(testArray);
