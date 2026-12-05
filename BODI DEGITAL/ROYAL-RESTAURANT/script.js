// =============================
// MOBILE MENU
// =============================

const menuBtn = document.querySelector(".menu-btn");
const navbar = document.querySelector(".navbar");
const menuIcon = menuBtn.querySelector("i");

menuBtn.addEventListener("click", () => {
    navbar.classList.toggle("active");

    if (navbar.classList.contains("active")) {
        menuIcon.classList.replace("fa-bars", "fa-xmark");
    } else {
        menuIcon.classList.replace("fa-xmark", "fa-bars");
    }
});

// Close menu after clicking a link

document.querySelectorAll(".navbar a").forEach(link => {
    link.addEventListener("click", () => {
        navbar.classList.remove("active");
        menuIcon.classList.replace("fa-xmark", "fa-bars");
    });
});


// =============================
// RESERVATION FORM
// =============================

const reservationForm = document.querySelector(".reservation-form");

reservationForm.addEventListener("submit", (event) => {
    event.preventDefault();

    alert("Thank you! Your reservation request has been received.");

    reservationForm.reset();
});


// =============================
// HEADER SCROLL EFFECT
// =============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.style.padding = "15px 8%";
        header.style.background = "rgba(0, 0, 0, 0.98)";
    } else {
        header.style.padding = "22px 8%";
        header.style.background = "rgba(10, 10, 10, 0.95)";
    }
});


// =============================
// ACTIVE NAVIGATION LINK
// =============================

const sections = document.querySelectorAll("section[id]");
const navLinks = document.querySelectorAll(".navbar a");

window.addEventListener("scroll", () => {
    let currentSection = "";

    sections.forEach(section => {
        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute("id");
        }
    });

    navLinks.forEach(link => {
        link.classList.remove("active-link");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active-link");
        }
    });
});


// =============================
// IMAGE LOADING
// =============================

document.querySelectorAll("img").forEach(image => {
    image.addEventListener("error", () => {
        image.style.display = "none";
    });
});