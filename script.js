// TRUSTLINK APPLICATION INTERACTIONS

document.addEventListener(“DOMContentLoaded”, () => {

// Smooth navigation
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener("click", event => {
        const targetId = link.getAttribute("href");
        if (!targetId || targetId === "#") {
            event.preventDefault();
            return;
        }
        const target = document.querySelector(targetId);
        if (target) {
            event.preventDefault();
            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });
        }
    });
});
// Welcome message
console.log("Welcome to TrustLink!");
console.log(
    "Connecting people, services, businesses and opportunities."
);
// Navigation active state
const sections = document.querySelectorAll("section[id]");
const navigationLinks = document.querySelectorAll(".navbar nav a");
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            navigationLinks.forEach(link => {
                link.classList.remove("active");
                if (
                    link.getAttribute("href") ===
                    "#" + entry.target.id
                ) {
                    link.classList.add("active");
                }
            });
        }
    });
}, {
    threshold: 0.3
});
sections.forEach(section => observer.observe(section));

});
