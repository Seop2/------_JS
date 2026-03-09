const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

//총 금액 : x
//구매한 물건의 종류의 수 : n
//testArray 가격 a : 갯수 b
const x = Number(input[0]);
const n = Number(input[1]);
const testcaseArray = [];
for (let i = 2; i <= n + 1; i++) {
  const testValues = input[i].split(" ").map(Number);
  testcaseArray.push({ a: testValues[0], b: testValues[1] });
}

solution(x, n, testcaseArray);

function solution(x, n, testcaseArray) {
  //구매한 물건의 총금액 === 영수증 총금액(x) ? yes of no
  let sum = 0;
  for (let i = 0; i < n; i++) {
    sum += testcaseArray[i].a * testcaseArray[i].b;
  }
  console.log(x === sum ? "Yes" : "No");
}
