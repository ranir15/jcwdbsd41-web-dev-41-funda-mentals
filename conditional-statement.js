// CONDITIONAL STATEMENTS  : Utk memberikan keputusan

// IF - If false, then no output
const age = 20;
if (age >= 17) {
    console.log("You can create an Identity Card.");
    console.log(">>>");
}

if (age >= 17) console.log("You can now create an Identity Card.");


// IF ELSE
/*
    Syntax:

    if(condition){
        Block of code
    }else{
        Block of code
    }
*/
const totalPrice = 100000;
const paymentCustomer = 50000;

if(paymentCustomer > totalPrice){
    console.log("Payment success.");
}else{
    console.log("Payment failed.");
}


// NESTED IF
/*
    Syntax:

    if(condition){
        Block of code
    }else if(condition){
        Block of code
    }else if(consition){
        Block of code
    }...{
    
    }else{
        Block of code
    }
*/
const examScore = 100;

if(examScore >= 90){
    console.log("Grade: A");
}else if(examScore > 80){
    console.log("Grade: B");
}else if (examScore >= 70){
    console.log("Grade: C");
}else{
    console.log("Grade: D");
}


// SWITCH CASE - CANNOT be used for comparing (>,<), only EXACT
const grade ="C";

switch(grade){
    case "A":
        console.log("Excellent");
        break; // makes sure the result doesn't keep going down (eg. Grade C is Excellent + Good + Average)
    case "B":
        console.log("Good");
        break;
    case "C":
        console.log("Average");
        break;
    default:
        console.log("Lowest");
}