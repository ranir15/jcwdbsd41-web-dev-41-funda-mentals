// STRING ARRAY

// Method
const arrString = ["apple", "banana", "cherry", "date"];

function ConcateArrString(arrString) {
    // 1. Keluarkan string paling akhir dan tampung ke dlm var baru.
    let lastStr = arrString.pop();

    // 2. Join deret string dan tambahkan string yg paling akhir.
    return `${arrString.join(", ")}, and ${lastStr}.`;
}

console.log(ConcateArrString(arrString));

// Without Method
function ConcateArrStringWithoutMethod(arrStr) {
    let concateStr= "";

    arrStr.forEach((val,idx) => {
        if (idx === arrStr.length -1){
            concateStr += `and ${val}.`;
        } else {
            concateStr += `${val}, `;
        }
    });
    console.log(concateStr);
}

ConcateArrStringWithoutMethod(["apple", "banana", "cherry", "date"]);