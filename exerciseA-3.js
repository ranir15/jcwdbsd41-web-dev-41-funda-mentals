// SECOND SMALLEST NUMBER
const numbers = [5,3,1,7,2,6];

function secondSmallestNum(arr) {
    arr.sort((a, b) => a - b);
    return arr[1];
}

console.log(secondSmallestNum(numbers));