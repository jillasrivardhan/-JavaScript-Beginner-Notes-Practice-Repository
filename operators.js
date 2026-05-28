//=================
//  Operators
//=================

//operators are used to perform operations on variables and values. In JavaScript, there are different types of operators, such as arithmetic operators, assignment operators, comparison operators, logical operators, unary operators, ternary operators..

//arithmetic operators are used to perform arithmetic operations on numbers. They include addition (+), subtraction (-), multiplication (*), division (/), modulus (%), increment (++) and decrement (--).

let x = 10;
let y = 5;
console.log(x + y) //output = 15
console.log(x - y) //output = 5
console.log(x * y) //output = 50
console.log(x / y) //output = 2
console.log(x % y) //output = 0
console.log(x**2) //output = 100 power operator

//assignment operators are used to assign values to variables. They include the simple assignment operator (=) and compound assignment operators (+=, -=, *=, /=, %=).

let a = 10;
a += 5;
console.log(a) //output = 15
a -= 3;
console.log(a) //output = 12
a *= 2;
console.log(a) //output = 24
a /= 4;
console.log(a) //output = 6
a %= 5;
console.log(a) //output = 1

//comparison operators are used to compare two values and return a boolean value (true or false). They include equal to (==), not equal to (!=), strict equal to (===), strict not equal to (!==), greater than (>), less than (<), greater than or equal to (>=) and less than or equal to (<=).

let m = 10;
let n = 5;
console.log(m == n) //output = false
console.log(m != n) //output = true
console.log(m === n) //output = false
console.log(m !== n) //output = true
console.log(m > n) //output = true
console.log(m < n) //output = false
console.log(m >= n) //output = true
console.log(m <= n) //output = false

//logical operators are used to combine multiple boolean expressions and return a boolean value. They include logical AND (&&), logical OR (||) and logical NOT (!).

let p = true;
let q = false;

//logical AND (&&) returns true if both operands are true, otherwise it returns false.

//logical OR (||) returns true if at least one of the operands is true, otherwise it returns false.

console.log(p && q) //output = false
console.log(p || q) //output = true
console.log(!p) //output = false
console.log(!q) //output = true

//unary operators are used to perform operations on a single operand. They include unary plus (+), unary minus (-), increment (++) and decrement (--).

let r = 10;
console.log(+r) //output = 10.it can also convert string to a number.
console.log(-r) //output = -10
r++;//postfix increment operator returns the value before incrementing
console.log(r) //output = 11
r--;
console.log(r) //output = 10
++r;//prefix increment operator returns the value after incrementing.
console.log(r) //output = 11
--r;
console.log(r) //output = 10

//ternary operator is a shorthand for an if-else statement.

//  It takes three operands: a condition, an expression to execute if the condition is true, and an expression to execute if the condition is false. 

// The syntax is: condition ? expressionIfTrue : expressionIfFalse.

let age = 18;
let canVote = age >= 18 ? "Yes" : "No";
console.log(canVote) //output = Yes 