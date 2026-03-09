const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split(" ").map(Number);

function solution(array) {
  const [a, b, c, d, e, f] = array;
  //연립방정식
  //ax + by =c
  //dx + ey = f
  for (let i = -999; i <= 999; i++) {
    for (let j = -999; j <= 999; j++) {
      if (a * i + b * j === c && d * i + e * j === f) {
        console.log(i, j);
      }
    }
  }
}

solution(input);
