/* ===== NAVBAR SCROLL EFFECT ===== */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

if (window.scrollY > 50) {
navbar.style.background = "rgba(10,12,22,0.9)";
navbar.style.boxShadow = "0 8px 20px rgba(0,0,0,0.4)";
}
else {
navbar.style.background = "rgba(15,18,32,0.65)";
navbar.style.boxShadow = "none";
}

});



/* ===== SCROLL REVEAL ANIMATION ===== */

const revealElements = document.querySelectorAll(
".card, .about-text, .about-image, .inspiration img, .inspiration div"
);

const revealObserver = new IntersectionObserver(

(entries) => {

entries.forEach(entry => {

if (entry.isIntersecting) {

entry.target.classList.add("show");

}

});

},

{
threshold:0.2
}

);

revealElements.forEach(el => {
revealObserver.observe(el);
});



/* ===== ACTIVE NAV LINK ===== */

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

function updateActiveLink(){

let current = "home";

sections.forEach(section => {

const sectionTop = section.offsetTop - 150;

if(window.scrollY >= sectionTop){
current = section.getAttribute("id");
}

});

navLinks.forEach(link => {

link.classList.remove("active");

if(link.getAttribute("href") === "#" + current){
link.classList.add("active");
}

});

}

window.addEventListener("scroll", updateActiveLink);

window.addEventListener("load", () => {

window.scrollTo(0,0);

updateActiveLink();

});

});



/* ===== HERO PARALLAX EFFECT ===== */

const hero = document.querySelector(".hero");

window.addEventListener("scroll", () => {

let offset = window.scrollY;

hero.style.backgroundPositionY = offset * 0.4 + "px";

});



/* ===== CARD HOVER GLOW ===== */

const cards = document.querySelectorAll(".card");

cards.forEach(card => {

card.addEventListener("mousemove", (e) => {

const rect = card.getBoundingClientRect();

const x = e.clientX - rect.left;
const y = e.clientY - rect.top;

card.style.setProperty("--x", x + "px");
card.style.setProperty("--y", y + "px");

});

});

