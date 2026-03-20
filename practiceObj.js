// var car1 ={
//     name: 'Honda City',
//     manufacturer: 'Honda',
//     fuelCapacity: '40l',
//     isAutomatic: false,
// }

// var car2 ={
//     name: 'Sonet',
//     manufacturer: 'Kia',
//     fuelCapacity: '45l',
//     isAutomatic: true,
// }


// var obj ={
//     key1: 'value1',
//     key2: 'value2',
// }

// console.log(car1);
// console.log(car2);


// console.log(car1.isAutomatic);

// var myDetail ={
//     name: "Anshika",
//     title: "Student",
//     expertise:['frontend','jsx','html']
// }

// var myDetail = {};
// myDetail.name ="Anshika";
// myDetail.title ="Frontend Developer";
// console.log(myDetail);


function demo() {
    var x = 10;
    console.log(x); // ✅ 10
    if (x==10){
        var y=20;
        console.log("function scope",x)
    }
    console.log(y)
   
}

demo();
// console.log(x); // ❌ Error (x not defined)
