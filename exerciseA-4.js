const arrayOne = [1,2,3];
const arrayTwo = [3,2,1];

function SumToArray(arrayOne, arrayTwo){
    const sumArray = [];
    // ^empty array that will be updated with below code

for (let i=0; i< arrayOne.length; i++){
    sumArray.push(arrayOne[i]+arrayTwo[i]);
}
return sumArray;
}
console.log(SumToArray(arrayOne, arrayTwo));