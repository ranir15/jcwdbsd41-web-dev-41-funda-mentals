// 1. AREA OF RECTANGLE
const lengthRectangle = 5;
const widthRectangle = 3;

const areaRectangle = lengthRectangle * widthRectangle;

console.log(areaRectangle);


// 2. PERIMETER OF RECTANGLE
const perimeterRectangle = 2 * (lengthRectangle + widthRectangle);

console.log(perimeterRectangle);


// 3. DIAMATER, CIRCUMFERENCE, AREA OF CIRCLE
const radiusCircle = 5;
const diameterCircle = 2 * (radiusCircle);
const circumference = 2 * Math.PI * (radiusCircle);
const areaCircle = Math.PI * (radiusCircle)^2;

console.log(`The circle's diameter is ${diameterCircle}, with a circumference of ${circumference} and an area of ${areaCircle}`)


// 4. ANGLES OF TRIANGLE
const angleTriangle01 = 80;
const angleTriangle02 = 65;
const angleTriangle03 = 180 - (angleTriangle01 + angleTriangle02);

console.log(angleTriangle03)


// !!!!!!!!!!!! 5. CONVERT DAYS -> YEAR, MONTH, DAYS
// Try to use Math.floor
let totalDays = "366";

let year = parseInt(totalDays/365);
let month = parseInt((totalDays%365)/30);
let day = parseInt((totalDays%365)%30);

console.log(year);
console.log(month);
console.log(day);


// 6. DIFFERENCE BETWEEN DATES (IN DAYS)
const date1 = new Date("2022/01/20");
const date2 = new Date("2022/01/22");
const diffInMs = Math.abs(date2 - date1);
const diffInDays = Math.floor(diffInMs / (1000 * 60 * 60 * 24));

console.log(diffInDays)