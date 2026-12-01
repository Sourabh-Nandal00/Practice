//lets start practicing with some basic JavaScript code
//Topic: JavaScript essentials, variables and operators, control flow, functions (including built-in functions)

//1. Variables and Operators
//Declaring variables
let name = "John";
let age = 30;
let isStudent = true;

//Using variables
console.log(name);
console.log(age);
console.log(isStudent);

//Using operators
let sum = age + 5; 
let difference = age - 5; 
let product = age * 2;
let quotient = age / 2; 

console.log(sum);
console.log(difference);
console.log(product);
console.log(quotient);

let a = 10;
let b = 5;
console.log(a + b); // 15
console.log(a - b); // 5
console.log(a * b); // 50
console.log(a / b); // 2
console.log(a % b); // 0
console.log(a > b); // true
console.log(a == b); // false
console.log(a === b);// false

//Control Flow
if (age >= 18) {
    console.log(name + " is an adult.");
} else {
    console.log(name + " is a minor.");
}   

//switch
switch (age) {
    case 18:
        console.log(name + " just became an adult.");
        break;  
    case 30:
        console.log(name + " is in his 30s.");
        break;
    default:
        console.log(name + " is of an unknown age.");
}

//fucntions

//defining
function greet(person) {
    return "Hello," + person + "!";

}

//calling;
console.log(greet(name));


