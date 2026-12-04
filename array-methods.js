// ARRAY METHODS

const numbers = [1, 2, 3, 4, 5];
//  .push   : Menambahkan item baru di index TERAKHIR array
numbers.push(1000);
console.log(numbers); // output: 1 2 3 4 5 1000

// .unshift : Menambahkan item baru di index PALING AWAL array
numbers.unshift(0);
console.log(numbers)


const randomArr = ["Banten", true, 1000];
// .shift   : Mengahpus item di index PALING AWAL
randomArr.shift();
console.log(randomArr); // output: true, 1000

// .pop     : Mengahpus item di index PALING AKHIR
randomArr.pop();
console.log(randomArr); // output: true


// .splice  : Menambahkan, merubah, menghapus item di array
// .splice(startIndex, totalDataToDelete, newData, new Data, ...)
const fruits = ["Nanas", "Anggur", "Jeruk"];
fruits.splice(0,2);
console.log(fruits); // output: Jeruk

const cars =["Toyota,", "Daihatsu", "Honda"];
cars.splice(1,1, "Wuling", "Jaecoo");
console.log(cars); // output: Toyota, Wuling, Jaecoo, Honda

const vegetables = ["Kol", "Brokoli", "Wortel"];
vegetables.splice(2,0, "Sawi")
console.log(vegetables); // output: Kol, Brokoli, Sawi, Wortel


// .concat  : Menggabungkan 2 array
const nums1 = [1,2,3];
const nums2 = [111,222,333];
const nums3 = [12, 34, 56];
const result = nums1.concat(nums2, nums3);
console.log(result); // output: 1 2 3 111 222 333 12 34 56

// .slice
const programsInPurwadhika = ["JCWD", "JCDM", "JCBDA", "JCAI"];
console.log(programsInPurwadhika.slice(0,3)); // slice dri 0-2
// output: JCWD JCDM JCBDA

// .includes : Mengecek suatu data di dalam array
const students = ["Maharani", "Adrian", "Daffa"];
console.log(students.includes("Daffa")) // output: boolean. case sensitive