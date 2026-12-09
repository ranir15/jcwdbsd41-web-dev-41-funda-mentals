/*
const studentData1 = {
    name: "Clive",
    email: "clive@gmail.com",
    age: 15/10/2001,
    score: 100,
};

const studentData2 = {
    name: "Jill",
    email: "jill@gmail.com",
    age: 27/10/2004,
    score: 80,
};

const studentData3 = {
    name: "Cid",
    email: "cid@gmail.com",
    age: 10/1/2008,
    score: 30,
};
*/

class studentData {
    name = "";
    email = "";
    age = new Date("");
    score = 0;

    constructor(score, age){
        this.score = score;
        this.age = age;
    }
}