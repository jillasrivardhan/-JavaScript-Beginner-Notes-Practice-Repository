//print 1- 10
let i = 1
while(i <= 10){
  
   console.log(i)
   i++;
}

//print 1- 10 in reverse

let j = 10
while(j >= 1){
  
   console.log(j)
   j--;
}

//even numbers
let e = 2
while(e <= 20){
   console.log(e)
   e += 2
}

//for of
//for each
//for in


//for each
arr = [1,2,3,4,5]

arr.forEach(function(x){
   console.log(x)
})
  
//for in

obj = {
   name:'vardhan',
   age:18,
}

for(const x in obj){
   console.log(x,obj.name)
}

//for of

let name1 = 'vardhan'

for(let x of name1){
   console.log(x)
}

//sum of 10 numbers
let d = 1
let sum = 0
while(d <= 10){
   sum += d
   d++
}
console.log(sum)


