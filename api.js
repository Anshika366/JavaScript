// const URL = "https://www.themealdb.com/api/json/v1/1/filter.php?a=Indian"



// const getFacts = async () =>{
//     console.log("Fetching promise");
//     let response = await fetch(URL);
//     console.log(response.status);
//     let data = await response.json( );
//     console.log(data);
// };
// getFacts()


fetch("https://www.themealdb.com/api/json/v1/1/search.php?s=vegetable")
  .then(res => res.json())
  .then(data => {
    console.log(data.meals); // multiple veg recipes milengi
  });

const vegCurry = data.meals.find(
  meal => meal.strMeal.includes("Vegetable")
);



