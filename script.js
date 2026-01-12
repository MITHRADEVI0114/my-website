const burger = document.querySelector(".burger");
const nav = document.querySelector(".nav-links");
const navLinks = document.querySelectorAll(".nav-links li");

burger.addEventListener("click", () => {
nav.classList.toggle("nav-active");
burger.classList.toggle("toggle");
});

navLinks.forEach(link => {
link.addEventListener("click", () => {
nav.classList.remove("nav-active");
burger.classList.remove("toggle");
});
});

/* MENU FILTER */
const buttons = document.querySelectorAll(".menu-category-button");
const items = document.querySelectorAll(".menu-item");

buttons.forEach(btn => {
btn.addEventListener("click", () => {
buttons.forEach(b => b.classList.remove("active"));
btn.classList.add("active");

const cat = btn.dataset.category;
items.forEach(item => {
item.style.display =
cat === "all" || item.dataset.category === cat
? "block"
: "none";
});
});
});
