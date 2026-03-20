//  let marks=[34,22,22.5,90]
//  console.log(marks,marks.length,typeof marks);

// let marks=[10,20,30];
// console.log(marks[1]=33);

// let birds=["peacock","parrot","sparrow","owl"];
// for(let idx=0;idx<birds.length;idx++){
//     console.log(birds[idx]);
// }

// let marks=[85,97,44,37,76,60]
// let sum=0;
// for(let val of marks){
//     sum+=val;
// }
// let avg=sum/marks.length;
// console.log(`The average marks of the class is ${avg}`);

//  let marks=[85,97,44,37,76,60];
//  let sum=0;

// for (let i = 0; i<marks.length; i++){
//    sum+=marks[i];
// }
// let avg=sum/marks.length;
// console.log(avg);

// let veggies=["Potatoes","Tomatoes","garlic"];
// veggies.push("chilli");
// console.log(veggies);
// let deletedveggies=veggies.pop();
// console.log(veggies);
// console.log(deletedveggies);

// let veggies=["Potatoes","Tomatoes","garlic"];
// console.log(veggies.toString());
// console.log(typeof veggies);

// let students = ["Anshika", "Aarohi", "Arya", "Vivek"];
// let marks = [100, 100, 80, 80];
// let grade = ["A", "A", "B", "A"];
// let studentsMarks = students.concat(marks, grade);
// console.log(studentsMarks);

// let array = [1, 2, 3, 4, 5];
// let evenCount = 0;
// let oddCount = 0;

// for (let i = 0; i < array.length; i++) {
//     if (array[i] % 2 == 0) {
//         evenCount++;
//     } else {
//         oddCount++;
//     }
// }console.log( evenCount);
// console.log( oddCount);


// let students = ["Anshika", "Aarohi", "Arya", "Vivek"];
// let marks = [100, 100, 80, 80];
// let grade = ["A", "A", "B", "A"];

// let s0 = [].concat(students[0], marks[0], grade[0]);
// let s1 = [].concat(students[1], marks[1], grade[1]);
// let s2 = [].concat(students[2], marks[2], grade[2]);
// let s3 = [].concat(students[3], marks[3], grade[3]);

// let studentsMarks = [].concat(s0, s1, s2, s3);

// console.log(studentsMarks);


// let marvelHeroes = ["thor","spiderman","ironman"];
// let marks = [1,2,3];
// let ratings = ['a','b','a'];
// let heroes = marvelHeroes.concat(marks,ratings);
// console.log(heroes);


// let students = ["Anshika", "Aarohi", "Arya"];
// let marks = [10, 10, 8];
// let grade = ["A", "A", "B"];
// let studentsMarks = students.concat(marks, grade);
//  console.log(studentsMarks);

// let students = ["Anshika", "Aarohi", "Arya"];
// students.unshift("Aditya");
// console.log(students);


// let students = ["Anshika", "Aarohi", "Arya"];
// students.shift();
// console.log(students);

// let students = ["Anshika", "Aarohi", "Arya"];
// console.log(students.slice(1,3));


// let num =[1,2,3,4,5,6,7]
// num.splice(3,2,10,9);
// console.log(num);


let companies = ["Bloomberg","Microsoft","Uber","Google","IBM","Netflix"];
companies.splice(2,1,"Ola");
console.log(companies);


