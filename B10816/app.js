const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const cardList = input[1].split(" ").map(Number);
const testCaseCardList = input[3].split(" ").map(Number);

function solution(arr1, arr2) {
  let countMap = new Map();
  arr1.forEach((i) => countMap.set(i, (countMap.get(i) || 0) + 1)); //맵 객체를 생성하고 중복될시 갯수 세기
  let answer = arr2.map((v) => countMap.get(v) || 0); //맵을 기준으로 요소별 갯수를 담는 결과 배열 생성
  console.log(answer.join(" "));
}
solution(cardList, testCaseCardList);
