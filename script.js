// =====================
// Typing Animation
// =====================

const words = [
    "Full Stack Developer",
    "Python Programmer",
    "Web Designer",
    "Codveda Intern",
    "Future Software Engineer"
];

let i = 0;
let j = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect() {
    currentWord = words[i];

    if (!isDeleting) {
        document.getElementById("typing").textContent =
            currentWord.substring(0, j++);
    } else {
        document.getElementById("typing").textContent =
            currentWord.substring(0, j--);
    }

    if (j > currentWord.length) {
        isDeleting = true;
        setTimeout(typeEffect, 1200);
        return;
    }

    if (j < 0) {
        isDeleting = false;
        i = (i + 1) % words.length;
    }

    setTimeout(typeEffect, isDeleting ? 50 : 100);
}

typeEffect();

// =====================
// Dark / Light Mode
// =====================

const themeBtn = document.getElementById("themeBtn");

themeBtn.addEventListener("click", () => {
    document.body.classList.toggle("light");
    if (document.body.classList.contains("light")) {
        themeBtn.innerHTML = "☀️";
    } else {
        themeBtn.innerHTML = "🌙";
    }
});

// =====================
// Contact Form
// =====================

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank You! Your message has been sent successfully.");
    contactForm.reset();
});

// =====================
// Digital Clock
// =====================

function updateClock() {
    const now = new Date();
    document.getElementById("clock").innerHTML = now.toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();

// =====================
// Visitor Counter
// =====================

let visits = localStorage.getItem("portfolio_visits") || 0;
visits++;
localStorage.setItem("portfolio_visits", visits);
document.getElementById("visits").innerHTML = "👀 Total Visits: " + visits;

// =====================
// Back To Top Button
// =====================

const topBtn = document.getElementById("topBtn");

topBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// =====================
// Scroll Reveal Animation
// =====================

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }
    });
});

document.querySelectorAll("section").forEach((section) => {
    section.classList.add("hidden");
    observer.observe(section);
});

// =====================
// Navbar Active Link
// =====================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll("nav ul li a");

window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 150;
        if (pageYOffset >= sectionTop) {
            current = section.getAttribute("id");
        }
    });

    navLinks.forEach((link) => {
        link.classList.remove("active");
        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });
});

// =====================
// Welcome Message
// =====================

window.onload = () => {
    setTimeout(() => {
        console.log("Welcome to Disha Portfolio 🚀");
    }, 1000);
};