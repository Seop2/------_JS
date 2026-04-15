const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
let [n, k] = input[0].split(" ").map(Number); //동전의 갯수, 금액

const testArray = input.slice(1).map(Number);

function solution(array) {
  //동전 갯수의 최솟값
  let cnt = 0;
  //가치가 큰 동전부터
  for (let i = n - 1; i >= 0; i--) {
    cnt += parseInt(k / array[i]); //최소한의 동전 갯수
    k %= array[i]; //남은 금액
  }
  console.log(cnt);
}
solution(testArray);
