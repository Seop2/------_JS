const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim();
//태스트 수  : N
const N = Number(input);
solution(N);

function solution(N) {
  //점의 수를 출력
  //2 ** n + 1 **2
  const result = (2 ** N + 1) ** 2;
  console.log(result);
}
