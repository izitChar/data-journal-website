// main.js dipakai di semua halaman, isinya untuk menu di HP (tombol hamburger)

// ambil tombol, nav, dan ikon di dalam tombol
const navToggle = document.querySelector(".nav-toggle");
const siteNav = document.querySelector(".site-nav");
const toggleIcon = navToggle.querySelector("img");

// buka atau tutup menu.
// isOpen = true untuk buka, false untuk tutup
function setMenu(isOpen) {
  // class "is-open" yang bikin menu muncul (lihat bagian mobile di style.css)
  siteNav.classList.toggle("is-open", isOpen);

  // untuk screen reader
  navToggle.setAttribute("aria-expanded", isOpen);
  navToggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");

  // ganti ikon hamburger jadi ikon X, dan sebaliknya
  toggleIcon.src = isOpen ? "assets/icons/close.svg" : "assets/icons/menu.svg";
}

// klik tombol: kalau menu tertutup jadi terbuka, kalau terbuka jadi tertutup
navToggle.addEventListener("click", function () {
  setMenu(!siteNav.classList.contains("is-open"));
});

// tombol Escape juga menutup menu
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    setMenu(false);
  }
});

// kalau layar dilebarkan sampai 768px ke atas, menu biasa muncul lagi,
// jadi dropdown ditutup supaya tidak tetap terbuka di belakang
window.addEventListener("resize", function () {
  if (window.innerWidth >= 768) {
    setMenu(false);
  }
});
