// OBJECT
const user = {
    username: "defryan",
    email: "defryan@hmail.com",
    password: "abc12345",
};
// property : data yg disempen di dalam object (eg. username: "defryan")

const profile = new Object();
profile.fullName = "M Defryan";
profile.address = "Bogor";
profile. hobby = "Ngoding";

console.log(user);
console.log(profile);


const student = {
    greeting(){
        console.log("Hello Student!");
    }
}
student.greeting();


const userProfile = {
    firstname: "Muhammad",
    lastName: "Defryan",
    password: "abc12345",
    'full-address': "lorem ipsum",
};
console.log(userProfile.firstname);
console.log(userProfile.lastName);
console.log(userProfile["password"]);
console.log(userProfile["full-address"]);


// OPTIONAL CHAINING
const userData = {
    username: "defryan",
}
// console.log(userData?.address.province); output: ERROR
console.log(userData?.address?.province) // output: Undefined. safer


// MUTABLE VS IMMUTABLE
// IMMUTABLE
let fullName = "M Defryan";
fullName[0] = "S" // Tidak merubah fullName
fullName = "S Defryan"; // Harus di-recreate
console.log(fullName);

// MUTABLE
const fruits = ["Anggur"];
fruits.push("Nanas");
console.log(fruits);



const vegetables = ["Brokoli", "Sawi"];
const newVegetables = vegetables;
newVegetables.push("Kangkung");
console.log(newVegetables);
console.log(vegetables);
// output: the .push will add to both variables bc they're referencing e/o

// Spread Operator
{
    const vegetables = ["Brokoli", "Sawi"];
    const newVegetables = [...vegetables]; // "..." prevents cross-referencing
    newVegetables.push("Wortel");
    console.log(vegetables);
    console.log(newVegetables);
}

const User = {
    username: "defryan"
};
const NewUser = {...User};
NewUser.password = "abc12345";
console.log(User);
console.log(NewUser)