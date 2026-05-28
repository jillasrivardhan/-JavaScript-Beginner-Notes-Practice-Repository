//================================
// Control Flow
//================================

//control flow is the order in which the code is executed in a program.

//control flow is used to control the flow of the program.

//conditional statements are used to execute a block of code based on a condition.
//  They include if, else if and else statements.

let age = 18;

if (age < 18) {
   console.log("You are a minor.");
} else if (age >= 18 && age < 65) {
   console.log("You are an adult.");
} else {
   console.log("You are a senior.");
}

//we can use only if statement if we want to execute a block of code based on a condition.

let num = 10;  
if (num > 0) {
   console.log("The number is positive.");
}

//we can also use else statement if we want to execute a block of code if the condition is false.

let num2 = -5;
if (num2 > 0) {
   console.log("The number is positive.");
} else {    
   console.log("The number is negative.");
}

//we can any number of esle if statements if we want to execute a block of code based on multiple conditions.

let num3 = 0;  
if (num3 > 0) {
   console.log("The number is positive.");
}
else if (num3 < 0) {
   console.log("The number is negative.");
}  
else {
   console.log("The number is zero.");
}

//switch statement is used to execute a block of code based on different cases. It is an alternative to if-else statements when we have multiple conditions to check.

let day = "Monday";
switch (day) {
   case "Monday":
      console.log("Today is Monday.");
      break;
   case "Tuesday":
      console.log("Today is Tuesday.");
      break;
   case "Wednesday":
      console.log("Today is Wednesday.");
      break;
   case "Thursday":
      console.log("Today is Thursday.");
      break;
   case "Friday":
      console.log("Today is Friday.");
      break;
   case "Saturday":
      console.log("Today is Saturday.");
      break;
   case "Sunday":
      console.log("Today is Sunday.");
      break;
   default:
      console.log("Invalid day.");
}

//here we use break statement to exit the switch statement after executing the block of code for the matched case.
// If we don't use break statement, the code will continue to execute the next cases until it finds a break statement or reaches the end of the switch statement.


//early return is a programming technique where we return from a function as soon as we know the result, instead of waiting until the end of the function. This can help to improve the readability and performance of the code.

function isEven(num) {  
   if (num % 2 === 0) {
      return true; // early return if the number is even
   }
   return false; // return false if the number is odd
}

isEven(4) //output = true
isEven(5) //output = false

//example-2


function Grade(marks) {
if (marks >= 90) return "A";
if (marks >= 80) return "B";
if (marks >= 70) return "C";
if (marks >= 60) return "D";
return "F"; // early return if the marks are less than 60
}
console.log(Grade(95)); //output = A
console.log(Grade(85)); //output = B
console.log(Grade(75)); //output = C

