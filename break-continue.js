// BREAK        : Mengentingkan looping
// CONTINUE     : Melwati 1x looping

// BREAK
for(let i=5; i<=10; i++){
    console.log(i);
    if(i === 7) break;
}


// CONTINUE
for(let i=5; i<=10; i++){
    if(i === 7) continue;
    console.log(i);
}


// EXERCISE
const randomStr = "Belajar WebDev"

for(let i=0; i<randomStr.length; i++){
    console.log(randomStr[i]);
}
// length - count how many letters are in a string

// Input
// const RandomStr = Belajar
// const findChar = "a"
// Output: 3
const RandomStr = "Belajar"
const findChar = "a"

for (let i=0; i<RandomStr.length; i++){
    if(RandomStr[i] === findChar){
        console.log(i);
        break;
    }
}