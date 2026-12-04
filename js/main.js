// main.js is loaded on every page and handles the mobile menu (hamburger button)

// get the button, the nav and the icon inside the button
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const toggleIcon = navToggle.querySelector("img");

// open or close the menu.
// isOpen = true opens it, false closes it
function setMenu(isOpen) {
  // the "is-open" class shows the menu (see the mobile part in style.css)
  siteNav.classList.toggle("is-open", isOpen);

  // for screen readers
  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");

  // switch between the hamburger icon and the X icon
  toggleIcon.src = isOpen ? "assets/icons/close.svg" : "assets/icons/menu.svg";
}

// clicking the button opens the menu if it is closed, and closes it if it is open
navToggle.addEventListener("click", function () {
  setMenu(!siteNav.classList.contains("is-open"));
});

// Escape key also closes the menu
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

// if the window gets wider than 768px the normal menu is shown again,
// so the dropdown is closed to avoid it staying open in the background
window.addEventListener("resize", function () {
  if (window.innerWidth >= 768) {
    setMenu(false);
  }
});
