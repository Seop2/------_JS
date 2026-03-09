const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim();
const N = Number(input);

solution(N);

//long int : 4, long long int : 8

function solution(N) {
  let result = "";
  //정수 N (4의 배수)
  for (let i = 4; i <= N; i += 4) {
    result += "long ";
  }
  console.log(result + "int");
}
