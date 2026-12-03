// METHODS  : Code siap pakai, berfungsi utk manipulasi data

// STRING METHODS
// Slice
// .slice(startIndex, endIndex)
const description = "Lorem ipsum dolor amet";
console.log(description.slice(0,5)); // slice index ke-0 sampai ke-4 -> "Lorem"
console.log(description.slice(3,6)); // slice index ke-3 sampai ke-5 -> "em "
console.log(description.slice(8,4)); // Outputnya kosong karena startIndex tidak boleh lebih dri endIndex. STRICT!
// endIndex is not counted in the output
// Can only work on STRING

// Substring
// .substring(startIndex, endIndex)
const title = "Belajar Pemrograman";
console.log(title.substring(0,5)); // substring index ke-0 sampai ke-4 -> "Belaj"
console.log(title.substring(5,0)); // Di-reverse; .substring(0,5). NOT strict
console.log(title.substring(1000,0)); // Will count ALL of the words

// Replace
// .replace(findText, newText)
const desc = "Belajar pemrograman Javascript dan Javascript";
console.log(desc.replace("Javascript","Typescript")); // Replace the first "Javascript" only
// Case sensitive, so "javascript" will not be replaced

// ToUpperCase & ToLowerCase
// convert to all UPPERCASE or all lowercase
const alphabet = "abcDEF";
console.log(alphabet.toUpperCase());
console.log(alphabet.toLowerCase());

// IndexOf & LastIndexOf
// .indexOf(findText) -> find the FIRST index
// .lastIndexOf(findText) -> find the LAST index
const characters = "Puwadhika Digital School";
console.log(characters.indexOf("a"));
console.log(characters.lastIndexOf("a"));
console.log(characters.indexOf("A")); // Outputnya -1 karena tidak ditemukan; CASE SENSITIVE

// Search
// .search(findText) -> Mencari suatu karakter, BOOLEAN output
const Description = "Belajar Web Development";
console.log(Description.search("Web")); // Outputnya index ke-8; only the FIRST letter of the word is counted
console.log(Description.search("W")); // Same output as above
console.log(Description.search("w")); // Outputnya -1 karena tidak ditemukan; CASE SENSITIVE
