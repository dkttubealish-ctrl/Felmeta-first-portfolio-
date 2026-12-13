
// =========================
// MOBILE NAVIGATION
// =========================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", function () {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute(
        "aria-expanded",
        isOpen
    );

});

// Close menu after selecting a link

document.querySelectorAll(".nav-links a").forEach(function (link) {

    link.addEventListener("click", function () {

        navLinks.classList.remove("show");

        menuToggle.textContent = "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            "false"
        );

    });

});


// =========================
// AUTOMATIC COPYRIGHT YEAR
// =========================

const year = document.getElementById("year");

year.textContent = new Date().getFullYear();


// =========================
// PROJECT IMAGE CHECK
// =========================

document.querySelectorAll(".project-card img").forEach(function (image) {

    image.addEventListener("error", function () {

        console.error("Image not found: " + image.src);

    });

});


// =========================
// WEBSITE INITIALIZATION
// =========================

console.log("My Portfolio is running successfully!");
