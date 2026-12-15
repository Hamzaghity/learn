// let myNmber = "15a";
// let validNumer = Number(myNmber);
// console.log(validNumer);

// let str = "hussein";
// console.log(str.length);



// let name = prompt("enter your name:");
// let age = prompt("enter your age:");
// let police= prompt("are u police (yes/no):");

// police = police.toLowerCase();
// let validNumer = Number(age);
// console.log(validNumer);
// console.log(name.length);


let num1 = Number(prompt("Enter first number"));
let num2 = Number(prompt("Enter second number"));
let oppo = prompt("Enter operator (+, -, *, /)");

if (isNaN(num1) || isNaN(num2)) {
    console.log("Please enter valid numbers");
}
else {
    switch (oppo) {
        case "+":
            console.log(num1 + num2);
            break;

        case "-":
            console.log(num1 - num2);
            break;

        case "*":
            console.log(num1 * num2);
            break;

        case "/":
            if (num2 === 0) {
                console.log("Cannot divide by zero");
            } else {
                console.log(num1 / num2);
            }
            break;

        default:
            console.log("Invalid operator. Use +, -, *, or /");
    }
}