const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split(" ");
const a = input[0];
const b = input[1];
function solution(a, b) {
  const A = a.split("").reverse().join("");
  const B = b.split("").reverse().join("");
  const result = Number(A) > Number(B) ? Number(A) : Number(B);
  console.log(result);
}
solution(a, b);
