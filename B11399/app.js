const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const testArray = input[1].split(" ").map(Number);

function solution(array) {
  const sorted = array.sort((a, b) => a - b);
  //돈을 인출하는 데 필요한 시간의 합의 최솟값
  let answer = 0;
  let result = 0;
  //누적합
  for (let i = 0; i < sorted.length; i++) {
    result += sorted[i];
    answer += result;
  }
  console.log(answer);
}
solution(testArray);
