//======================
//objects
//======================

//objects are used to store the real world data.
//it stores that data in a form of key-value pairs.
//they helps us store structured data

//basic structure of an objects

const obj = {
   name: 'John',
   age: 30,
   city: 'New York'
}

//accessing objects key and values
// first way to access:-
console.log(Object.keys(obj))
console.log(Object.values(obj))
console.log(Object.entries(obj))

//second way to access:-

console.log(obj.name)
console.log(obj.age)
console.log(obj.city)

//third way:-

console.log(obj['name'])
console.log(obj['city'])
console.log(obj['age'])

//dot vs bracket

//dot used for fixed key names
console.log(obj.city)

//bracket is used for dynamic and multi-word keys like full name.
console.log(obj['name'])

//nested objects and accessing them.

const data = {
   name:'jilla',
   age:16,
   clg:'IIET',
   tech:{
      year_1:'cse',
      year_2:'',
      // year_3:'mech'
   }

}

console.log(data.tech.year_1)//cse
//if data is misssing in object and we want to print but we don't need error we use optional chaining

console.log(data?.tech?.year_3)//undefined

// object destructuring

//here we assigned name to fname and added new key value pair and assigned age to vayasu

const {name:fname,middlename='lucky', age:vayasu} = obj;
console.log(fname);
console.log(vayasu);
console.log(middlename);

//looping through objects via for-in loop

let data1 = {
   name:'jilla',
   age:16,
   clg:'IIET',
   tech:{
      year_1:'cse',
      year_2:'',
      year_3:'mech'
   }

}
for(let key in data1){
   console.log(key,data1[key])
}

//copying objects

let student_data = {
   name:'harsh',
   age:12,
   study:'cse',
   tech:{
      name:'lucy',
      age:16
   }
}

let newdata = {...student_data}
let newdata1 = Object.assign({},student_data)

console.log(newdata)
console.log(newdata1)

