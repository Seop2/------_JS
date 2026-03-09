//18258
const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");

const n = Number(input[0]);
const testArray = [];
for (let i = 0; i < n; i++) {
  testArray.push(input[i + 1]);
}
//console.log(testArray);

class Node {
  constructor(value) {
    this.value = value;
    this.next = null;
  }
}

class Queue {
  constructor() {
    this.head = null;
    this.tail = null;
    this.size = 0;
  }
  enqueue(value) {
    const node = new Node(value);

    if (this.head === null) {
      this.head = node;
      this.tail = node;
    } else {
      this.tail.next = node;
      this.tail = node;
    }
    this.size++;
  }
  dequeue() {
    if (this.head === null) return -1;
    const value = this.head.value;
    this.head = this.head.next;
    this.size--;
    if (this.head === null) {
      this.tail = null;
    }
    return value;
  }
  front() {
    return this.head ? this.head.value : -1;
  }
  back() {
    return this.tail ? this.tail.value : -1;
  }
  empty() {
    return this.size === 0 ? 1 : 0;
  }
  getSize() {
    return this.size;
  }
}

function solution(n, testArray) {
  const queue = new Queue();
  const result = [];
  for (let i = 0; i < n; i++) {
    const [action, value] = testArray[i].split(" ");

    switch (action) {
      case "push":
        queue.enqueue(Number(value));
        break;
      case "pop":
        result.push(queue.dequeue());
        break;
      case "size":
        result.push(queue.getSize());
        break;
      case "empty":
        result.push(queue.empty());
        break;
      case "front":
        result.push(queue.front());
        break;
      case "back":
        result.push(queue.back());
        break;
    }
  }
  console.log(result.join("\n"));
}

solution(n, testArray); //클래스는 호이스팅 안됨.
