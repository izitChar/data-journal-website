// menu hamburger (dipake semua halaman)

const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const toggleIcon = navToggle.querySelector("img");

// buka / tutup menu
function setMenu(isOpen) {
  siteNav.classList.toggle("is-open", isOpen);

  // buat screen reader
  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");

  toggleIcon.src = isOpen ? "assets/icons/close.svg" : "assets/icons/menu.svg";
}

navToggle.addEventListener("click", function () {
  setMenu(!siteNav.classList.contains("is-open"));
});

// esc buat nutup menu
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

// kalo layar dilebarin, tutup menunya
window.addEventListener("resize", function () {
  if (window.innerWidth >= 768) {
    setMenu(false);
  }
});
