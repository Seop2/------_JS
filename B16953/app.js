const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const [A, B] = input[0].split(" ").map(Number);

function solution(a, b) {
  let cnt = 1;
  while (a < b) {
    if (b % 10 === 1) {
      b = Math.floor(b / 10); //자릿수 제거
    } else if (b % 2 === 0) {
      b /= 2;
    } else break;
    cnt++;
  }
  console.log(a === b ? cnt : -1);
}
solution(A, B);

/**
 * 정방향 -> BFS (너비 우선 탐색) -> 큐를 활용하여 구현
 * 역방향 -> 끝자리가 1이면 1제거 , 짝수면 2 나누기
 */

function solution_bfs(a, b) {
  const queue = [[a, 1]];
  let front = 0;
  while (front < queue.length) {
    const [current, count] = queue[front];

    front++;
    if (current === b) {
      console.log(count);
      return;
    }
    const next1 = current * 2;
    const next2 = current * 10 + 1;
    if (next1 <= b) {
      queue.push([next1, count + 1]);
    }
    if (next2 <= b) {
      queue.push([next2, count + 1]);
    }
  }
  console.log(-1);
}

solution_bfs(A, B);
