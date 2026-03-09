const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
const n = Number(input[0]);
const testCaseArr = [];
for (let i = 0; i < n; i++) {
  testCaseArr.push(input[i + 1]);
}

function solution(array) {
  const logMap = new Map();
  array.forEach((item) => {
    let [name, log] = item.split(" ").map((a) => a.trim());
    if (log === "enter") {
      logMap.set(name, true);
    } else {
      logMap.delete(name);
    }
  });
  const result = [...logMap.keys()].sort().reverse().join("\n");
  console.log(result);
}
solution(testCaseArr);
