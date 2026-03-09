const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim();
const ch = input;
solution(ch);

function solution(ch) {
  console.log(ch.charCodeAt());
}
