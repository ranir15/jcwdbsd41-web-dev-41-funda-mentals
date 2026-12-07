function SumToN(number){
    let total = 0; // loop1 = 1; loop2 = 3; ... 

    for(let i=1; i <= number; i++){
        total += i; 
    }

    return total;
}

console.log(SumToN(10))
console.log(SumToN(5))

function Factorial(number){
    let total = 1;

    for(let i=1; i <= number; i++){
        total *= i; 
    }

    return total;
};

console.log(Factorial(10))