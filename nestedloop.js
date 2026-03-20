// for (let i = 1; i <= 8; i++) {
//   let line = "";
//   for (let j = 1; j <= i; j++) {
//     line += i;
//   }
//   console.log(line);
// }

// for(let i =1;i<=5;i++){
//   let line="";
//   for(let j=1;j<=i;j++){
//     line+= ("*");
//   }
//   console.log(line);
// }

// for(let i=1;i<=3;i++){
//   let line="";
//   for(let j=1;j<=10;j++){
//     line+=(i*j)+" ";
//   }
//   console.log(line);
// }

// for (let i = 1; i <= 5; i++) {
//   let line = "";
//   for (let j = 1; j <= 5; j++) {
//     line += `${i},${j} `;
//   }
//   console.log(line);
// }

// for(let i=0;i<=6;i++){
//   let line="";
//   for(let j=1;j<6-i;j++){
//     line+=("*")+" ";
// }console.log(line);
// }

// for (let i = 1; i <= 7; i++) {
//   let line = "";
//   for (let j = 1; j <= 7 - i; j++) {
//     line += " ";
//   }
//   for (let k = 1; k <= i; k++) {
//     line += "*_";
//   }

//   console.log(line);
// }

// for (let i = 0; i < 5; i++) {
//   let line = "";
//   for (let j = 0; j < 5; j++) {
//     if (i == 0 || i == 4 || j == 0 || j == 4) {
//       line += "*";
//     } else {
//       line += "_";
//     }
//   }
//   console.log(line);
// }

// let count = 0;
// let i = 2;
// while (i <= 10) {
//   let j = 2;
//   let prime = true;
//   while (j <= Math.floor(i / 2)) {
//     if (i % j == 0) {
//       prime = false;
//       break;
//     }

//     j++;
//   }
//   if (prime) {
//     console.log(i);
//     count++;
//   }
//   i++;
// }
// console.log(`count of prime number is ${count}`);
