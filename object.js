//  const student = {
//      fullName : "anshika pathak",
//      marks: 94.4,
//      printMarks: function (){
//          console.log(this.marks);
//      },
//  };
// student.printMarks();


// let arr =["apple","mango","banana"];
// console.log(arr);


// const employee ={
//     calcTax() {
//        console.log ("tax rate is 10%");
//     },
// };
// // employee.calcTax();


// const karan ={
//     salary:50000,
// };



// karan.__proto__ = employee;  
//  // console.log(karan());
// karan.calcTax();



// class toyotaCar{
//     start(){
//         console.log("start");
//     }
//     stop(){
//         console.log("stop");
//     }
//     setBrand(brand){
//         this.brand= brand;
//     }
// }
// let fortuner = new toyotaCar();
// fortuner.setBrand("fortuner");
// console.log(fortuner);


// class toyotaCar{
//     constructor(brand){
//         console.log("creating new object");
//         this.brand = brand;
//     }
//    start(){
//     console.log("start");
// }
// stop(){
//     console.log("stop");
// }
// }
// let fortuner =new toyotaCar("fortuner");
// console.log(fortuner);

// class Person{
//     constructor(){
//         this.species = "homo spaiens";
//     }
//     eat(){
//         console.log("eat");
//     }

//     sleep(){
//         console.log("sleep");
//     }
// }
// class Engineer extends Person{
//     work(){
//         console.log("solve problems");
//     }
// }
// let anshikaobj = new Engineer();
// anshikaobj.sleep();

// let p1 = new Person();
// console.log(p1);



const user = {
    name: "Rohit",
    age: 19,
    emailId: "rohit@gmail.com",
    amount: 3400
}
// console.log(typeof user);
// console.log(user.age);

// user.adhar = 1234;
// console.log(user);
// delete user.emailId;
// console.log(user);

console.log(Object.keys(user));