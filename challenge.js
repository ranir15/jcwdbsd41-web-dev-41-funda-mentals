/**
Supermarket punya banyak category, seperti FnB, fashion, electronic.
1. Sebutkan property apa saja yg terdapat di tiap2 category product
2. Buatkan class utk tiap2 category product tersebut
 */

class Product{
    name = "";
    price = 0;
    discount = 0;

    constructor(name,price,discount){
        this.name = name;
        this.price = price;
        this.discount = discount;
    }
}
// Use the above when the categories are repeated constantly in other Classes
// eg: Name, Price, Discount are all present below

class foodNbev extends Product { // "extends" is used to point which class is called
    expiryDate = new Date("");
    weight = 0;

    constructor(name, price, discount, expiryDate, weight){
        super(name,price,discount); // use "super" to call the categories
        this.expiryDate = expiryDate;
        this.weight = weight;
    }
}

class fashion extends Product {
    color = "";
    material = "";

    constructor(name, price, discount, color, material){
        super(name, price, discount);
        this.color = color;
        this.material = material;
    }
}

class electronic extends Product {
    warranty = new Date("");
    type = "";

    constructor(name, price, discount, warranty, type){
        super(name,price,discount);
        this.warranty = warranty;
        this.type = type;
    }
}

const elect1 = new electronic("Samsung", 50000, 0.5, 15/10/2026, "Phone")
console.log(elect1);
// don't forget "new" before className