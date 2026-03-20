const box = document.getElementById("box");

box.addEventListener("click", function (event) {
  console.log("Clicked:", event.target.innerText);
});
