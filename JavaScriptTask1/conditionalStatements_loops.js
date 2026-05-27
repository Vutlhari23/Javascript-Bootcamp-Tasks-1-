
//Exercise 1: Temperature check 

let temperature=0;

if (temperature<0){
    console.log("It's freezing!");
}else if (temperature>=0 && temperature<=15){
    console.log("It's cold!");
}else if (temperature>=16 && temperature<=25){
    console.log("It's mild!");
}else {
    console.log("It's hot!");
}

//Exercise 2: Divisibility Check 
//1
let number = 12;


if (number % 2 === 0 && number % 3 === 0) {
    console.log("Divisible by both.");
} else if (number % 2 === 0) {
    console.log("Divisible by 2.");
} else if (number % 3 === 0) {
    console.log("Divisible by 3.");
} else {
    console.log("Not divisible by 2 or 3.");
}

//2.Switch

let number = 12;

switch (true) {
    case (number % 2 === 0 && number % 3 === 0):
        console.log("Divisible by both.");
        break;

    case (number % 2 === 0):
        console.log("Divisible by 2.");
        break;

    case (number % 3 === 0):
        console.log("Divisible by 3.");
        break;

    default:
        console.log("Not divisible by 2 or 3.");
}

//Exercise 3: For loops 


console.log("Numbers from 1 to 10:");
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

console.log("Even numbers between 1 and 20:");
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    }
}


// 3. Calculate the sum of numbers from 1 to 100
let sum = 0;

for (let i = 1; i <= 100; i++) {
    sum += i;
}

console.log("Sum of all numbers from 1 to 100:", sum);



const numbers = [1, 2, 3, 4, 5];

console.log("Array elements:");
for (let i = 0; i < numbers.length; i++) {
    console.log(numbers[i]);
}


const numbers= [3, 7, 2, 5, 10, 6];

let largestNumber = numbers[0];

for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > largest) {
        largest = numbers[i];
    }
}
console.log("The Largest number in the array:", largest);

//Exercise 4: While loops

console.log("1. Numbers from 1 to 10:");

let i = 1;

do {
    console.log(i);
    i++;
} while (i <= 10);


// 2. Calculate the sum of numbers from 1 to 100
console.log("\n2. Sum of numbers from 1 to 100:");

let num = 1;
let sum = 0;

do {
    sum += num;
    num++;
} while (num <= 100);

console.log("Sum =", sum);


// 3. Ask the user to enter a number greater than 10
console.log("\n3. Enter a number greater than 10:");

let userNumber;

do {
    userNumber = Number(prompt("Enter a number greater than 10:"));

    if (userNumber <= 10) {
        console.log("Invalid! Number must be greater than 10.");
    }

} while (userNumber <= 10);

console.log("Thank you! You entered:", userNumber);


// 4. Guessing Game
console.log("\n4. Guessing Game");

let secretNumber = Math.floor(Math.random() * 10) + 1;
let guess;

do {
    guess = Number(prompt("Guess a number between 1 and 10:"));

    if (guess !== secretNumber) {
        console.log("Wrong guess! Try again.");
    }

} while (guess !== secretNumber);

console.log("Correct! The number was", secretNumber);




//Exercise 5: Do While loops 
console.log("Numbers from 1 to 10:");

for (let i = 1; i <= 10; i++) {
    console.log(i);
}


// 2. Calculate the sum of all numbers from 1 to 100
let +sum == 0;

for (let i = 1; i <= 100; i++) {
    sum += i;
}

console.log("Sum from 1 to 100:", sum);


// 3. Ask the user to enter a number greater than 10
let number;

while (number <= 10 || isNaN(number)) {
    number = Number(prompt("Enter a number greater than 10:"));
}

console.log("Valid number entered:", number);


// 4. Guessing game
let secretNumber = 7;
let guess;

while (guess !== secretNumber) {
    guess = Number(prompt("Guess a number between 1 and 10:"));

    if (guess === secretNumber) {
        console.log("Correct! You guessed the number.");
    } else {
        console.log("Wrong guess. Try again.");
    }
}