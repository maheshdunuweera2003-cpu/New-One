/* =========================
FILE: script.js
========================= */

// LOADER

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.style.opacity = "0";
    loader.style.visibility = "hidden";
  }, 1200);
});

// MOBILE MENU

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("show");
});

// TYPING EFFECT

const typingText = document.querySelector(".typing");

const words = [
  "Apple Technician",
  "Video Editor",
  "Graphic Designer",
  "Web Developer",
  "App Developer"
];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

function typeEffect() {

  const currentWord = words[wordIndex];

  if(isDeleting){
    typingText.textContent = currentWord.substring(0, charIndex--);
  }else{
    typingText.textContent = currentWord.substring(0, charIndex++);
  }

  if(!isDeleting && charIndex === currentWord.length){
    isDeleting = true;
    setTimeout(typeEffect, 1200);
    return;
  }

  if(isDeleting && charIndex === 0){
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

// SCROLL REVEAL

const reveals = document.querySelectorAll(".reveal");

function revealOnScroll(){

  reveals.forEach(reveal => {

    const windowHeight = window.innerHeight;
    const revealTop = reveal.getBoundingClientRect().top;

    if(revealTop < windowHeight - 100){
      reveal.classList.add("active");
    }

  });

}

window.addEventListener("scroll", revealOnScroll);

// SKILL BARS

const progressBars = document.querySelectorAll(".skill-progress");

function animateSkills(){

  progressBars.forEach(bar => {

    const barTop = bar.getBoundingClientRect().top;

    if(barTop < window.innerHeight - 50){
      bar.style.width = bar.dataset.width;
    }

  });

}

window.addEventListener("scroll", animateSkills);

// ACTIVE NAV LINK

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

  let current = "";

  sections.forEach(section => {

    const sectionTop = section.offsetTop - 150;

    if(pageYOffset >= sectionTop){
      current = section.getAttribute("id");
    }

  });

  navItems.forEach(link => {

    link.classList.remove("active");

    if(link.getAttribute("href").includes(current)){
      link.classList.add("active");
    }

  });

});

// CURSOR GLOW

const cursorGlow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", (e) => {

  cursorGlow.style.left = e.clientX + "px";
  cursorGlow.style.top = e.clientY + "px";

});

// BACK TO TOP

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

  if(window.scrollY > 500){
    topBtn.style.display = "block";
  }else{
    topBtn.style.display = "none";
  }

});

topBtn.addEventListener("click", () => {

  window.scrollTo({
    top:0,
    behavior:"smooth"
  });

});