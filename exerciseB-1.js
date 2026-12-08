// SUM ONLY NUMBERS IN ARRAY
const mixedArray =["3", 1, "string", null, false, undefined, 2];

function sumNumbersOnly (array){
let sumNumber = 0;
    for(let i=0; i<array.length; i++){
        if(typeof array === "number"){
            sumNumber += value;
            }
    }
    return sumNumber
}

console.log(sumNumbersOnly(mixedArray));