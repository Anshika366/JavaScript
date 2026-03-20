// Create an object called person with properties name, age, and city.
// → Print each property on the console.


// solution of 1

// const person = {
//      name : "Rohit",
//      age : 19,
//      city : "Pune",
// }

// console.log(person.age);
// console.log(person.name);
// console.log(person.city);

// Add a new property hobby to the person object and print the updated object.

//  const person = {
//       name : "Rohit",
//       age : 19,
//       city : "Pune",
//  }

//  console.log(person);

//  person.hobby = "listening music"

//  console.log(person);


// Delete the property city from the object and print it again.



// const person = {
//       name : "Rohit",
//       age : 19,
//      city : "Pune",
//  }

//  delete person.city

//  console.log(person);


// Create an object car with brand, model, year.
// → Update the year property to the current year.



// const car =  {
//     brand : "toyota",
//     model : 2015,
//     year : 2025,
// }

// car.year = 2026

// console.log(car);


// Create an object book and use bracket notation to print one of its property values.


// const book = {
//     author : "William Shakespeare",
//     bookName : "Romeo and Juliet",
//      year : 1597,
// }

// console.log(book["author"]);




// Create an object student with properties:
// name, rollNo, and a nested object marks with math, science, and english.
// → Print the total marks.

//   const student = {
//       name : "Rohit",
//       rollNo : 12,
//       marks :{
//         math : 50,
//           science : 50,
//           english : 49
//       } 
      
//   }
// console.log(student["marks"]);


//  console.log(student.marks);

//  console.log( Object.values(student.marks).reduce((a,b)=>a+b) )



// Create an object mobile with brand, price, and features (features should be another object containing camera, battery, and storage).
// → Access and print the camera feature.


// const mobile = {
//     brand : "vivo",
//     price: 17000,
// }

// const features ={
//     camera: "50 pxl",
//     battery : " 15 hrs",
//     storage : "128 gb ram",
// }

// const result = { ...mobile, ...features }

// console.log(result)


// Use a for...in loop to print all keys and values of the student object.


// const student = {
//   name: "Rohit",
//   rollNo: 12,
//   marks: {
//     math: 50,
//     science: 50,
//     english: 49
//   }
// };

// for (let subject in student.marks) {
//   console.log(student.marks[subject]);
// }


// Create an array of 3 objects named students. Each student should have name and age.
// → Print the name of each student using a loop.


// const students = [
//   { name: "Rohit", age: 20 },
//   { name: "Anita", age: 22 },
//   { name: "Vikram", age: 19 }
// ];

// for (let i = 0; i < students.length; i++) {
//   console.log(students[i]);
// }


