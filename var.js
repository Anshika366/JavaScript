// Ques :- 1

// var city = 'hello city';
// console.log(city);


//var myName = 'Anshika';
//var myCity = 'Pune';
//console.log(`Hello ${myName},Welcome to ${myCity}`);


//var a = 67;
//console.log(a);

//let num1 = 10;
//let num2 = 20;
//let sum = (num1+num2);
//console.log(sum);


//let cityName = "Pune";
//let myName = "Anshika";
// console.log{`Hello $myName ,`Welcome in` $cityName};
//console.log('Hello' + " " + myName + " " + 'Welcome in' + " " + cityName);


//let A = 10
//let B = 20
// sum = (A+B);
//console.log(sum);
//diff = (A-B);
//console.log(diff);
//product = (A*B);
//console.log(product);


//let r = 5
//let p = 1000
//let t = 5
//si = (p*r*t);
//console.log(si);



/*let l = 19
let b = 33
area = (l*b);
console.log(area);*/










/* question no 1 */

/* check that no is even or odd*/

/*solution1*/

/*let a = 500;
if(a%2==0) {
    console.log("Number is even");
} else {
    console.log("Number is odd");
}*/






/* question2 */

/*check that person is eligible for voting or not*/

/* solution 2 */

/*age = 16;
if(age>=18){
    console.log("you can vote");
} else{
    console.log("you cannot vote");
}*/






/* question 3 */

/*WAP to find the largest number between two  inputs*/

/* solutiion 3 */

/*a = 34;
b = 63;
if(a>b){
    console.log("greater number is", "=", a);
}else{
    console.log("greater number is","=", b);
}*/






/*  question 4 */
/*Problem:
A company gives a bonus to employees based on the following conditions:

If experience > 5 years AND salary < 50,000 → bonus = 10% of salary

If experience > 10 years OR performance rating ≥ 8 → bonus = 20% of salary

Otherwise → no bonus*/


/* solution 4 */

/*let experience= 2 ;
let salary = 45000;
let performance = 10;
if (experience>5  && salary<50000){
    console.log(bonus=10%salary);
} else if (experience > 10 || performance>=8){
    console.log(bonus = 20%salary);
} else ("no bonus");*/







/*  question 5 */

/*Input password details:
length of password = L
number of digits = D
number of special characters = S
Rules:
Strong if (L >= 8 AND D >= 2 AND S >= 1)
Medium if (L >= 6 AND (D >= 1 OR S >= 1))
Weak otherwise
Output: password strength category.*/

/* solution 5 */

/*let L = 8;
let D = 9;
let S = 2;

if (L >= 8 && D >= 2 && S >= 1) {
  console.log("strong");
} 
else if (L >= 6 && (D >= 1 || S >= 1)) {
  console.log("medium");
} 
else {
  console.log("weak otherwise");
}*/







/* question 6 */

/*Problem:
A customer gets a discount as per these rules:
If bill amount > 5000 AND membership == "Gold" → 20% discount
Else if bill > 3000 AND (membership == "Silver" OR coupon == "YES") → 10% discount
Else if bill < 1000 OR coupon == "NO" → No discount
Otherwise → 5% discount
Task:
Take bill, membership type, and coupon status as input and calculate the final payable amount.*/

/* solution 6 */

// let billAmount = 6000;
// let membership = "Gold";
// let coupon = "No";
// if (billAmount > 5000 && membership == "Gold"){
//     console.log ("discount","=","20%");
// }
// else if(bill > 3000 && membership == "Silver" || coupon == "YES"){
//     console.log("discount","=","10%");
// }
// else if(bill < 1000 || coupon == "NO"){
//     console.log("discount","=", "No discount");
// }else{
//        console.log("discount","=","5%");
// }








/* question 7 */

// Problem:
// Input a number n.
// If n is divisible by both 3 and 5, print “FizzBuzz”.
// If n is divisible by 3 only, print “Fizz”.
// If n is divisible by 5 only, print “Buzz”.
// If n is not divisible by either, print “None

/* solution 7 */

// let n = 34;
// if (n % 3 == 0 && n % 5 == 0) {
//     console.log("fizzBuzz");
// } else if (n % 3 == 0) {
//     console.log("fizz");
// } else if (n % 5 == 0) {
//     console.log("buzz");
// }else{
//     console.log("none");
// }








/* question 8 */

// Problem Recap:
// Given 3 numbers a, b, and c:
// Find the middle number (neither smallest nor largest).
// If all three are equal → print "All Equal".
// If middle is even → "Even Middle".
// If middle is odd → "Odd Middle".

/* solution 8 */

// let a = 12;
// let b = 13;
// let c = 14;
// if (a==b && a==c){
//     console.log("All equal");
// } else if (a>=b && a<=cd || a<=b && a>=c){
//     if (a%2==o){
//         console.log("even middle","=",a);
//     } else{
//         console.log("Odd middle","=",a)
//     }
// } else if (b>=a && b<=c || b<=a && b>=c){
//     if (b%2==0){
//         console.log("even middle","=",b)
//     }  else{
//         console.log("odd middle","=",b)
//     }
// }







/* question 9 */

// Inputs: salary, years
// If years > 10 && salary > 50000 → bonus = 12%
// If years > 10 && salary ≤ 50000 → bonus = 10%
// If 5 ≤ years ≤ 10 → bonus = 7%
// If years < 5 → bonus = 3%
// Then if bonus > 6000 → tax = 10% deduction
// Output final bonus and total salary

/* solution 9 */
 

// let salary = 50000;
// let year = 6;
// if(year > 10 && salary > 50000 ){
//     bonus= salary*12/100
// } else if ( year > 10 && salary <= 50000){
//     bonus = salary*10/100
// } else if (5<= year<=10){
//     bonus = salary*7/100
// } else if (year < 5 ){
//     bonus = salary*3/100
// } if (bonus > 6000){
//     bonus = bonus-(bonus*10/100)
// }  console.log(`Bonus ${bonus} Total salary ${salary+bonus}`);







/* question 10 */

// A company wants to calculate the bonus for its employees based on multiple conditions:
// If the employee's years of experience are more than 10 years, they are eligible for a senior bonus of 20% of salary.
// If the employee's years of experience are between 5 and 10 years (inclusive), check the performance rating:
// If the performance rating is “Excellent”, they get 15% of salary.
// If the performance rating is “Good”, they get 10% of salary.
// Otherwise, no bonus.
// If the employee has less than 5 years of experience, check the department:
// If they are in Sales, they get a 5% of salary bonus.
// If they are in Engineering and have completed more than 3 projects, they get 7% of salary.
// Otherwise, no bonus.


/* solution 10 */

// let salary = 50000;
// let experience = 7;
// let department = "sales";
// let projects = 5;
// let rating = "excellent";
// let bonus = 0;
// if (experience>10){
//     bonus = salary*10/100;
// } else if (experience > 5 && experience < 10) {
//     if (rating == "excellent") {
//         bonus = salary * 15 / 100;
//     } else if (rating == "good") 
//         {
//         bonus = salary * 10 / 100;
//     } else if (department == "engineering") { 
//         bonus = salary * 5 / 100;
//     } else {
//         bonus = 0;
//     }
// }  else if (experience<5)
//     {
//     if(department=="sales")
//         {
//         bonus = salary*5/100;
//     } else if (department=="engineering" && projects<3)

//         {
//             bonus = salary*7/100;
//     } else{bonus=0};
// } console.log(`Bonus: ${bonus}`);
    
