// ADD ELEMENT AT END OF ARRAY
const array = [1,2,3,4];
const newElement = 10;

function AddItemArray(arrNumbers, newItem){
    if (arrNumbers.includes(newItem) === false) arrNumbers.push(newItem);

    return arrNumbers;
}

console.log(AddItemArray(array, newElement));