const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const x = Number(input);

solution(x);

function solution(x) {
  let limit = 1;
  n = 1;
  while (limit < x) {
    limit += n + 1;
    n++;
  }
  const a = n - (limit - x);

  if (n % 2 === 0) {
    console.log(`${a}/${n - a + 1}`);
  } else {
    console.log(`${n - a + 1}/${a}`);
  }
}
