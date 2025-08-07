//1-Uy.ishi

//1-masala
// function add(arr, R) {
//     let minDiff = Infinity;
//     let pair = [];
//     for (let i = 0; i < arr.length - 1; i++) {
//         let sum = arr[i] + arr[i + 1];
//         let diff = Math.abs(sum - R);
//         if (diff < minDiff) {
//             minDiff = diff;
//             pair = [arr[i], arr[i + 1]];
//         }
//     }
//     console.log(pair);
// }
// add([21, 43, 11, 45, 4, 32, 54], 35);

// 2-masala
// function add(arr) {
//     let firstEven = arr.find(x => x % 2 === 0);
//     if (firstEven === undefined) {
//         console.log(arr);
//         return;
//     }
//     let result = arr.map(x => x % 2 === 0 ? x * firstEven : x);
//     console.log(result);
// }
// add([1, 4, 5, 2, 33, 1, 8, 22]);

// 3-masala
// function add(arr) {
//     let lastOdd = [...arr].reverse().find(x => x % 2 === 1);
//     if (lastOdd === undefined) {
//         console.log(arr);
//         return;
//     }
//     let result = arr.map(x => x % 2 === 1 ? x * lastOdd : x);
//     console.log(result);
// }
// add([2, 55, 2, 21, 44, 3]); 

// 4-masala
// function add(arr) {
//     let max = Math.max(...arr);
//     let min = Math.min(...arr);
//     let maxIndex = arr.indexOf(max);
//     let minIndex = arr.indexOf(min);
//     [arr[maxIndex], arr[minIndex]] = [arr[minIndex], arr[maxIndex]];
//     console.log(arr);
// }
// add([23, 43, 12, 56, 64]);

// 8-masala
// function add(arr) {
//     let result = [];
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] !== arr[i + 1]) {
//             result.push(arr[i]);
//         }
//     }
//     console.log(result);
// }
// add([12, 43, 23, 54, 12]); 
// add([12, 43, 23, 23, 54, 12, 23]);

// 9-masala
// function add(arr) {
//     let counts = {};
//     arr.forEach(x => counts[x] = (counts[x] || 0) + 1);
//     let result = arr.filter(x => counts[x] >= 3);
//     console.log(result);
// }
// add([12, 12, 44, 54, 44, 44, 2, 22, 2, 2]);

// 10-masala
// function add(arr) {
//     let sum = 0;
//     arr.forEach((x, index) => {
//         if (x % 2 === 0) sum += index;
//     });
//     console.log(sum);
// }
// add([2, 43, 53, 23, 22, 53, 88, 10]);

// 2-Uyga.vazifa

// 1-masala
// function add(str) {
//     str = str.toLowerCase().replace(/[^a-z0-9]/g, '');
//     return str === str.split('').reverse().join('');
// }
// console.log(add("level")); 
// console.log(add("apple")); 

// 2-masala
// function add(arr, index1, index2) {
//     [arr[index1], arr[index2]] = [arr[index2], arr[index1]];
//     return arr;
// }
// console.log(add([1, 2, 3, 4], 1, 2)); 

// 3-masala
// function add(str) {
//     const frequency = {};
//     for (let char of str.toLowerCase()) {
//         if (/[a-z]/.test(char)) {
//             frequency[char] = (frequency[char] || 0) + 1;
//         }
//     }
//     return frequency;
// }
// console.log(add("javascript"));

// 4-masala
// function add(str1, str2) {
//     const cleanStr = str => str.toLowerCase().replace(/[^a-z0-9]/g, '').split('').sort().join('');
//     return cleanStr(str1) === cleanStr(str2);
// }
// console.log(add("listen", "silent")); 
// console.log(add("hello", "world")); 

// 5-masala
// function add(str1, str2) {
//     const cleanStr = str => str.toLowerCase().replace(/[^a-z0-9]/g, '').split('').sort().join('');
//     return cleanStr(str1) === cleanStr(str2);
// }
// console.log(add("listen", "silent"))
// console.log(add("hello", "world"));

// 6-masala
// function add(str) {
//     let maxLength = 0;
//     let start = 0;
//     const charIndex = {};

//     for (let end = 0; end < str.length; end++) {
//         if (charIndex[str[end]] !== undefined && charIndex[str[end]] >= start) {
//             start = charIndex[str[end]] + 1;
//         } else {
//             maxLength = Math.max(maxLength, end - start + 1);
//         }
//         charIndex[str[end]] = end;
//     }
//     return str.substring(start, start + maxLength);
// }
// console.log(add("abcbcbb")); 
// console.log(add("bbbbb")); 