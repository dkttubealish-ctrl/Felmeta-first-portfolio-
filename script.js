
/* =========================================
   FELMETA PROFESSIONAL PORTFOLIO
   JavaScript Functionality
========================================= */

// 1. SELECT HTML ELEMENTS

const menuToggle = document.getElementById("menuToggle");
const navbar = document.getElementById("navbar");

const navLinks = document.querySelectorAll(
    ".navbar a"
);

const sections = document.querySelectorAll(
    "section[id]"
);


// 2. MOBILE MENU FUNCTION

function openMenu() {

    navbar.classList.add("active");

    menuToggle.setAttribute(
        "aria-expanded",
        "true"
    );

    menuToggle.setAttribute(
        "aria-label",
        "Close navigation menu"
    );

    menuToggle.textContent = "✕";

}

function closeMenu() {

    navbar.classList.remove("active");

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.setAttribute(
        "aria-label",
        "Open navigation menu"
    );

    menuToggle.textContent = "☰";

}


// 3. MENU BUTTON INTERACTION

if (menuToggle && navbar) {

    menuToggle.setAttribute(
        "aria-expanded",
        "false"
    );

    menuToggle.addEventListener(
        "click",
        function() {

            const isOpen =
                navbar.classList.contains("active");

            if (isOpen) {

                closeMenu();

            } else {

                openMenu();

            }

        }
    );

}


// 4. CLOSE MENU AFTER CLICKING A LINK

navLinks.forEach(function(link) {

    link.addEventListener(
        "click",
        function() {

            closeMenu();

        }
    );

});


// 5. CLOSE MENU WHEN CLICKING OUTSIDE

document.addEventListener(
    "click",
    function(event) {

        if (!menuToggle || !navbar) return;

        const clickedInside =
            navbar.contains(event.target) ||
            menuToggle.contains(event.target);

        if (!clickedInside) {

            closeMenu();

        }

    }
);


// 6. CLOSE MENU WITH ESCAPE KEY

document.addEventListener(
    "keydown",
    function(event) {

        if (event.key === "Escape") {

            closeMenu();

        }

    }
);


// 7. ACTIVE NAVIGATION HIGHLIGHT

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(function(section) {

        const sectionTop =
            section.offsetTop - 150;

        const sectionBottom =
            sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {

            currentSection = section.getAttribute("id");

        }

    });

    navLinks.forEach(function(link) {

        const linkTarget =
            link.getAttribute("href");

        if (linkTarget === "#" + currentSection) {

            link.classList.add("active-link");

        } else {

            link.classList.remove("active-link");

        }

    });

}

window.addEventListener(
    "scroll",
    updateActiveNavigation
);


// 8. UPDATE COPYRIGHT YEAR

const copyright = document.querySelector(
    ".copyright"
);

if (copyright) {

    copyright.textContent =
        "© " + new Date().getFullYear() +
        " Felmeta. All Rights Reserved.";

}


// 9. INITIALIZE WEBSITE

document.addEventListener(
    "DOMContentLoaded",
    function() {

        updateActiveNavigation();

        closeMenu();

        console.log(
            "Felmeta Portfolio Loaded Successfully!"
        );

    }
);

