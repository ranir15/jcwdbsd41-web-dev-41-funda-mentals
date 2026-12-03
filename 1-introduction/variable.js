// VARIABLE : Untuk menyimpan data/info

// Syntax : var nama_variable = value;
var programName = "JCWD";
console.log(programName);

// RULES PEMBUATAN VARIABLE
// 1. Nama variable tidak boleh ambigu
var streetname = "Jalan Merdeka";

// 2. Nama variable bisu ditulis dengan format camelCase, PascalCase, snake_case
var studentName;
var StudentName;
var student_name;

var studentScoreModule01 = 100;
var StudentScoreModule01 = 90;
var student_score_module_01 = 70;
console.log(studentScoreModule01);
console.log(StudentScoreModule01);
console.log(student_score_module_01);

// 3. Nama variabel tidak boleh diawali angka/special karakter (KECUALI _ dan $)
// var 5student; SALAH
// var @student; SALAH
// var !student; SALAH
var _student;
var $student;

//                                    Var                   let                const
// Nama variable boleh duplikat?       Ya                  Tidak               Tidak
var studentScore = 100;
var studentScore = 200;
console.log(studentScore);
// Output: 200

const programName1 = "JCWD";
const programName2 = "JCDM";
console.log(programName2);
// HAS to be different

// Isi variable bisa diubah?           Ya                    Ya                  Tidak
// const examModule01Score = 100;
// examModule01Score = 80;
// console.log(examModule01Score);

let examModule01Score = 100;
examModule01Score = 80;
console.log(examModule01Score);

// Punya aturan scope?                Tidak                    Ya                  Ya
const footballName = "Timnas Indonesia";
{
  const footballName = "Malaysia";
  console.log(footballName); // Output FIRST
}
console.log(footballName); // Output SECOND

var footballName1 = "Timnas Inggris";
{
  var footballName1 = "Timnas Jerman";
  console.log(footballName1); // Output "Jerman" bc latest one
}
