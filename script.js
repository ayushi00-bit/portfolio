// ===========================
// Mobile Navigation Menu
// ===========================

const menu = document.querySelector("#menu");
const navbar = document.querySelector(".navbar");

menu.onclick = () => {
    navbar.classList.toggle("active");

    if (menu.classList.contains("fa-bars")) {
        menu.classList.remove("fa-bars");
        menu.classList.add("fa-xmark");
    } else {
        menu.classList.remove("fa-xmark");
        menu.classList.add("fa-bars");
    }
};

// ===========================
// Close Menu When Clicking Link
// ===========================

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menu.classList.remove("fa-xmark");
        menu.classList.add("fa-bars");
    });
});

// ===========================
// Active Navbar Link on Scroll
// ===========================

const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    navLinks.forEach(link => {
        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }
    });

});

// ===========================
// Fade-in Animation on Scroll
// ===========================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        }

    });

}, {
    threshold: 0.2
});

document.querySelectorAll("section").forEach(section => {
    section.classList.add("hidden");
    observer.observe(section);
});

// ===========================
// Typing Effect
// ===========================

const texts = [
    "BCA Student",
    "Web Developer",
    "Frontend Developer",
    "Backend Developer",
    "AI Enthusiast"
];

let count = 0;
let index = 0;
let currentText = "";
let letter = "";

const typing = () => {

    if (count === texts.length) {
        count = 0;
    }

    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    const heading = document.querySelector(".home-content h3:last-of-type");

    if (heading) {
        heading.textContent = letter;
    }

    if (letter.length === currentText.length) {

        setTimeout(() => {

            index = 0;
            count++;
            typing();

        }, 1500);

    } else {

        setTimeout(typing, 100);

    }

};

typing();

// ===========================
// Scroll To Top Button
// ===========================

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";
topBtn.className = "top-btn";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
right:20px;
bottom:20px;
width:50px;
height:50px;
border:none;
border-radius:50%;
background:#00abf0;
color:#fff;
font-size:22px;
cursor:pointer;
display:none;
box-shadow:0 0 15px #00abf0;
z-index:999;
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

topBtn.onclick = () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

};