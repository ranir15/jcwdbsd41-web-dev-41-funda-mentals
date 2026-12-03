// LOGICAL OPERATOR
/*
    AND (&&)
    - Apabila salah 1 kondisi bernilai FALSE, hasil akhir akan FALSE
    - Apabila ingin output akhir bernilai TRUE, semua kondisi harus bernilai TRUE

    OR (||)
    - Apabila salah 1 kondisi bernilai TRUE, hasil akhir akan TRUE
    - Apabila ingin output akhir bernilai FALSE, semua kondisi harus bernilai FALSE

    NOT (!)
    - Negasi/kebalikan
*/

// AND
console.log(10 === 10 && 1 === "1"); // true AND false -> false
console.log(String(123) == "123" && 10 === "10" && Number("1") === "1"); // true AND false AND false -> false
console.log(1 === 1 && 2 === 2 && "abc" === "abc"); // true AND true AND true


// OR
console.log("abc" == "ABC" || 1 === 1); // false OR true -> true
console.log(parseInt("123abc") === Number("123abc") || 100 !== "100"); // false OR true -> true
    // parseInt - TAKES numbers until it reaches string (eg^. 123)
        // if STARTS with string (eg. z123), immediate NaN
    // Number - if there's ANY string, immediate NaN
console.log(NaN === NaN);


// NOT
console.log(!(1 === 1 && 2 == "2")); // !(true) -> false