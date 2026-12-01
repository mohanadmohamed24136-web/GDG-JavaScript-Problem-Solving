// Part 1 - Question 1
// let num = Number(prompt("Enter a number"));
// console.log(num);


// Part 1 - Question 2
// let num = Number(prompt("Enter a number"));
//
// if (num % 3 == 0 && num % 4 == 0) {
//     console.log("yes");
// } else {
//     console.log("no");
// }


// Part 1 - Question 3
// let num1 = Number(prompt("Enter first number"));
// let num2 = Number(prompt("Enter second number"));
//
// if (num1 > num2) {
//     console.log(num1);
// } else {
//     console.log(num2);
// }


// Part 1 - Question 4
// let num = Number(prompt("Enter a number"));
//
// if (num < 0) {
//     console.log("Negative");
// } else {
//     console.log("Positive");
// }


// Part 1 - Question 5
// let num1 = Number(prompt("Enter first number"));
// let num2 = Number(prompt("Enter second number"));
// let num3 = Number(prompt("Enter third number"));
//
// let max = num1;
// let min = num1;
//
// if (num2 > max) {
//     max = num2;
// }
//
// if (num3 > max) {
//     max = num3;
// }
//
// if (num2 < min) {
//     min = num2;
// }
//
// if (num3 < min) {
//     min = num3;
// }
//
// console.log(max + " is the max and " + min + " is the min");


// Part 1 - Question 6
// let num = Number(prompt("Enter a number"));
//
// if (num % 2 == 0) {
//     console.log("Even");
// } else {
//     console.log("Odd");
// }


// Part 1 - Question 7
// let letter = prompt("Enter a character");
//
// if (letter == "a" || letter == "A" ||
//     letter == "e" || letter == "E" ||
//     letter == "i" || letter == "I" ||
//     letter == "o" || letter == "O" ||
//     letter == "u" || letter == "U") {
//     console.log("Vowel");
// } else {
//     console.log("Consonant");
// }


// Part 1 - Question 8
// let num = Number(prompt("Enter a number"));
//
// for (let i = 1; i <= num; i++) {
//     console.log(i);
// }


// Part 1 - Question 9
// let num = Number(prompt("Enter a number"));
//
// for (let i = 1; i <= 12; i++) {
//     console.log(num * i);
// }


// Part 1 - Question 10
// let num = Number(prompt("Enter a number"));
//
// for (let i = 1; i <= num; i++) {
//     if (i % 2 == 0) {
//         console.log(i);
//     }
// }


// Part 1 - Question 11
// let num = Number(prompt("Enter the base"));
// let power = Number(prompt("Enter the power"));
// let result = 1;
//
// for (let i = 1; i <= power; i++) {
//     result = result * num;
// }
//
// console.log(result);


// Part 1 - Question 12
// let mark1 = Number(prompt("Enter first mark"));
// let mark2 = Number(prompt("Enter second mark"));
// let mark3 = Number(prompt("Enter third mark"));
// let mark4 = Number(prompt("Enter fourth mark"));
// let mark5 = Number(prompt("Enter fifth mark"));
//
// let total = mark1 + mark2 + mark3 + mark4 + mark5;
// let average = total / 5;
// let percentage = total / 500 * 100;
//
// console.log("Total: " + total);
// console.log("Average: " + average);
// console.log("Percentage: " + percentage + "%");


// Part 1 - Question 13
// let month = Number(prompt("Enter month number"));
//
// if (month == 1 || month == 3 || month == 5 ||
//     month == 7 || month == 8 || month == 10 || month == 12) {
//     console.log("31 days");
// } else if (month == 4 || month == 6 ||
//     month == 9 || month == 11) {
//     console.log("30 days");
// } else if (month == 2) {
//     console.log("28 days");
// } else {
//     console.log("Invalid month");
// }


// Part 1 - Question 14
// let mark1 = Number(prompt("Enter first mark"));
// let mark2 = Number(prompt("Enter second mark"));
// let mark3 = Number(prompt("Enter third mark"));
// let mark4 = Number(prompt("Enter fourth mark"));
// let mark5 = Number(prompt("Enter fifth mark"));
//
// if (mark1 >= 90) {
//     console.log("A " + mark1 + "%");
// } else if (mark1 >= 80) {
//     console.log("B " + mark1 + "%");
// } else if (mark1 >= 70) {
//     console.log("C " + mark1 + "%");
// } else if (mark1 >= 50) {
//     console.log("D " + mark1 + "%");
// } else {
//     console.log("F " + mark1 + "%");
// }
//
// if (mark2 >= 90) {
//     console.log("A " + mark2 + "%");
// } else if (mark2 >= 80) {
//     console.log("B " + mark2 + "%");
// } else if (mark2 >= 70) {
//     console.log("C " + mark2 + "%");
// } else if (mark2 >= 50) {
//     console.log("D " + mark2 + "%");
// } else {
//     console.log("F " + mark2 + "%");
// }
//
// if (mark3 >= 90) {
//     console.log("A " + mark3 + "%");
// } else if (mark3 >= 80) {
//     console.log("B " + mark3 + "%");
// } else if (mark3 >= 70) {
//     console.log("C " + mark3 + "%");
// } else if (mark3 >= 50) {
//     console.log("D " + mark3 + "%");
// } else {
//     console.log("F " + mark3 + "%");
// }
//
// if (mark4 >= 90) {
//     console.log("A " + mark4 + "%");
// } else if (mark4 >= 80) {
//     console.log("B " + mark4 + "%");
// } else if (mark4 >= 70) {
//     console.log("C " + mark4 + "%");
// } else if (mark4 >= 50) {
//     console.log("D " + mark4 + "%");
// } else {
//     console.log("F " + mark4 + "%");
// }
//
// if (mark5 >= 90) {
//     console.log("A " + mark5 + "%");
// } else if (mark5 >= 80) {
//     console.log("B " + mark5 + "%");
// } else if (mark5 >= 70) {
//     console.log("C " + mark5 + "%");
// } else if (mark5 >= 50) {
//     console.log("D " + mark5 + "%");
// } else {
//     console.log("F " + mark5 + "%");
// }


// Part 2 - Question 15
// let num = Number(prompt("Enter a number"));
//
// switch (true) {
//     case num > 0:
//         console.log("Positive");
//         break;
//     case num < 0:
//         console.log("Negative");
//         break;
//     default:
//         console.log("Zero");
// }


// Part 2 - Question 16
// let num1 = Number(prompt("Enter first number"));
// let num2 = Number(prompt("Enter second number"));
// let operator = prompt("Enter operator");
//
// switch (operator) {
//     case "+":
//         console.log(num1 + num2);
//         break;
//     case "-":
//         console.log(num1 - num2);
//         break;
//     case "*":
//         console.log(num1 * num2);
//         break;
//     case "/":
//         if (num2 != 0) {
//             console.log(num1 / num2);
//         } else {
//             console.log("Cannot divide by zero");
//         }
//         break;
//     default:
//         console.log("Invalid operator");
// }


// While and Do While - Question 18
// let num = 10;
//
// while (num >= 1) {
//     console.log(num);
//     num--;
// }


// While and Do While - Question 19
// let num = Number(prompt("Enter a number"));
// let sum = 0;
// let i = 1;
//
// while (i <= num) {
//     sum = sum + i;
//     i++;
// }
//
// console.log(sum);


// While and Do While - Question 20
// let num;
//
// do {
//     num = Number(prompt("Enter a positive number"));
// } while (num <= 0);
//
// console.log(num);


// While and Do While - Question 21
// let num;
// let sum = 0;
//
// do {
//     num = Number(prompt("Enter a number"));
//     sum = sum + num;
// } while (num != 0);
//
// console.log(sum);


// Coding Question 1
// let str = "123";
// let num = Number(str);
//
// console.log(num + 7);


// Coding Question 2
// function check(value) {
//     if (!value) {
//         return "Invalid";
//     }
//
//     return value;
// }
//
// console.log(check(0));


// Coding Question 3
// for (let i = 1; i <= 10; i++) {
//     if (i % 2 == 0) {
//         continue;
//     }
//
//     console.log(i);
// }


// Coding Question 4
// let numbers = [1, 2, 3, 4, 5];
//
// let result = numbers.filter(function(num) {
//     return num % 2 == 0;
// });
//
// console.log(result);


// Coding Question 5
// let words = ["a", "ab", "abc"];
//
// let result = words.map(function(word) {
//     return word.length;
// });
//
// console.log(result);


// Coding Question 6
// function checkNumber(num) {
//     if (num % 3 == 0 && num % 5 == 0) {
//         return "Divisible by both";
//     }
//
//     return "Not divisible by both";
// }
//
// console.log(checkNumber(15));


// Coding Question 7
// const square = (num) => num * num;
//
// console.log(square(5));


// Coding Question 8
// function sum(a, b, c, d, e) {
//     return a + b + c + d + e;
// }
//
// console.log(sum(1, 2, 3, 4, 5));


// Coding Question 9
// function findMax(numbers) {
//     let max = numbers[0];
//
//     for (let i = 1; i < numbers.length; i++) {
//         if (numbers[i] > max) {
//             max = numbers[i];
//         }
//     }
//
//     return max;
// }
//
// console.log(findMax([1, 3, 7, 2, 4]));


// Coding Question 10
// let text = "The quick brown fox";
// let words = text.split(" ");
//
// console.log(words);


// Essay Question 1
// forEach is an array method. It runs a function
// for every item in the array.
//
// for...of is a loop that gets the values one by one.
// It can work with arrays and strings.
//
// The main difference is that for...of allows break
// and continue, but forEach does not.
//
// I use forEach when I want to do something with
// every item, and for...of when I need more control.


// Essay Question 2
// Hoisting means JavaScript processes declarations
// before running the code.
//
// With var, the variable is initialized with undefined
// until the assignment line is executed.
//
// let and const are also hoisted, but we cannot access
// them before their declaration.
//
// This period is called the Temporal Dead Zone (TDZ).
//
// Example:
// console.log(x);
// var x = 10;
//
// The result is undefined.
//
// Another example:
// console.log(y);
// let y = 20;
//
// This gives a ReferenceError because y is still
// in the Temporal Dead Zone.


// Essay Question 3
// == compares values and may convert the types
// before comparing them.
//
// === compares both the value and the data type.
//
// Example:
// console.log(5 == "5");  // true
// console.log(5 === "5"); // false
//
// The first result is true because JavaScript converts
// the string "5" into a number.
// The second result is false because the types are different.


// Essay Question 4
// Type conversion means changing a value from one type
// to another manually, using Number() or String().
//
// Example:
// let num = "123";
// let result = Number(num);
// console.log(result + 7); // 130
//
// Type coercion happens when JavaScript changes the type
// automatically while doing an operation.
//
// Example:
// console.log("5" + 2); // "52"
// console.log("5" - 2); // 3
//
// In the first example, JavaScript converts 2 into a string.
// In the second example, it converts "5" into a number.