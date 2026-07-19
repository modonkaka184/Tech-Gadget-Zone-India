window.addEventListener("scroll", () => {

const header = document.querySelector(".header");

header.classList.toggle("sticky", window.scrollY > 50);

});const orderForm = document.getElementById("orderForm");

orderForm.addEventListener("submit", function(e){

e.preventDefault();

alert("✅ Order Submitted Successfully!\nOur Team Will Contact You Soon.");

orderForm.reset();

});document.querySelector("form").addEventListener("submit",function(e){

e.preventDefault();

window.location="dashboard.html";

});const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", () => {

const value = searchInput.value.toLowerCase();

document.querySelectorAll(".product-card").forEach(card => {

const title = card.querySelector("h3").innerText.toLowerCase();

card.style.display = title.includes(value) ? "block" : "none";

});

});const themeToggle = document.getElementById("themeToggle");

themeToggle.onclick=()=>{

document.body.classList.toggle("light");

}function showToast(msg){

const toast=document.createElement("div");

toast.className="toast";

toast.innerHTML=msg;

document.body.appendChild(toast);

setTimeout(()=>{

toast.remove();

},3000);

}let cart=0;

function addToCart(){

cart++;

document.getElementById("cartCount").innerHTML=cart;

showToast("Product Added");

}window.onload=()=>{

document.getElementById("loader").style.display="none";

}