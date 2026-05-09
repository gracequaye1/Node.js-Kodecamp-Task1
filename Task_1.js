
// QUESTION 1
// Reverse a string in JavaScript


let text = "Hello";

let reversedText = text.split("").reverse().join("");

console.log("Reversed String:", reversedText);



// QUESTION 2a
// String Data Type


// A string data type is used to store text.
// Strings are written inside quotation marks.

let name = "Grace";

// String Methods

// 1. toUpperCase()
console.log(name.toUpperCase());

// 2. toLowerCase()
console.log(name.toLowerCase());

// 3. includes()
console.log(name.includes("Gr"));


// QUESTION 2b
// Number Data Type


// A number data type is used to store numeric values.
// Numbers can be whole numbers or decimal numbers.

let age = 20;
let price = 15.50;

// Number Methods

// 1. toFixed()
console.log(price.toFixed(2));

// 2. toString()
console.log(age.toString());

// 3. Number.isInteger()
console.log(Number.isInteger(age));


// QUESTION 3
// Grading System using If Statement


let score = 75;

if (score >= 70 && score <= 100) {
    console.log("Excellent");
}
else if (score >= 60 && score <= 69) {
    console.log("Very good");
}
else if (score >= 50 && score <= 59) {
    console.log("Good");
}
else if (score >= 40 && score <= 49) {
    console.log("Poor");
}
else if (score >= 0 && score <= 39) {
    console.log("Very poor");
}
else {
    console.log("Invalid score");
}

