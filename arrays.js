//======================
//arrays
//======================

//array is an collection of elements in a squared brackets

//the elements in tha array shoulb be of same datatypes,like nmbers,booleans,strings etc..

//the type of array is an object because it stores the value with a key called index.

a = [1,2,3]
console.log(typeof a)

//creating and accessing an array:-

arr = [1,2,3]
console.log(arr)

// accessing an array:-

console.log(arr[0])//1
console.log(arr[1])//2
console.log(arr[2])//3

//common array methods:-

//push:pushes/inserts an element at last of an array

a.push(7)
console.log(a)

//pop:pop/delete an element from an array from last

a.pop()
console.log(a)

//shift:shift removes an element from the starting of an array

a.shift()
console.log(a)

//unshift:this add an elements at starting of an array

a.unshift(2)
console.log(a)

//splice:this methods is used to remove/insert elements any where we want in an array.

a.splice(2,0,2)//at index 2,remove 0 elements,add 2 at index 2
console.log(a)

//slice:it is a method that gives a part of an array

//print this in console...

b = [1,2,3,4,5]
b.slice(0,2)//index = to index = 1
console.log(b)

//reverse:this reverses an array
// print this in console...
let z1 = [1,2,3,4,5]
z1.reverse
console.log(z1)


//there are some special methods in array that accepts an function.

//map method

//this map method returns an new array

array = [1,2,3,4,5]

const b1 = array.map((val) =>val*2)
console.log(b1)

//filter method

//filters the array according to the condition.

let newarr = array.filter((val)=>{
   return val>2
})
console.log(newarr)

//reduce method

//this also accepts a function but it performs some function and reduces the array.

//this accepts function with accumulator ,value,current value

let arrray = [1,2,3,4,5,6,7,8,9,10]

let newarrray = arrray.reduce((val,nextval)=>{
   return val + nextval
},0)

console.log(newarrray)

//forEach method.

//this loops through an array

let arr1 = [1,2,3,4,5]

arr1.forEach(n => console.log(n))

//find:finds the first match to the conditions and returns it.
console.log(arr1.find((x) => x > 4))

//returns the index value of the element which is greater than 4
console.log(arr1.findIndex((x) => x > 4))

//checks for some elements if condition matches for even one element it returns true
console.log(arr1.some((x) => x > 4))

//checks if every element is greater than 4 if not return false .
console.log(arr1.every((x) => x > 4))

//returns boolean value
console.log(arr1.includes(4))

//sorts an array according to condition in ascending/descending order.
console.log(arr1.sort((a, b) => b - a))
//if you give an array of strings and tell sort without a function it acctually sorts that array.

let alpha = ['lucky','manasa','vasu','bindu']
console.log(alpha.sort())


//these are the methods to combine two arrays

arr1 = [1, 2, 3]
arr2 = [4, 5, 6]
console.log(arr1.concat(arr2))
console.log(arr1.join('-'))
console.log(arr1.toString())

//spread operator

console.log([11,12,...arr1,14,15,...arr2])


//array destructuring

const colors = ["red", "green", "blue"];

const [first, second] = colors;
console.log(first); 
console.log(second); 
console.log(colors[0]); 
console.log(colors[1]); 

// const [first, second, ...rest] = colors;
// console.log(first); 
// console.log(second); 
// console.log(rest);