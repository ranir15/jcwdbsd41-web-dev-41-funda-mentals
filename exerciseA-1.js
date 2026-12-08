// MIN/MAX/AVG

// No Sort
const arr = [12,5,23,18,4,45,32];

function findLowestHighest(numbers){
    let lowest = numbers[0];
    let highest = numbers[0];
    let totalNumbers = numbers[0];


for (let i = 1; i < numbers.length; i++){
    if (numbers[i] < lowest) lowest = numbers[i];
    if (numbers[i] > highest) highest = numbers[i];
    totalNumbers += numbers[i];
}

return `Lowest number is ${lowest}. Highest is ${highest}. Average is ${totalNumbers / numbers.length}.`
}

console.log(findLowestHighest(arr));


// Sort
function findLowestHighestSort(numbers){

    let numbersSorted = numbers.sort((a,b) => a-b);
    let numbersReduced = numbers.reduce((preValue, currentValue) => preValue + currentValue, 0);
    let lowest = numbersSorted[0];
    let highest = numbersSorted[numbersSorted.length-1];
    let average = numbersReduced/numbers.length;

    return `Lowest number is ${lowest}, highest is ${highest}, while average is ${average}.`
}

console.log(findLowestHighestSort([3,100,25,50,10]));
