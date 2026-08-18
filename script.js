const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

  if (navLinks.style.display === "flex") {
    navLinks.style.display = "none";
  } else {
    navLinks.style.display = "flex";
    navLinks.style.flexDirection = "column";
    navLinks.style.position = "absolute";
    navLinks.style.top = "80px";
    navLinks.style.right = "20px";
    navLinks.style.background = "rgba(0,0,0,0.9)";
    navLinks.style.padding = "20px";
    navLinks.style.borderRadius = "10px";
  }

});

// NAVBAR SCROLL EFFECT

window.addEventListener("scroll", () => {

  const navbar = document.querySelector(".navbar");

  if (window.scrollY > 50) {
    navbar.style.background = "#0e2b25";
  } else {
    navbar.style.background = "rgba(0,0,0,0.4)";
  }

});

// REVEAL ANIMATION

const revealElements = document.querySelectorAll(
  ".card, .food-card, .tip, .stat-card"
);

function reveal() {

  revealElements.forEach((element) => {

    const position = element.getBoundingClientRect().top;
    const screenPosition = window.innerHeight - 100;

    if (position < screenPosition) {
      element.style.opacity = "1";
      element.style.transform = "translateY(0)";
    }

  });

}

revealElements.forEach((element) => {
  element.style.opacity = "0";
  element.style.transform = "translateY(40px)";
  element.style.transition = "all 0.7s ease";
});

window.addEventListener("scroll", reveal);

reveal();

// CONTACT BUTTON

const contactBtn = document.querySelector(".contact-btn");

contactBtn.addEventListener("click", () => {

  alert(
    "Thank you for visiting Ooty Tourism Blog! 🌿"
  );

});