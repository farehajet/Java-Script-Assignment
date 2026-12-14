//Question- 1
let num1 = Number(prompt("Enter First Number: "));
let num2 = Number(prompt("Enter Second Number: "));

let sum = num1+num2;
alert("Addition is:" +sum);

//Question- 2

let snum1 = Number(prompt("Enter First Number:"));
let snum2 = Number(prompt("Enter Second Number:"));

let subtraction = snum1-snum2;
alert("Subtraction is:" +subtraction);

//Question- 3


let mnum1 = Number(prompt("Enter First Number:"));
let mnum2 = Number(prompt("Enter Second Number:"));

let multplication = mnum1*mnum2;
alert("Multiplication is:" +multplication);

//Question- 4

let dnum1 = Number(prompt("Enter First Number:"));
let dnum2 = Number(prompt("Enter Second Number:"));

if (dnum2 === 0){
    alert("Division is not possible by 0");
}else{
    let divison = dnum1/dnum2;
    alert("Division is:" +divison);
}

//Quesrion- 5 

let arnum1 = Number(prompt("Enetr Length:"));
let arnum2 = Number(prompt("Enter Width"));

let arearegtangle = arnum1*arnum2;
alert("Areaa of Rectangle is:" +arearegtangle);

//Question- 6

let radius = Number(prompt("Enter Radius:"));

let areacircle = 3.14*radius*radius;
alert("Area Of Circle is:" +areacircle);

//Question- 7 

let principal = Number(prompt("Enter Principal Amount:"));
let rate = Number(prompt("Enter Rate of Interest:"));
let time = Number(prompt("Enter Time in Years:"));

let simpleinterest = (principal*rate*time) /100;
alert("Simple Amount of Interest;" +simpleinterest);

//Question- 8 

let a = Number(prompt("Enter First Number:"));
let b = Number(prompt("Enter Second Number:"));
let c = Number(prompt("Enter Third Number:"));

let average = (a+b+c)/3;
alert("Average of three Numbers is:" +average);

//Question- 9 

let celsius = Number(prompt("Enter Temperature in Celsius"));

let fahrenheit = (celsius*9/5)+32;
alert("Temperature in fahrenheitb is:" +fahrenheit);

//Question- 10

let price = Number(prompt("Enter the Price of Product:"));
let quantity = Number(prompt("Enter the quantity of Product:"));

let total = price*quantity;
alert("Total Amount of bill is:₹" +total);


// **Bonus Challenge**


let bnum1 = Number(prompt("Enter first number:"));
let bnum2 = Number(prompt("Enter second number:"));

let operator = prompt("Enter operator (+, -, *, /):");
let result; if (operator === "+") {
    result = bnum1 + bnum2;
}
else if (operator === "-") {
    result = bnum1 - bnum2;
}
else if (operator === "*") {
    result = bnum1 * bnum2;
}
else if (operator === "/") {
    if (bnum2 === 0) {
        alert("Cannot divide by 0!");
    }
    else {
        result = bnum1 / bnum2;
    }
}
else {
    alert("Invalid operator!");
}

if (operator === "+" || operator === "-" || operator === "*") {
    alert("Result: " + result);
}
else if (operator === "/" && bnum2 !== 0) {
    alert("Result: " + result);
}
