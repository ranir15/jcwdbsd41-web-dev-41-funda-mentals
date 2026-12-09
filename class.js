// CLASS    : Template utk membuat object
class User {
    username = "";
    email = "";
    address = "";

    constructor(username,email){
        this.username = username;
        this.email = email;
    }

    addAddress(newAddress){
        this.address = newAddress
    }

    greeting(){
        console.log("Hello user!");
    }
};

const user1 = new User("defryan", "defryan@gmail.com");
const user2 = new User("Immanuel", "imm@gmail.com");
console.log(user1);
console.log(user2);
user1.addAddress("Bogor");
console.log(user1);



// Encapsulation
class BankAccount {
    fullName = "";
    #balance = 0; // the # makes this data private

    constructor(fullName, initBalance){
        this.fullName = fullName;
        this.#balance = initBalance;
        Object.freeze(this); // this makes #balance unable to be edited in public
    }

    set updateBalance(newBalance){
        if(newBalance <= 0) return

        this.#balance += newBalance;
    } // this is to update/add to balance

    get readBalance(){
        return this.#balance
    }

    get readBalance(){
        return this.#balance
    }
};

const user01 = new BankAccount("M. Defryan", 1000000);

user01.updateBalance = 500000;
console.log(user01.readBalance); // output: add 1000000 with 500000
console.log(user01); // only shows fullName bc balance is hidden