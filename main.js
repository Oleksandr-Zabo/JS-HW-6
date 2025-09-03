//1.1
let age = prompt("Enter your age");
if (age >= 60) {
    alert("Рекомендується відпочинок");
}
else if (age >= 18) {
    alert("Доступ дозволено");
} else {
    alert("Доступ заборонено");
}

//1.2
let firstNumber = prompt("Enter the first number");
let secondNumber = prompt("Enter the second number");
let operator = prompt("Enter an operator (+, -, *, /)");
switch (operator) {
    case "+":
        alert("Result: " + (Number(firstNumber) + Number(secondNumber)));
        break;
    case "-":
        alert("Result: " + (Number(firstNumber) - Number(secondNumber)));
        break;
    case "*":
        alert("Result: " + (Number(firstNumber) * Number(secondNumber)));
        break;
    case "/":
        if (secondNumber === 0) {
            alert("Division by zero is not allowed");
            break;
        }
        alert("Result: " + (Number(firstNumber) / Number(secondNumber)));
        break;
    default:
        alert("Invalid operator");
        break;
}

//2.1
for (let i = 2; i <= 50; i+=2) {
    console.log(i);
}

//2.2
let sum=0;
for (let i = 1; i <= 100; i++) {
    sum += i;
}
console.log("Sum: " + sum);

//2.3
while (true) {
    let input = prompt("Enter stop to end the loop");
    if (input === "stop") {
        break;
    }
}

//3.1
function isPrime(num) {
    if (num <= 1) return false;
    for (let i = 2; i < num; i++) {
        if (num % i === 0) return false;
    }
    return true;
}

console.log("Is 7 prime? " + isPrime(7));
console.log("Is 10 prime? " + isPrime(10));

//3.2
function reverseString(str) {
    let reversed = "";
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str[i];
    }
    return reversed;
}

console.log("Reverse of 'JavaScript': " + reverseString("JavaScript"));

//3.3
function getFactorial(n) {
    if (n < 0) return -1; // Invalid input
    if (n === 0) return 1;
    return n * getFactorial(n - 1);
}

console.log("Factorial of 5: " + getFactorial(5));
console.log("Factorial of 7: " + getFactorial(7));

//Additional task
let randomComputer = Math.floor(Math.random() * 100) + 1;
let userNumber = prompt("Guess the number (1-100):");
while (true) {
    if (userNumber == randomComputer) {
        alert("Congratulations! You guessed the number.");
        break;
    } else if (userNumber < randomComputer) {
        alert("Try again! The number is higher.");
    } else {
        alert("Try again! The number is lower.");
    }
    userNumber = prompt("Guess the number (1-100):");
}
