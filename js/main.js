// Mobile navigation toggle (used on every page)
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const toggleIcon = navToggle.querySelector("img");

function setMenu(isOpen) {
  siteNav.classList.toggle("is-open", isOpen);
  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
  toggleIcon.src = isOpen ? "assets/icons/close.svg" : "assets/icons/menu.svg";
}

navToggle.addEventListener("click", function () {
  setMenu(!siteNav.classList.contains("is-open"));
});

// Close the menu with Escape, or when the screen becomes wide again
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

window.addEventListener("resize", function () {
  if (window.innerWidth >= 768) {
    setMenu(false);
  }
});
