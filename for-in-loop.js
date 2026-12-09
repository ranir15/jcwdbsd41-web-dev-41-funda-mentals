// FOR IN LOOP
const user = {
    username: "Immanuel",
    email: "imm@gmail.com",
};

for (let key in user){
    console.log(key);
    console.log(user[key]); // loops user[username] -> user[email] -> ...
}


// Destructuring Assignment
const foods = ["Ayam Goreng", "Nasi Uduk", "Nasi Padang"];
const [food1, food2, food3] = foods;
console.log(food1);
console.log(food2);
console.log(food3);

{
    const studentPwd = {
        fullName: "Immanuel",
        address: "Bintaro",
        age: 25,
    };

    const {age, fullName, address} = studentPwd;
    console.log(fullName);
    console.log(age);
    console.log(address);
}