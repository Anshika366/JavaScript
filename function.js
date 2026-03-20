// function myFunction(){
//     console.log("Anshika Pathak");
//     console.log("Hello");
// }

// myFunction();

// function myFunction(msg,n){
//     console.log(msg);
// }
// myFunction("I love js , 100");

// function sum(x,y){
//     console.log(x+y);
// }
//   sum(20,40);

//   function sum(x,y){
//     s = x+y;
//     return s;
//   }

//   let val = sum(3,4);
//   console.log(val);

// function sum(a,b){
//     return a+b;
// }

// const arrowSum =(a,b)=>{
//     console.log(a+b);
// };

// arrowSum(4,5);

// const mul = (a,b,c)=>{
//     console.log(a*b*c);
// };

// mul(4,6,7);
// mul(2,4,5);

// create a function using the "function" keyword that takes a string as an argument & returns the number of viwels in the string.

// function countVowels(str) {
//   let count = 0;
//   for (const char of str) {
//     if (
//       char === "a" ||
//       char === "e" ||
//       char === "i" ||
//       char === "o" ||
//       char === "u"
//     ) {
//       count++;
//     }
//   }
//       console.log(count);
// }

// countVowels("abc");

/* wap to show the sum of the two numbers*/

// let mySum = (num1, num2) => {
//   let ans = num1 + num2;
//   return ans;
// }

// console.log(mySum(2, 10));

// function mySum(a,b){
//     let ans = a+b;
//     return(ans);
// }

// // console.log(mySum(10,4));
// let v = mySum(10,4);
// console.log(v);

// function mySum(a,b){
//     console.log(a+b);
// }

// mySum(10,4);

// wap to find the area of a triangle

// let area = (b,h) =>{
//     let ans = 0.5*(b*h);
//     return ans;
// }

// let a = area(24,23);
// console.log(a);

// wap to take two number from the user and print thier average

// let avg = (a,b) =>{
//     let ans = (a+b)/2;
//     return ans;
// }

// let average = avg(10,2)
// console.log(average);

// let area = (l,b) =>{
//     let output = l*b;
//     return output;
// }
// // console.log(area(15,20));

// let ans = area(15,20);
// console.log(ans);

// let si = (P,R,T) =>{
//     let output = (P*R*T)/100;
//     return output;
// }
// console.log(si(100,20,4));

// let largest = (a,b) =>{
//     if (a>b){
//        return a;
//     } else{
//        return b;
//     }
// }

// // let v = (largest(15,10));
// // console.log(v);

// console.log(largest(10,15));

// let age = (age) => {
//     if (age >= 18) {
//         return "eligible";
//     } else {
//         return "not eligible";
//     }
// }

// let output = age(18);
// console.log(output);

// let age = (age) =>{
//     let result = age>=18?"eligible":"not eligible";
//     return result;
// }

// console.log(age(18));

// let age =(age) => age>=18? "eligible":"not eligible";
// console.log(age(17));

//
// let userPassword = (attempts, correctPass, userPass) => {

//   if (userPass === correctPass) {
//     console.log("access granted");
//   }
//   else {
//     attempts--;

//     if (attempts > 0) {
//       console.log("retry");
//     } else {
//       console.log("account locked");
//     }
//    }
//  }

//  userPassword(3, 24, 30);

// let triangle = (a, b, c) => {
//   if (a === b && a === c) {
//     return "Equilateral";
//   } else if (a === b || b === c) {
//     return "isosceles";
//   } else {
//     return "scalene";
//   }
// };
// let output = triangle(15, 15, 3);
// console.log(output);

// let profit = (SP,CP) =>{
//   if (SP>CP){
//     p = SP-CP;
//     proPer = (p/CP)*100;
//     return "profit is = "+proPer+"%";
//    } else{
//      loss = CP-SP;
//    lossPer = (loss/CP)*100;
//    return  "loss is = " +lossPer+"%";
// }
// }
// let output =(profit(2000,1000));
// console.log(output);

// let fac = (n) => {
//   if(n === 0 || n === 1) {
//     return 1;
//   }
//   return n * fac(n-1);
// }

// console.log(fac(4));

// let greater =(A,B,C) =>{
//     if (A>B && A>C){
//         return A + " is greater";
//     } else if(B>A && B>C){
//         return B + " is greater";
//     } else{
//         return C + " is greater";
//     }

// }
// console.log(greater(14,16,20));

// let printNum = (n) =>{
//     for(let i = 1; i <= n ; i++){
//         console.log(i);
//     }
// }

// console.log(printNum(4));

// let table  = (n) =>{
//     for(let i=1;i<=10;i++){
//         let m = (n*i);
//         console.log(m);
//     }
// }

// table(4);

// let sumDigits = (n) =>{
//     let sum = 0;
//     while(n > 0){
//         let digit = n % 10;
//         sum = sum + digit;
//         n = Math.floor(n / 10);
//     }
//     return sum;
// }

// console.log(sumDigits(467));

// let rev =(n) =>{
//     let r = 0;
//     while(n>0){
//         let digit = n%10;
//         r = (r*10)+digit;
//         n = Math.floor(n/10);
//     }
//     return r;
// }
// console.log(rev(456));

// let fib = (n) => {
//     let a = 0, b = 1;
//     for (let i = 1; i <= n; i++) {
//         console.log(a);
//         let c = a + b;
//         a = b;
//         b = c;
//     }
// }

// fib(6);

// let table =(n) =>{
//     for(let i =1;i<=n;i++){
//         let j = 1;
//         while(j<=10){
//             console.log(i*j);
//             j++;
//         }
//     }
// }
// table(4);

//  let triangle = (n) => {
//    for (let i = 1; i <= n; i++) {
//      let row = "";
//     let j = 1;
//     while (j <= i) {
//       row += "*";
//       j++;
//     }
//     console.log(row);
//   }
//  };

//  triangle(6);


// let star = (n) => {
//   for (let i = 1; i <= n; i++) {
//     let row = "";
    
//     for (let j = 1; j <= n - i; j++) {
//       row += "_";
//     }
//     let k = 1;
//     while (k <= i) {
//       row += "*_";
//       k++;
//     }
//     row = row.slice(0, -1);

//     console.log(row);
//   }
// }

// star(8);





//  let star =(n) =>{
//    for(let i=1;i<=n;i++){
//      let row ="";
//      for(let j =1;j<=n-i;j++){
//       row+= "_";
//      }
//      let k= 1;
//      while(k<=i){
//       row+="*";
//       k++;
//      }
//      console.log(row);
//    }
// }
// star(8);


// let pattern = (n) => {
//   for (let i = 1; i <= n; i++) {
//     let row = "";
//     for (let j = 1; j <= n; j++) {
//       row += j;
//     }
//     console.log(row);
//   }
// }

// pattern(5);


// let num = (n) => {
//   let arr = [];           
//   for (let i = 1; i <= n; i++) {
//     if (i % 2 !== 0) {   
//       arr.push(i);       
//     }
//   }
//   console.log(arr);       
// }

// num(5);


// let num =(n) =>{
//   let arr =[];
//   let sum =0;
//   for(let i=0;i<n;i++){
//     arr.push(i);
//     sum =sum+i;
//   } console.log(sum);
// }

// num(8);


// let num =(n) =>{
//   let arr =[];
//   for (let i =0;i<n;i++){
//     arr.push(i);
    
//   }
//   console.log(arr);

// }
// num(9);







