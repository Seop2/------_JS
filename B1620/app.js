const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const [n, m] = input[0].split(" ").map(Number); // n : 포캣몬 갯수 , m : 맞춰야 하는 문제의 갯수
const testCaseArr = input.slice(1);

function solution(array) {
  const pokeMap = new Map();
  let answer = "";

  //데이터 준비
  for (let i = 0; i < n; i++) {
    pokeMap.set(`${i + 1}`, array[i]);
    pokeMap.set(array[i], `${i + 1}`);
  }

  //처리
  for (let i = n; i < n + m; i++) {
    answer += pokeMap.get(array[i]) + "\n";
  }
  //출력
  console.log(answer.trim());
}
solution(testCaseArr);
