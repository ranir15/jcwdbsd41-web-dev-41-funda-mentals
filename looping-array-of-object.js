const products = [
{ name: "Indomie", price: 3100 },
{ name: "Pepsoden", price: 19000 }
];

products[0]; // output: { name: "Indomie", price: 3100 }
products[0].name // output: "Indomie"
products[0]["price"] // output: 3100. this is same as above just diff style

// Three ways to show all products:
// 1)
for(let i=0; i < products.length; i++){
    console.log(products[i].name);
    console.log(products[i].price);
}
// 2)
for(let product of products){
    console.log(product.name);
    console.log(product.price);
}
// 3)
products.forEach((product) => {
    console.log(product.name);
    console.log(product.price);
})