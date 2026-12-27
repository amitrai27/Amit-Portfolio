/* ==========================================
   AMIT RAI — PERSONAL PORTFOLIO
   Vanilla JavaScript
   ========================================== */


// DOM ELEMENTS

const pages = document.querySelectorAll(".page");

const navLinks = document.querySelectorAll(".nav-link");

const navMenu = document.getElementById("navLinks");

const menuToggle = document.getElementById("menuToggle");

const loader = document.getElementById("loader");

const typingText = document.getElementById("typingText");


// PAGE NAVIGATION SYSTEM

function navigateToPage() {

    let currentPage = window.location.hash.substring(1);

    // Default page

    if (!currentPage) {
        currentPage = "home";
    }

    const selectedPage = document.getElementById(currentPage);

    // Validate requested page

    if (!selectedPage || !selectedPage.classList.contains("page")) {

        currentPage = "home";

        window.history.replaceState(null, "", "#home");

    }


    // Hide all pages

    pages.forEach(page => {

        page.classList.remove("active");

    });


    // Show selected page

    document.getElementById(currentPage).classList.add("active");


    // Update navigation

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentPage) {

            link.classList.add("active");

        }

    });


    // Close mobile menu

    navMenu.classList.remove("open");

    menuToggle.classList.remove("open");


    // Navigate to the latest journey milestone,
// rather than showing the oldest milestone.

if (currentPage === "journeys") {

    const latestMilestone = document.querySelector(
        "#journeys .journey-node.latest"
    );

    if (latestMilestone) {

        setTimeout(() => {

            latestMilestone.scrollIntoView({

                behavior: "smooth",

                block: "center"

            });

        }, 150);

    }

} else {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

}

}


// Listen for page changes

window.addEventListener("hashchange", navigateToPage);


// Initial navigation

navigateToPage();


// MOBILE NAVIGATION

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("open");

    menuToggle.classList.toggle("open");

});


// CLOSE MENU AFTER CLICKING A LINK

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("open");

        menuToggle.classList.remove("open");

    });

});


// LOADING SCREEN

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.classList.add("hidden");

    }, 500);

});


// DYNAMIC YEAR

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


// TYPING ANIMATION

const titles = [

    "Artificial Intelligence",

    "Software Development",

    "Intelligent Systems",

    "Technology Innovation",

    "Automation"

];

let titleIndex = 0;

let characterIndex = 0;

let deleting = false;


function typeAnimation() {

    const currentTitle = titles[titleIndex];

    if (!deleting) {

        typingText.textContent =
            currentTitle.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentTitle.length) {

            deleting = true;

            setTimeout(typeAnimation, 1600);

            return;

        }

    } else {

        typingText.textContent =
            currentTitle.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {

            deleting = false;

            titleIndex = (titleIndex + 1) % titles.length;

        }

    }

    setTimeout(typeAnimation, deleting ? 45 : 85);

}


// START TYPING ANIMATION

typeAnimation();


// REVEAL ANIMATIONS

const revealElements = document.querySelectorAll(

    ".project-card, .skill-card, .info-card, .timeline-item, .education-card"

);


const revealObserver = new IntersectionObserver(

    (entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("revealed");

                observer.unobserve(entry.target);

            }

        });

    },

    {

        threshold: 0.12

    }

);


revealElements.forEach(element => {

    element.classList.add("reveal-element");

    revealObserver.observe(element);

});


// ADD REVEAL ANIMATION STYLES

const revealStyles = document.createElement("style");

revealStyles.textContent = `

    .reveal-element {

        opacity: 0;

        transform: translateY(25px);

        transition:

            opacity 0.7s ease,

            transform 0.7s ease;

    }

    .reveal-element.revealed {

        opacity: 1;

        transform: translateY(0);

    }

`;

document.head.appendChild(revealStyles);


// EXTERNAL LINK SECURITY

document.querySelectorAll('a[target="_blank"]').forEach(link => {

    link.setAttribute("rel", "noopener noreferrer");

});


// PREVENT EMPTY LINKS FROM JUMPING TO TOP

document.querySelectorAll('a[href="#"]').forEach(link => {

    link.addEventListener("click", event => {

        event.preventDefault();

    });

});

// ========================================
// CAREER QUEST — INTERACTIVE MILESTONES
// ========================================

const questPopup = document.getElementById("questPopup");

const questPopupTitle = document.getElementById("questPopupTitle");

const questPopupDescription = document.getElementById(
    "questPopupDescription"
);

const closeQuestPopup = document.getElementById("closeQuestPopup");

const questPopupDone = document.getElementById("questPopupDone");


// Open milestone popup

document.querySelectorAll(
    ".quest-node, .quest-chest"
).forEach(node => {

    node.addEventListener("click", () => {

        questPopupTitle.textContent = node.dataset.title;

        questPopupDescription.textContent =
            node.dataset.description;

        questPopup.classList.add("show");

        document.body.style.overflow = "hidden";

    });

});


// Close popup

function closeQuest() {

    questPopup.classList.remove("show");

    document.body.style.overflow = "";

}

closeQuestPopup.addEventListener("click", closeQuest);

questPopupDone.addEventListener("click", closeQuest);


// Close when clicking outside popup

questPopup.addEventListener("click", event => {

    if (event.target === questPopup) {

        closeQuest();

    }

});


// Close using Escape key

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeQuest();

    }

});