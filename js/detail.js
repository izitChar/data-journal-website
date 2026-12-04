// tombol save di halaman detail

const saveBtn = document.querySelector(".save-btn");
const saveIcon = saveBtn.querySelector("img");
const saveText = saveBtn.querySelector("span");
const saveCount = document.getElementById("save-count");

// ambil angka save, komanya dibuang dulu
let saves = Number(saveCount.textContent.replace(/,/g, ""));
let isSaved = false;

saveBtn.addEventListener("click", function () {
  isSaved = !isSaved;

  saves = isSaved ? saves + 1 : saves - 1;
  saveCount.textContent = saves.toLocaleString("en-US");

  saveBtn.classList.toggle("is-saved", isSaved);
  saveBtn.setAttribute("aria-pressed", isSaved);
  saveText.textContent = isSaved ? "Saved" : "Save Dataset";
  saveIcon.src = isSaved ? "assets/icons/bookmark-filled.svg" : "assets/icons/bookmark.svg";
});
