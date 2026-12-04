// ARRAY

// Declaration
const alphabets = ["a", "b", "c", "d", "e"];
const randomStr = new Array("x", "y", "z");


// Read Data
const fruits = ["Apel", "Anggur", "Jeruk", "Nanas"];
console.log(fruits[1]) // output: Anggur
console.log(fruits[3]) // output: Nanas
console.log(fruits[100]) // output: undefined


// Update Data
const foods = ["Gafo-Gado", "Mie Ayam", "Ayam Geprek"];
foods[2] = "Bakmi"; // output: Ayam Geprek -> Bakmi
foods[5] = "Mie Goreng"; // output: <2 empty space>, Mie Goreng
console.log(foods);


// Delete Data
const province = ["Banten", "Jakarta", "Jawa Barat"];
delete province[0]; // output: <empty space>, Jakarta, Jawa Barat. Does NOT move index
console.log(province);