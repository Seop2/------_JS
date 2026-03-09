const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim();
const n = Number(input);

function solution(n) {
  //3x + 5y = n
  //return -1
  //x + y 의 최소값 -> x + y의 값을 배열로 저장해서 min 메서드 사용
  let answer = Infinity;

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const rs = i * 3 + j * 5;
      if (rs === n) {
        answer = Math.min(answer, i + j);
      }
    }
  }

  console.log(answer === Infinity ? -1 : answer);
}

solution(n);
