//================================
// Functions
//================================

//functions are reusable blocks of code that perform a specific task. They can take inputs, called parameters, and can return an output. Functions help to organize code and make it more modular and easier to read.

//===========================
//pure vs impure functions
//===========================

//pure functions:These are the functions that will not affect the outside code.

let x = 0;
function add(val){
   console.log(val)
}
add(2)//this will not affect the variable x.

//impure functions will affect the outside code

var y = 0;
function ad(val){
   y++
   console.log(val,y)
}
ad(2)//this effects the value y.

//=============================
//higher order functions(HOF)
//=============================

//Higher Order Functions (HOFs) in JavaScript are functions that:

// Take another function as an argument
// OR
// Return another function

function greet() {
    console.log("Hello");
}

function runFunction(fn) {
    fn(); // calling the function passed.here greet function becomes fn
}

runFunction(greet);//passing as an argument

//example-2

function createfunc(x){
   return function(y){
      return x * y
   }

}
let z = createfunc(4)
console.log(z(2))//output = 8

//======================
//closure functions
//======================

//these are the functions which are used inside the function with the return keyword and uses the value/variable of a parent function.


function mul(x){
   let s = 0
   return function(y){
      s++ //the value s is used here from parent function
      return x*y
   }
}
let d = mul(4)
console.log(d(9))

//===============================================
//IIFE(immediately invoked function expression)
//===============================================

//these are the functions which are immediately invoked

// syntax:
let r = (function (){
   let secret = "hidden";
   console.log(secret);
})();//these paranthesis is for calling that function

//the inside variable cannot be used outside the function because IIFE creates a unique function or a secret function variables that can't be used outside the function.

//====================================
//function declaration vs expressions
//====================================

//declaration

function abcd(){
   console.log("hi")
}
abcd()
//expression

let a = function abcd(){
   console.log("hi")
}
a();

//========================
//parameters vs arguments
//========================

//parameters

//these are used when function is created

function param(x,y,z){
   console.log(x+y+z)
}
//x y z are parameters

//arguments are used when we call a function

param(2,3,4)//these are arguments

//==============
//return values
//==============

//these are used to return a value.

function ret(x){
   return x*3
}
console.log(ret(4))

//================
//arrow functions
//================

//arrow functions are the short method for functions

let div = (a,b) => {
   return a/b
}
console.log(div(12,3))

//these arrow functions will not respect hoisting,but normal functions respect hoisting.

//=================================
//default,rest,spread parameters
//=================================

//default

function abc(x=2,y=3){
   return x*y
}
console.log(abc())//output = 6.even without passing arguments it will take default parameters.

//rest(...)
//whenever we needed more values to be printed we use rest operator.

function even(...val){
   return val
}
console.log(even(2,4,6,8,10,12))//it creates an array

function even1(a,b,c,...val){
   return (a,b,c,val)
}
console.log(even1(2,4,6,8,10,12))//a=2,b=4,c=6,val=[8,10,12]

//spread operator is used in objects and arrays to combine and some extra things

let arr = [1,2,3]
let arr2 = [4,5,6]
let spread = ([...arr,...arr2])
console.log(spread)

//==========
//hoisting.
//==========

//function does not respects the temporal dead zone(tdz)

//this code prints output by violating the tdz
console.log(even(2,4,6,8,10,12))

function even(...val){
   return val
}

//this code gives an error

f();

let f = function even(...val){
   return val
}


