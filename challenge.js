const totalPrice = 210000;
const isMember = true;

if (totalPrice >= 200000 && isMember == true){
    const discount5 = (totalPrice * 0.95);
    const potongan5 = (totalPrice - discount5);
    console.log(`
        Total Belanja ${totalPrice}
        Diskon 5%. Potongan ${potongan5}
        Total Bayar ${discount5}.`);

}else if(totalPrice >= 200000 && isMember == false){
    const discount3 = (totalPrice * 0.97);
    const potongan3 = (totalPrice - discount3);
    console.log(`Total Belanja ${totalPrice}. Diskon 3%. Potongan ${potongan3}. Total Bayar ${discount3}.`);

}else {
    totalPrice < 200000 (isMember == true || isMember == false)
    console.log(`Total Belanja ${totalPrice}. Tidak diskon.`); }