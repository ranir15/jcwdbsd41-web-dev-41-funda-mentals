/*
    1. Total belanja >= 200.000 dan memiliki member -> Diskon 5%
    2. Total belanja >= 200.000 dan TIDAK memiliki member -> Diskon 3%
    3. Total belanja < 200.000 (member/non-member) -> Tidak diskon

    Example:

        const TotalPrice = 210000
        const isMember = true

        Output:
            Total Belanja   : Rp210.000
            Diskon          : 5%
            Potongan        : Rp10.500
            Total Bayar     : Rp199.500
*/

const totalPrice = 210000;
const isMember = true;
const minPurchase = 200000;
let discount = 0;
let deduction = 0;
let TotalPurchase = 0;

if (totalPrice >= minPurchase && isMember === true) {
    discount = 0.05;
    deduction = (totalPrice * discount);
    TotalPurchase = (totalPrice - deduction);
} else if (totalPrice >= minPurchase && isMember === false) {
    discount = 0.03;
    deduction = (totalPrice * discount);
    TotalPurchase = (totalPrice - deduction);
} else {
    discount = 0;
    deduction = (totalPrice * discount);
    TotalPurchase = (totalPrice - discount);
}

console.log(`
    Total Belanja   : Rp${totalPrice}
    Diskon          : ${discount * 100}%
    Potongan        : Rp${deduction}
    Total Bayar     : Rp${TotalPurchase}`)