//even or odd
let num = 3
if((num & 1)==0)
   console.log('even')
else
   console.log('odd')

//positive or negative

let n = 3
if(n >0)
   console.log('positive')
else
   console.log('negative')

//bigger among two numbers
let num1 = 6
let num2 = 10

if(num1 > num2)
   console.log('num1 is greater')
else
   console.log('num2 is greater')

//pass or fail(35)

let marks = 36
if(marks >= 35)
   console.log('pass')
else
   console.log('fail')

//voting eligibility

let age = 18
if(age>=18)
   console.log('eligible')
else
   console.log('not eligible')

//vowel or consonant

let character = 'a'
if(character == 'a' || character=='e'||character=='i'||character=='o'||character=='u')
   console.log('it is vowel')
else
   console.log('consonant')

//number is prime or not

function isPrime(n) {

  if (n <= 1)
    return false;

 
  for (let i = 2; i < n; i++)
    if (n % i == 0)
      return false;

  return true;
}

isPrime(11)? console.log("true"): console.log("false");