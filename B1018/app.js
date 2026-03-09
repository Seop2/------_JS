const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const [N, M] = input[0].split(" ").map(Number);

const board = input.slice(1).map((row) => row.trim());

function countRepaint(board, startRow, startCol) {
  let repaintW = 0;
  let repaintB = 0;
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const current = board[startRow + i][startCol + j];

      if ((i + j) % 2 === 0) {
        if (current !== "W") repaintW++;
        if (current !== "B") repaintB++;
      } else {
        if (current !== "B") repaintW++;
        if (current !== "W") repaintB++;
      }
    }
  }
  return Math.min(repaintW, repaintB);
}
function solution(N, M, board) {
  let answer = Infinity;
  for (let i = 0; i <= N - 8; i++) {
    for (let j = 0; j <= M - 8; j++) {
      const repaintCount = countRepaint(board, i, j);
      if (repaintCount < answer) {
        answer = repaintCount;
      }
    }
  }
  console.log(answer);
}

solution(N, M, board);
