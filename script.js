function welcome() {
    console.log("Welcome to Stackly IT");
}
welcome();



function employee(name, department, salary) {
    console.log("Employee Name :", name);
    console.log("Department :", department);
    console.log("Salary :", salary);
}
employee("Gajulapalli", "Developer", 30000);



function bonus(salary, bonusAmount) {
    console.log("Total Salary :", salary + bonusAmount);
}

bonus(40000, 5000);





function result(marks) {
    if (marks >= 35) {
        console.log("Pass");
    } else {
        console.log("Fail");
    }
}

result(45);







function getName() {
    return "Naveen";
}

let employeeName = getName();
console.log(employeeName);





function productPrice() {
    return 25000;
}

let price = productPrice();
let gst = price * 18 / 100;

console.log("Price :", price);
console.log("Price with GST :", price + gst);






function demo() {

    if (true) {
        var a = 10;
        let b = 20;
        const c = 30;
    }

    console.log(a); // 10
    // console.log(b); // Error
    // console.log(c); // Error
}

demo();




console.log(a);
var a = 100;





function morning() {
    console.log("Good Morning");
}

morning();





let message = function () {
    console.log("Welcome Employee");
};

message();





let training = () => {
    console.log("JavaScript Training");
};

training();





function company() {
    return "Stackly";
}

let companyName = company();

console.log("Welcome " + companyName);





function dashboard() {
    console.log("Dashboard Loaded");
}

function login(callback) {
    console.log("Login Successful");
    callback();
}

login(dashboard);





function delivered() {
    console.log("Delivered");
}

function preparing(callback) {
    console.log("Preparing Food");
    callback();
}

function order(callback) {
    console.log("Order Received");
    callback(delivered);
}

order(preparing);




function* coupon() {
    yield "10% Discount";
    yield "20% Discount";
    yield "30% Discount";
    yield "Better Luck Next Time";
}

let offer = coupon();

console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);
console.log(offer.next().value);





function* fruits() {
    yield "Apple";
    yield "Orange";
    yield "Banana";
}

let fruit = fruits();

console.log(fruit.next().value);
console.log(fruit.next().value);
console.log(fruit.next().value);



function discount(price) {
    return function (discount) {
        console.log("Final Price :", price - (price * discount / 100));
    };
}

discount(1000)(10);





function salary(salaryAmount) {
    return function (bonus) {
        return function (allowance) {
            console.log(salaryAmount + bonus + allowance);
        };
    };
}

salary(30000)(5000)(2000);







function dashboard() {
    console.log("Load Dashboard");
}

function login() {
    console.log("Login Successful");
    dashboard();
}

function password() {
    console.log("Verify Password");
    login();
}

function username() {
    console.log("Enter Username");
    password();
}

username();