// FOR LOOP
/*
    Syntax:
    for(first condition; condition; exit way){
        Block of code/task
    }
*/


for(let i=1; i<=10; i++){
    console.log("Hello JCWD!");
}
// i=1; 1<=10? True -> show output
// i=2; 1<=10? True -> show output
// i=3; 1<=10? True -> show output
// ...
// i=10; 1<=10? False -> NO output


for(let i=0; i<3; i++){
    console.log(i); // 0 -> 1 -> 2 outputs
}


/* for(let i=0; i<3; i--){
    console.log(i);
}
        ^infinite looping
*/

for(let i=-10; i<10; i++){
    console.log(i);
}


// WHILE LOOP
/*
    Syntax:
    while(condition){
        Block of code/task
    }
*/
let i=1;
while(i<5){
    console.log("Hello, JCWD!");
    i++
}

// DO WHILE
/*
    Syntax:
    do{
        Block of code/task
    }while(condition)
*/
let init=0;
do{
    console.log(init);
    init++;
}while(init <= 5)

{
    let i=0;
    while(i < 0){
        console.log(i);
        i++
    }
}