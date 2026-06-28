// ======================================
// SMOOTH SCROLLING
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

    anchor.addEventListener("click", function (e) {

        e.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));

        if (target) {

            target.scrollIntoView({
                behavior: "smooth"
            });

        }

    });

});



// ======================================
// STICKY NAVBAR
// ======================================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.classList.add("sticky");

    }

    else{

        header.classList.remove("sticky");

    }

});



// ======================================
// ACTIVE NAVIGATION LINK
// ======================================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(link.getAttribute("href") == "#" + current){

            link.classList.add("active");

        }

    });

});



// ======================================
// TYPING EFFECT
// ======================================

const words = [

    "Frontend Developer",

    "React.js Learner",

    "Java Programmer",

    "Web Developer",

    "Problem Solver"

];

let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing-text");

function typeEffect(){

    const currentWord = words[wordIndex];

    if(!isDeleting){

        typingElement.textContent =
        currentWord.substring(0,charIndex++);

    }

    else{

        typingElement.textContent =
        currentWord.substring(0,charIndex--);

    }

    let speed = isDeleting ? 60 : 120;

    if(!isDeleting && charIndex === currentWord.length+1){

        speed = 1500;

        isDeleting = true;

    }

    else if(isDeleting && charIndex === 0){

        isDeleting = false;

        wordIndex = (wordIndex + 1) % words.length;

    }

    setTimeout(typeEffect,speed);

}

typeEffect();



// ======================================
// FADE-IN ON SCROLL
// ======================================

const observer = new IntersectionObserver((entries)=>{

    entries.forEach(entry=>{

        if(entry.isIntersecting){

            entry.target.classList.add("show");

        }

    });

});

document.querySelectorAll("section").forEach(section=>{

    section.classList.add("hidden");

    observer.observe(section);

});



// ======================================
// BACK TO TOP BUTTON
// ======================================

const topButton = document.querySelector(".back-to-top");

window.addEventListener("scroll",()=>{

    if(window.scrollY>400){

        topButton.classList.add("show-top");

    }

    else{

        topButton.classList.remove("show-top");

    }

});

if(topButton){

    topButton.addEventListener("click",()=>{

        window.scrollTo({

            top:0,

            behavior:"smooth"

        });

    });

}