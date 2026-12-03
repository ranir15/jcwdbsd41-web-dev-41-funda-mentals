// PRIMITIVE DATA TYPES
// - String
// - Number
// - Boolean
// - Undefined & Null

// STRING   : Tipe data yg nilainya diapit (flanked/bracketed) dgn '...'/"..."/`...`
let campusName = "Purwadhika BSD";
console.log(typeof campusName);
let randomString = "12344";
console.log(typeof randomString);

// NUMBER
let score = 100;
let discount = 10.5;
console.log(typeof score);
console.log(typeof discount);

// BOOLEAN  : Tipe data yg berisikan 2 nilai, yaitu true/false
const isGraduated = true;
const isPassed = false;
console.log(isGraduated);
console.log(isPassed);

// UNDEFINED & NULL
let startNumber;
// OR -> let startNumber = undefined;

let endNumber = null;

console.log(startNumber);
startNumber = 1000;
console.log(endNumber);








// STRING LITERALS
let fullName = "Abby";
let address = "BSD";
let age = 30;

// Halo, nama saya adalah fullName. Rumah saya ada di address, dan umur saya yaitu age tahun.
console.log("Halo, nama saya adalah " + fullName + ". Rumah saya ada di " + address + ", dan umur saya yaitu " + age + " tahun.");
console.log(`Halo, nama saya adalah ${fullName}. Rumah saya ada di ${address}, dan umur saya yaitu ${age} tahun.`);
// 2nd HAS to use `...` NOT "..."

