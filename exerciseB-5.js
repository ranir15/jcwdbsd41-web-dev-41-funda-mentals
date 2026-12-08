// FIND DIFFERENCE OF 2 ARRAYS
const arr1 = [1,2,3,4,5];
const arr2 = [3,4,5,6,7];

function difference (arr1, arr2){
const diffArray = [];

for(let i=0; i < arr1.length; i++){
    diffArray.push(arr2[i]-arr1[i]);
}
return difference;
}
console.log(difference(arr1, arr2));