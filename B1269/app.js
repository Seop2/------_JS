const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const Aarr = input[1].split(" ").map(Number);
const Barr = input[2].split(" ").map(Number);

function solution(arr1, arr2) {
  const aSet = new Set(arr1);
  const bSet = new Set(arr2);
  const difference1 = new Set([...aSet].filter((x) => !bSet.has(x))); //A - B
  const difference2 = new Set([...bSet].filter((x) => !aSet.has(x))); //B - A
  console.log([...difference1, ...difference2].length); //합
}
solution(Aarr, Barr);
