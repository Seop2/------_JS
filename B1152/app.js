const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim(); //문자열로 입력받고

function solution(data) {
  console.log(data === "" ? 0 : data.split(/\s+/).length); //빈 문자열인지 확인 후 연속공백 정규식 처리
}
solution(input);
