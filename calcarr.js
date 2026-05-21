"use strict";
function calcArray(arr) {
    const sum = arr.reduce((acc, val) => acc + val, 0);
    const count = arr.length;
    return { sum, count };
}
const arrayNumbers = [1, 5, 5, 5, 6];
const test = calcArray(arrayNumbers);
console.log(`Sum: ${test.sum} & count: ${test.count}`);
