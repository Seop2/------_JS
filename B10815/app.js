const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const N = Number(input[0]); //테스트케이스 수
const M = Number(input[2]);
const array1 = [];
const array2 = [];
array1.push(input[1].split(" ").map(Number));
array2.push(input[3].split(" ").map(Number));

function solution(arr1, arr2) {
  //M개의 수에 대해서  숫자카드를 가지고 있다면 1 아니면 0
  const nArr = arr1[0];
  const cardSet = new Set(nArr);
  const mArr = arr2[0];
  const result = [];

  for (let i = 0; i < mArr.length; i++) {
    if (cardSet.has(mArr[i])) result.push(1);
    else result.push(0);
  }
  console.log(result.join(" "));
}

solution(array1, array2);
