const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const [n, m] = input[0].split(" ").map(Number);
const nArr = input.slice(1, n + 1);
const mArr = input.slice(n + 1, m + n + 1);

// function solution(arr1, arr2) {
//   //교집합
//   const aSet = new Set(arr1);
//   const bSet = new Set(arr2);
//   const resultSet = aSet.intersection(bSet); //최신
//   console.log(resultSet.size);
//   console.log([...resultSet].sort().join("\n"));
// }
function solution(arr1, arr2) {
  const aSet = new Set(arr1);
  const bSet = new Set(arr2);
  const intersection = new Set([...aSet].filter((x) => bSet.has(x))); //교집합
  console.log(intersection.size);
  console.log([...intersection].sort().join("\n"));
}
solution(nArr, mArr);
