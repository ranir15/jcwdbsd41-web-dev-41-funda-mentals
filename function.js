// FUNCTION     : Wadah menampung code

// Declaration
function greeting(){
    console.log("Hello, world!");
}

// Expression
const welcome = function() {
    console.log("Welcome!");
}

// Arrow
const printOut = () => {
    console.log("Hello!!!");
};

greeting();
welcome();
printOut();


// w/ Parameters
function Greeting(name, program) {
    console.log(`Hello, ${name}! Program: ${program}`);
}
Greeting("Hifni", "JCWD");
Greeting("Darrel", "WHATEVER");
Greeting("Ihwan", "Anything");
/* function NAME(para1, para2, para3, ...) {
        console.log(`Any text ${para1}.`);
    }
NAME(inputpara1, inputpara2, ...)
*/

const printUser = (username, email) => {
    console.log(`Hello ${username}. Email ${email}.`);
}
printUser("Meow", "Yay");


// Scope (w/ Return)
function PrintData () {
    const fullName = "Defryan";
    const address = "BSD";

    return [fullName, address];
}
const newFullName = PrintData();
console.log(newFullName[0]);
console.log(newFullName[1]);
// add RETURN inside so the const can be used outside the {}/scope


// Destructuring Array
const[x,y] = PrintData();
console.log(x);
console.log(y);
// the name of const (ie. fullName) does not need to match when outputting
// based on URUTAN (eg. fullName -> address)