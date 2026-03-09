const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const [N, M] = input[0].split(" ").map(Number);
const cards = input[1].split(" ").map(Number);

function solution(N, M, array) {
  let best = 0;

  //카드 3장 순서 중복 방지
  for (let i = 0; i < N - 2; i++) {
    for (let j = i + 1; j < N - 1; j++) {
      for (let k = j + 1; k < N; k++) {
        const sum = array[i] + array[j] + array[k];

        if (sum <= M && sum > best) {
          best = sum;
        }
      }
    }
  }

  console.log(best);
}

solution(N, M, cards);
