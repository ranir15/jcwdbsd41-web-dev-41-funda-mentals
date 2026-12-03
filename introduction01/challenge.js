let phoneNumber1 = "6287822114455"
console.log(phoneNumber1.slice(0,13).replace("455","***"));

// CORRECT ANSWER
let phoneNumber2 = 628782211368578
console.log(phoneNumber2.toString().slice(0,-3) + "***");

const phoneNumber3 = 622394782374
console.log(phoneNumber3.toString().substring(0,-3) + "***");

// ALTERNATIVE
// Step 1 - Declare input
const phoneNumber4 = 6287822114455
// Step 2 - Convert to string
const phoneNumberToString = phoneNumber4.toString();
// Step 3 - Take the PUBLIC phone number digits
const showPhoneNumber = phoneNumberToString.slice(0,phoneNumberToString.length-3);

console.log(`${showPhoneNumber}***`);

// IN-LINE
console.log(phoneNumber4.toString().slice(0,phoneNumber4.toString().length-3) + "***");