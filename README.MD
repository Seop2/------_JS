# 백준 입출력 기본 템플릿

```js
const fs = require("fs");
const filePath = process.platform === "linux" ? "/dev/stdin" : "./input.txt";
let input = fs.readFileSync(filePath).toString().trim().split("\n");
```

# 🚀 자바스크립트 메서드 정리

코딩 테스트에서 빈번하게 사용되는 자바스크립트(ES6+) 핵심 메서드 요약본입니다.

## 1. 배열 (Array) 메서드

### 📌 요소 조작 (추가, 제거, 수정)

| 메서드                 | 설명                               | 비고           |
| :--------------------- | :--------------------------------- | :------------- |
| `.push(x)`             | 배열 끝에 요소 추가                | $O(1)$         |
| `.pop()`               | 배열 끝 요소 제거 및 반환          | $O(1)$         |
| `.unshift(x)`          | 배열 맨 앞에 요소 추가             | $O(n)$         |
| `.shift()`             | 배열 맨 앞 요소 제거 및 반환       | $O(n)$         |
| `.splice(pos, k, val)` | `pos`부터 `k`개 제거 후 `val` 추가 | **원본 수정**  |
| `.slice(s, e)`         | `s`부터 `e-1`까지 복사본 반환      | 원본 유지      |
| `.fill(val)`           | 배열의 모든 요소를 `val`로 채움    | 초기화 시 유용 |

### 📌 탐색 및 정렬

- **`.indexOf(x)`**: 요소의 첫 인덱스 반환 (없으면 `-1`).
- **`.includes(x)`**: 요소 포함 여부 확인 (`true/false`).
- **`.sort((a, b) => a - b)`**: **숫자 오름차순 정렬** (기본 sort는 문자열 기준이므로 주의).
- **`.sort((a, b) => b - a)`**: 숫자 내림차순 정렬.
- **`.reverse()`**: 배열 순서 반전.

### 📌 고차 함수 (Iteration)

- **`.map(v => ...)`**: 각 요소를 변환하여 새로운 배열 반환.
- **`.filter(v => ...)`**: 조건을 만족하는 요소만 골라 새 배열 반환.
- **`.reduce((acc, cur) => ..., init)`**: 배열을 하나의 값으로 축약 (합계 등).
- **`.find(v => ...)`**: 조건을 만족하는 첫 번째 요소 반환.
- **`.findIndex(v => ...)`**: 조건을 만족하는 첫 번째 요소의 인덱스 반환.

---

## 2. 문자열 (String) 메서드

| 메서드               | 설명                                     |
| :------------------- | :--------------------------------------- |
| `.split(sep)`        | 구분자로 나누어 **배열**로 반환          |
| `.join(sep)`         | 배열 요소를 합쳐 **문자열**로 반환       |
| `.substring(s, e)`   | `s`부터 `e-1`까지 문자열 추출            |
| `.replace(reg, val)` | 매칭되는 문자 치환 (`replaceAll`은 전체) |
| `.trim()`            | 양 끝 공백 제거                          |
| `.toUpperCase()`     | 대문자로 변환                            |
| `.toLowerCase()`     | 소문자로 변환                            |
| `.length`            | 문자열 길이 반환 (속성)                  |

---

## 3. 유용한 코테 패턴 (Tips)

### ✅ 2차원 배열 초기화

```javascript
// 크기가 n이고 0으로 채워진 배열
const arr = Array(n).fill(0);

// n x m 크기의 2차원 배열 초기화 (주의: fill() 사용 시 참조값 문제 발생 가능)
const matrix = Array.from({ length: n }, () => Array(m).fill(0));
```

### 구조 분해 할당

```javascript
// 스왑(Swap)할 때 유용
[a, b] = [b, a];
{a, b} = {b, a}
```

### 스프레드 연산자

```javascript
let str = "Hello";
console.log([...str]); //H,e,l,l,o
```

### 중복 제거

```javascript
const unique = [...new Set(arr)];
```

### 문자열 뒤집기

```javascript
const reversed = str.split("").reverse().join("");
```

### 숫자/문자 확인

```javascript
!isNaN(char); // 숫자 여부 확인
```
