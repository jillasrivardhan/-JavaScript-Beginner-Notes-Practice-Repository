//=====================
// Data Types in JavaScript
//=====================


//there are 2 types of data types in javascript

//1. Primitive data types
// 1. String
// 2. Number
// 3. Boolean
// 4. Null
// 5. Undefined
// 6. Symbol
//bigint

//string
let name = "John";
console.log(name)

//number
let age = 30;
console.log(age)

//boolean
let isStudent = true;
console.log(isStudent)

//null
let city = null;
console.log(city)

//undefined
let country;
console.log(country)

//symbol ==> it is a unique and immutable data type that is often used as an identifier for object properties. Each time you create a symbol, it is guaranteed to be unique, even if it has the same description as another symbol.

let sym1 = Symbol("id");
let sym2 = Symbol("id");
console.log(sym1 === sym2)//output = false because symbol is unique

//bigint ==> it is a new data type in JavaScript that can represent integers with arbitrary precision. It is used to handle numbers that are larger than the maximum safe integer value (2^53 - 1) that can be represented by the Number data type.

// the biggest value that can be represented by the Number data type is 9007199254740991 (2^53 - 1). If you try to use a number larger than this, it may lead to precision issues. With BigInt, you can represent integers larger than this limit without losing precision.

let bigIntNum = 1234567890123456789012345678901234567890n;
console.log(bigIntNum)

//2. Non-primitive data types
//array, object, function

let arr = [1, 2, 3, 4, 5];
console.log(arr)

let obj = {
   name: "John",
   age: 30,
   isStudent: true
}
console.log(obj)

function greet() {
   console.log("Hello, World!");
}
greet()
//============================
//typeof operator ==> it is used to determine the type of a variable or an expression. It returns a string indicating the type of the operand.
//=============================

console.log(typeof name) //output = string
console.log(typeof age) //output = number
console.log(typeof isStudent) //output = boolean
console.log(typeof city) //output = object (this is a known quirk in JavaScript, where null is considered an object)
console.log(typeof country) //output = undefined
console.log(typeof sym1) //output = symbol
console.log(typeof bigIntNum) //output = bigint

//there are some tpeof quircks in JavaScript. 

//output = object (this is a known quirk in JavaScript, where null is considered an object)

console.log(typeof null)

//output = number (NaN stands for "Not-a-Number", but it is actually of type number in JavaScript).it is a failed mathematical operation that results NaN

console.log(typeof NaN) 

//=======================
//type coercion ==> it is the process of converting a value from one type to another. JavaScript performs type coercion automatically when you use operators or functions that expect a certain type of value. For example, if you try to add a string and a number, JavaScript will convert the number to a string and concatenate them.
//=======================

let num1 = 10;
let num2 = "20";
let result = num1 + num2;
//output = "1020" because num2 is a string and num1 is a number so JavaScript converts num1 to a string and concatenates them.

console.log(result) 
//here output is "1020 because num2 is a string and num1 is a number so JavaScript converts num1 to a string and concatenates them.

//if we want to convert num2 to a number we can use the Number() function

let num2AsNumber = Number(num2);
let result2 = num1 + num2AsNumber;
console.log(result2) //output = 30

let num3 = "10";
let num4 = "20";
let result3 = num3 - num4;
console.log(result3) //output = -10 because both num3 and num4 are strings so JavaScript converts them to numbers and subtracts them.

//===================
//concatenation
//====================

let str1 = "Hello";
let str2 = "World";
let result4 = str1 + " " + str2;
console.log(result4) //output = "Hello World" because we are concatenating two strings with a space in between.

//double equals (==) vs triple equals (===)

//double equals (==) is used for loose equality comparison. It performs type coercion if the types of the operands are different. 
// For example, if you compare a string and a number using double equals, JavaScript will convert the string to a number before making the comparison.  

//output = true because JavaScript converts the string "5" to a number before making the comparison.

console.log(5 == "5") 

//triple equals (===) is used for strict equality comparison. It does not perform type coercion and returns false if the types of the operands are different.
//  For example, if you compare a string and a number using triple equals, it will return false because they are of different types.

//output = false because they are of different types.

console.log(5 === "5") 

//=====================
//Truthy and Falsy values
//=====================

//In JavaScript, a value is considered "truthy" if it evaluates to true in a boolean context, and "falsy" if it evaluates to false.

//falsy values in JavaScript are: false, 0, -0, 0n (BigInt zero), "", null, undefined,{},[] and NaN. All other values are considered truthy.

let falsyValue1 = false;
let falsyValue2 = 0;
let falsyValue3 = -0;
let falsyValue4 = 0n;
let falsyValue5 = "";
let falsyValue6 = null;
let falsyValue7 = undefined;
let falsyValue8 = NaN;

console.log(Boolean(falsyValue1)) //output = false
console.log(Boolean(falsyValue2)) //output = false
console.log(Boolean(falsyValue3)) //output = false 
console.log(Boolean(falsyValue4)) //output = false
console.log(Boolean(falsyValue5)) //output = false
console.log(Boolean(falsyValue6)) //output = false
console.log(Boolean(falsyValue7)) //output = false
console.log(Boolean(falsyValue8)) //output = false


//truthy values in JavaScript are: true, any non-zero number, any non-empty string, any object (including arrays), and any function. All other values are considered falsy.

let truthyValue1 = true;
let truthyValue2 = 5;
let truthyValue3 = "Hello";
let truthyValue4 = { name: "John" };
let truthyValue5 = [1, 2, 3];
let truthyValue6 = function() { return "Hello"; };

console.log(Boolean(truthyValue1)) //output = true
console.log(Boolean(truthyValue2)) //output = true
console.log(Boolean(truthyValue3)) //output = true
console.log(Boolean(truthyValue4)) //output = true
console.log(Boolean(truthyValue5)) //output = true
console.log(Boolean(truthyValue6)) //output = true

//we can know whether which is truthy and falsy by using Boolean() function. It converts a value to a boolean (true or false) based on its truthiness or falsiness or an double negation operator (!!).

let value = "Hello";
console.log(Boolean(value)) //output = true
console.log(!!value) //output = true 