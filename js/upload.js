// validasi form upload + drag & drop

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
const maxSize = 2 * 1024 * 1024 * 1024; // 2GB


// tiap fungsi return pesan error, kosong kalo udah bener

// 1. email
function checkEmail() {
  const value = emailInput.value.trim();
  if (value === "") {
    return "Enter your email address.";
  }

  const at = value.indexOf("@");
  const domain = value.slice(at + 1);
  // cek @ sama titiknya (ga pake regex)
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

// 2. nama dataset (3-80 karakter)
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

// 3. license
function checkLicense() {
  if (licenseSelect.value === "") {
    return "Choose the license for this dataset.";
  }
  return "";
}

// 4. file: csv/json/parquet/zip, max 2GB
function checkFile() {
  const file = fileInput.files[0];
  if (!file) {
    return "Choose a file to upload.";
  }

  const extension = file.name.split(".").pop().toLowerCase();
  if (!allowedTypes.includes(extension)) {
    return "This file type isn't supported. Use CSV, JSON, Parquet, or ZIP.";
  }
  if (file.size > maxSize) {
    return "This file is over 2 GB. Upload a smaller file or split it into parts.";
  }
  return "";
}

// 5. visibility
function checkVisibility() {
  for (const radio of visibilityRadios) {
    if (radio.checked) {
      return "";
    }
  }
  return "Choose Public or Private.";
}

// 6. checkbox persetujuan
function checkAgreement() {
  if (!agreeTerms.checked || !agreeLicense.checked) {
    return "Tick both boxes to upload your dataset.";
  }
  return "";
}


const fields = [
  { check: checkEmail, input: emailInput, error: "email-error" },
  { check: checkName, input: nameInput, error: "dataset-name-error" },
  { check: checkLicense, input: licenseSelect, error: "license-error" },
  { check: checkFile, input: fileInput, error: "file-error" },
  { check: checkVisibility, input: visibilityRadios[0], error: "visibility-error" },
  { check: checkAgreement, input: agreeTerms, error: "agree-error" },
];

// tampilin error di bawah field
function validate(field) {
  const message = field.check();
  const box = field.input.closest(".field");

  document.getElementById(field.error).textContent = message;
  box.classList.toggle("has-error", message !== "");
  field.input.setAttribute("aria-invalid", message !== "");

  return message === "";
}


// teks dicek pas blur, biar ga error waktu masih ngetik
emailInput.addEventListener("blur", function () {
  if (emailInput.value !== "") validate(fields[0]);
});
nameInput.addEventListener("blur", function () {
  if (nameInput.value !== "") validate(fields[1]);
});

// errornya ilang kalo udah bener
emailInput.addEventListener("input", function () {
  if (emailInput.closest(".field").classList.contains("has-error")) validate(fields[0]);
});
nameInput.addEventListener("input", function () {
  if (nameInput.closest(".field").classList.contains("has-error")) validate(fields[1]);
});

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


// drag & drop

function showFile() {
  const file = fileInput.files[0];
  fileName.textContent = file ? file.name + " (" + formatSize(file.size) + ")" : "";
  validate(fields[3]);
}

// byte -> KB/MB/GB
function formatSize(bytes) {
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  if (bytes < 1024 * 1024 * 1024) return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  return (bytes / (1024 * 1024 * 1024)).toFixed(2) + " GB";
}

fileInput.addEventListener("change", showFile);

fileDrop.addEventListener("dragover", function (event) {
  event.preventDefault(); // biar file ga kebuka di browser
  fileDrop.classList.add("is-dragover");
});

fileDrop.addEventListener("dragleave", function () {
  fileDrop.classList.remove("is-dragover");
});

fileDrop.addEventListener("drop", function (event) {
  event.preventDefault();
  fileDrop.classList.remove("is-dragover");
  if (event.dataTransfer.files.length > 0) {
    fileInput.files = event.dataTransfer.files;
    showFile();
  }
});


// submit

form.addEventListener("submit", function (event) {
  event.preventDefault();

  let allValid = true;
  fields.forEach(function (field) {
    if (!validate(field)) {
      allValid = false;
    }
  });

  if (!allValid) {
    successMsg.hidden = true;
    // scroll ke error pertama
    const firstError = form.querySelector(".has-error");
    firstError.scrollIntoView({ block: "center" });
    firstError.querySelector("input, select").focus({ preventScroll: true });
    return;
  }

  // sukses, terus reset form
  const datasetName = nameInput.value.trim();
  const isPublic = form.querySelector('input[name="visibility"]:checked').value === "public";
  successMsg.textContent = isPublic
    ? '"' + datasetName + '" is uploaded. A curator will review it before it appears on Explore.'
    : '"' + datasetName + '" is uploaded as a private dataset. Only you can see it.';
  successMsg.hidden = false;

  form.reset();
  fileName.textContent = "";
});
