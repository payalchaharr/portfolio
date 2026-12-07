// MOBILE NAVIGATION MENU

function toggleMenu() {
    document.getElementById("navLinks").classList.toggle("active");
}

// CLOSE MENU AFTER CLICKING A NAVIGATION LINK

document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        document.getElementById("navLinks").classList.remove("active");
    });
});

// SCROLL REVEAL ANIMATIONS

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
        }
    });
}, {
    threshold: 0.12
});

// APPLY ANIMATIONS TO WEBSITE ELEMENTS

document.querySelectorAll(
    ".glass-card, .skill-card, .project, .interest, .timeline-item, .process-item"
).forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(25px)";
    el.style.transition = "all 0.7s ease";

    observer.observe(el);
});
