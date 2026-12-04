// detail.js khusus halaman detail: tombol Save Dataset

const saveBtn = document.querySelector(".save-btn");
const saveIcon = saveBtn.querySelector("img");
const saveText = saveBtn.querySelector("span");
const saveCount = document.getElementById("save-count");

// jumlah save awal, diambil dari angka di halaman (semua koma dibuang dulu)
let saves = Number(saveCount.textContent.replace(/,/g, ""));
let isSaved = false;

saveBtn.addEventListener("click", function () {
  isSaved = !isSaved;

  // tambah 1 kalau disimpan, kurang 1 kalau batal
  saves = isSaved ? saves + 1 : saves - 1;
  saveCount.textContent = saves.toLocaleString("en-US");

  // ganti tampilan tombol (class is-saved ada di style.css)
  saveBtn.classList.toggle("is-saved", isSaved);
  saveBtn.setAttribute("aria-pressed", isSaved);
  saveText.textContent = isSaved ? "Saved" : "Save Dataset";
  saveIcon.src = isSaved ? "assets/icons/bookmark-filled.svg" : "assets/icons/bookmark.svg";
});
