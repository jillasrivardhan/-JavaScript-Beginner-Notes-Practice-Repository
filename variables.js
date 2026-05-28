// ===========================
//    variables(var,let,const)
// ===========================   

//================
//var variable
//================

// var variable can be accessed globally in the code.The best practice is to not use var most of the Times.var is also a ES5 version in javascript.  

//we create this variable using using var keyword.

//var can be "redeclared and reassigned"

//there is a term called scope.for var the scope is global and it will  respects only functions

var a = 12;
console.log(a)

//whenever we create these variables in the code there is a term called "temporal dead zone(tdz)".this is the zone where we cannot access these variables.
//we created var at 13th line if we console log var in 1st line we get undefined value.

//this happens because when we declare value for a it is stored in that variable and it divides it into two parts 
// part-1:var a = udefined and 
// part-2:a=12 the part 2 is used in the code.

//example

console.log(b)//output = undefined
var b = 13;
console.log(b)//output = 13

//this happens for every variable

//redeclare in var
var b = 12;
console.log(b)//output = 12

//reassign
b = 15;
console.log(b)//output = 15

//first b = 13 then we redeclared and now b = 12 and then we reassigned then b = 15

//example-2

function va(){
   var b = 20;
   console.log(b)
}
va()
console.log(b)//we cannot access that var outside the function.because it's scope is only upto function.

//it will not respect the block scope
{
   var c = 12;
}
console.log(c)

//===================
//let variable
//===================

//let is a ES6 version variable in javascript.

//it respects the block scope

//it cannot be redeclared but reassigned

let z = 12;
z = 13;

//this gives an syntax error and reference error

// let z = 14;

console.log(z)

//let can be accesed only inside the block scope

{
   let e = 22;
   console.log(e)//output = 22
}
// console.log(e)//we cannot access here

//=================
//const variable
//=================

//it cannot be redeclared or reassigned

const f = 30;
console.log(f)

//once it is declared we cannot change its value.
