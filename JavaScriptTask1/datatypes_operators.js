//Exercise 1: Numbers

let number = 42;
let floatingNumber = 3.14;

let addition = number + 4;
let subtraction = number - 10;
let multiplication = number * 3;
let division = number / 6;
let modulus = number % 5;
let exponentiation = number ** 2;

console.log("Number:", number);
console.log("Floating Number:", floatingNumber);
console.log("Addition:", addition);
console.log("Subtraction:", subtraction);
console.log("Multiplication:", multiplication);
console.log("Division:", division);
console.log("Modulus:", modulus);
console.log("Exponentiation:", exponentiation);

//Exercise 2: Boolean and Operators 
//1

let num1 = 15;
let num2 = 10;

let greaterThan = num1 > num2;
let lessThan = num1 < num2;
let equalTo = num1 == num2;
let notEqualTo = num1 !== num2;

console.log("num1 > num2:", greaterThan);
console.log("num1 < num2:", lessThan);
console.log("num1 === num2:", equalTo);
console.log("num1 !== num2:", notEqualTo);


// 2.
let x = 8;
let y = 12;

console.log("x > y:", x > y);
console.log("x <= y:", x <= y);
console.log("x == y:", x == y);
console.log("x != y:", x != y);


// 3. 
let a = true;
let b = false;

console.log("a AND b:", a && b);
console.log("a OR b:", a || b);
console.log("NOT a:", !a);


// 4. 
let p = 10;

p += 5;
console.log("After += :", p);

p -= 3;

console.log("After -= :", p);

p *= 2;
console.log("After *= :", p);

p /= 4;
console.log("After /= :", p);

p %= 3;
console.log("After %= :", p);