// Replace this value with your public Apple TestFlight invitation URL.
const TESTFLIGHT_URL = "";

const menuButton = document.querySelector(".menu-button");
const nav = document.querySelector(".nav-links");
const toast = document.querySelector(".toast");

menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

nav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

document.querySelectorAll(".beta-link").forEach((link) => {
  if (link.getAttribute("href") === "#beta") return;

  link.addEventListener("click", (event) => {
    if (TESTFLIGHT_URL) {
      link.href = TESTFLIGHT_URL;
      link.target = "_blank";
      link.rel = "noopener";
      return;
    }

    event.preventDefault();
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 3000);
  });
});

const revealTargets = document.querySelectorAll(".section-copy, .radar-stage, .privacy-phone, .vibe-phone, .carplay-frame, .beta-card");
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.animate(
        [
          { opacity: 0, transform: "translateY(28px)" },
          { opacity: 1, transform: "translateY(0)" }
        ],
        { duration: 700, easing: "cubic-bezier(.2,.7,.2,1)", fill: "both" }
      );
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12 });

revealTargets.forEach((target) => observer.observe(target));
