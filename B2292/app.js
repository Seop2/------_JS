const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim();
const n = Number(input);
solution(n);

function solution(n) {
  let layerCount = 1;
  let maxNumber = 1;
  while (maxNumber < n) {
    maxNumber += 6 * layerCount;
    layerCount++;
  }
  console.log(layerCount);
}
