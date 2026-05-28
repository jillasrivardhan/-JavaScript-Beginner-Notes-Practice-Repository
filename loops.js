//================================
//loops
//================================

//loops are used to repeat a block of code until a specified condition is met.

//for loop is used to execute a block of code a specified number of times.

for (let i = 0; i < 5; i++) {
   console.log(i);
}

//while loop is used to execute a block of code as long as a specified condition is true.

let j = 0;
while (j < 5) {
   console.log(j);
   j++;
}

//do-while loop is used to execute a block of code at least once, and then repeat the loop as long as a specified condition is true.

let k = 0;
do {
   console.log(k);
   k++;
} while (k < 5);

//we can also use break and continue statements to control the flow of the loop.

//break statement is used to exit the loop immediately.  

for (let i = 0; i < 5; i++) {
   if (i === 3) {
      break;
   }  
   console.log(i);
}

//continue statement is used to skip the current iteration of the loop and continue with the next iteration.

for (let i = 0; i < 5; i++) {
   if (i === 3) {
      continue;
   }
   console.log(i);
}