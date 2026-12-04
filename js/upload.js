// upload.js khusus halaman upload: validasi form dan kotak drag and drop

const form = document.getElementById("upload-form");
const emailInput = document.getElementById("email");
const nameInput = document.getElementById("dataset-name");
const licenseSelect = document.getElementById("license");
const fileInput = document.getElementById("dataset-file");
const fileDrop = document.querySelector(".file-drop");
const fileName = document.getElementById("file-name");
const visibilityRadios = document.querySelectorAll('input[name="visibility"]');
const agreeTerms = document.getElementById("agree-terms");
const agreeLicense = document.getElementById("agree-license");
const successMsg = document.getElementById("form-success");

const allowedTypes = ["csv", "json", "parquet", "zip"];
const maxSize = 2 * 1024 * 1024 * 1024; // 2 GB dalam byte


// fungsi cek per field.
// setiap fungsi mengembalikan pesan error, atau "" kalau isinya sudah benar

// validasi 1: email wajib diisi dan formatnya nama@domain.com
function checkEmail() {
  const value = emailInput.value.trim();
  if (value === "") {
    return "Enter your email address.";
  }

  const at = value.indexOf("@");
  const domain = value.slice(at + 1);
  // @ cuma boleh satu, tidak boleh di awal, dan setelah @ harus ada titik
  const formatOk =
    at > 0 &&
    at === value.lastIndexOf("@") &&
    domain.indexOf(".") > 0 &&
    !domain.endsWith(".") &&
    !value.includes(" ");

  if (!formatOk) {
    return "Enter an email like name@example.com.";
  }
  return "";
}

// validasi 2: nama dataset wajib diisi, panjangnya 3 sampai 80 karakter
function checkName() {
  const value = nameInput.value.trim();
  if (value === "") {
    return "Give your dataset a name.";
  }
  if (value.length < 3 || value.length > 80) {
    return "Use 3 to 80 characters for the name.";
  }
  return "";
}

// validasi 3: lisensi harus dipilih (opsi pertama nilainya kosong)
function checkLicense() {
  if (licenseSelect.value === "") {
    return "Choose the license for this dataset.";
  }
  return "";
}

// validasi 4: file wajib ada, formatnya csv/json/parquet/zip, ukurannya maksimal 2 GB
function checkFile() {
  const file = fileInput.files[0];
  if (!file) {
    return "Choose a file to upload.";
  }

  // ambil ekstensi dari nama file, misalnya "data.csv" jadi "csv"
  const extension = file.name.split(".").pop().toLowerCase();
  if (!allowedTypes.includes(extension)) {
    return "This file type isn't supported. Use CSV, JSON, Parquet, or ZIP.";
  }
  if (file.size > maxSize) {
    return "This file is over 2 GB. Upload a smaller file or split it into parts.";
  }
  return "";
}

// validasi 5: salah satu visibility (public / private) harus dipilih
function checkVisibility() {
  for (const radio of visibilityRadios) {
    if (radio.checked) {
      return "";
    }
  }
  return "Choose Public or Private.";
}

// validasi 6: dua checkbox persetujuan harus dicentang semua
function checkAgreement() {
  if (!agreeTerms.checked || !agreeLicense.checked) {
    return "Tick both boxes to upload your dataset.";
  }
  return "";
}


// fields: daftar field, fungsi cek, elemen input, dan tempat pesan error
const fields = [
  { check: checkEmail, input: emailInput, error: "email-error" },
  { check: checkName, input: nameInput, error: "dataset-name-error" },
  { check: checkLicense, input: licenseSelect, error: "license-error" },
  { check: checkFile, input: fileInput, error: "file-error" },
  { check: checkVisibility, input: visibilityRadios[0], error: "visibility-error" },
  { check: checkAgreement, input: agreeTerms, error: "agree-error" },
];

// jalankan cek satu field, lalu tulis hasilnya di bawah field tersebut
function validate(field) {
  const message = field.check();
  const box = field.input.closest(".field");

  document.getElementById(field.error).textContent = message;
  box.classList.toggle("has-error", message !== "");
  field.input.setAttribute("aria-invalid", message !== "");

  return message === "";
}


// teks dicek waktu user keluar dari kolom (blur), bukan waktu masih mengetik
emailInput.addEventListener("blur", function () {
  if (emailInput.value !== "") validate(fields[0]);
});
nameInput.addEventListener("blur", function () {
  if (nameInput.value !== "") validate(fields[1]);
});

// kalau sedang error, pesan langsung hilang begitu isinya sudah benar
emailInput.addEventListener("input", function () {
  if (emailInput.closest(".field").classList.contains("has-error")) validate(fields[0]);
});
nameInput.addEventListener("input", function () {
  if (nameInput.closest(".field").classList.contains("has-error")) validate(fields[1]);
});

// select, radio, dan checkbox langsung dicek waktu diganti
licenseSelect.addEventListener("change", function () {
  validate(fields[2]);
});
visibilityRadios.forEach(function (radio) {
  radio.addEventListener("change", function () {
    validate(fields[4]);
  });
});
[agreeTerms, agreeLicense].forEach(function (box) {
  box.addEventListener("change", function () {
    if (box.closest(".field").classList.contains("has-error")) validate(fields[5]);
  });
});


// kotak file

// tulis nama dan ukuran file yang dipilih, lalu langsung dicek
function showFile() {
  const file = fileInput.files[0];
  fileName.textContent = file ? file.name + " (" + formatSize(file.size) + ")" : "";
  validate(fields[3]);
}

// ubah byte jadi KB / MB / GB supaya mudah dibaca
function formatSize(bytes) {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + " GB";
}

fileInput.addEventListener("change", showFile);

// file ditarik ke atas kotak: kotak jadi biru
fileDrop.addEventListener("dragover", function (event) {
  event.preventDefault(); // supaya browser tidak membuka file-nya
  fileDrop.classList.add("is-dragover");
});

fileDrop.addEventListener("dragleave", function () {
  fileDrop.classList.remove("is-dragover");
});

// file dilepas di kotak: masukkan ke input file
fileDrop.addEventListener("drop", function (event) {
  event.preventDefault();
  fileDrop.classList.remove("is-dragover");
  if (event.dataTransfer.files.length > 0) {
    fileInput.files = event.dataTransfer.files;
    showFile();
  }
});


// waktu tombol Upload Dataset diklik

form.addEventListener("submit", function (event) {
  event.preventDefault(); // halaman tidak di-reload

  // cek semua field sekaligus supaya semua error kelihatan
  let allValid = true;
  fields.forEach(function (field) {
    if (!validate(field)) {
      allValid = false;
    }
  });

  if (!allValid) {
    successMsg.hidden = true;
    // pindah ke field pertama yang salah
    const firstError = form.querySelector(".has-error");
    firstError.scrollIntoView({ block: "center" });
    firstError.querySelector("input, select").focus({ preventScroll: true });
    return;
  }

  // semua benar: tampilkan pesan sukses lalu kosongkan form
  // isi pesannya beda untuk public dan private
  const datasetName = nameInput.value.trim();
  const isPublic = form.querySelector('input[name="visibility"]:checked').value === "public";
  successMsg.textContent = isPublic
    ? '"' + datasetName + '" is uploaded. A curator will review it before it appears on Explore.'
    : '"' + datasetName + '" is uploaded as a private dataset. Only you can see it.';
  successMsg.hidden = false;

  form.reset();
  fileName.textContent = "";
});
