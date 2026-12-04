const fruits = ["Anggur", "Jeruk", "Nanas"];
for (let i=0; i < fruits.length; i++) {
    console.log(i);
    console.log(fruits[i]); // fruits[0] -> fruits[1] -> fruits[2]
}

// for ... of
const drinks = ["Es Teh", "Air Mineral", "Es Teller"];
for (let item of drinks) {
    console.log(item); // output: Es Teh, Air Mineral, Es Teller
}


const numbers = [100, 50, 10];
// .forEach
numbers.forEach((item, idx) => {
    console.log(item);
    console.log(idx);
});

// .map
const newNumbers = numbers.map((item, idx) => {
    return item * 2;
});
console.log(newNumbers);
// if u want to modify/change the array, use this

// .filter
const alphabets = ["a", "b", "c", "d", "e"];
const filteredAlphabets = alphabets.filter((item, idx) => {
    if (item === "a") return item;
});
console.log(filteredAlphabets);

// item = the actual number/string/value inputted in the array
// idx = the idx of the value inside the array (usually starts from 0)