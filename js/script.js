"use strict";

/* ===== Data proyek ===== */
const projects = [
  {
    title: "Website Profil Mahasiswa",
    emoji: "🎓",
    gradient: "linear-gradient(135deg,#6366f1,#06b6d4)",
    desc: "Website satu halaman berisi riwayat pendidikan, kontak, dan tautan media sosial mahasiswa.",
    detail: "Tugas kuliah yang menampilkan profil mahasiswa Sistem Informasi dengan tata letak bersih dan responsif.",
    features: ["Navigasi responsif", "Bagian riwayat pendidikan", "Tautan kontak dan Instagram", "Tampilan nyaman di mobile"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://dafiahmad255-cell.github.io/profile-mahasiswa/",
    repo: "https://github.com/dafiahmad255-cell/profile-mahasiswa.git"
  },
  {
    title: "EcoCare - Peduli Lingkungan",
    emoji: "🌱",
    gradient: "linear-gradient(135deg,#16a34a,#84cc16)",
    desc: "Desain website 3 halaman untuk kampanye kepedulian lingkungan dengan prinsip web application design.",
    detail: "Proyek desain website sederhana yang menerapkan prinsip konsistensi, hierarki visual, dan kemudahan navigasi.",
    features: ["3 halaman terhubung", "Hierarki visual jelas", "Palet warna konsisten", "Navigasi mudah dipahami"],
    tech: ["HTML5", "CSS3", "Tailwind CSS"],
    demo: "https://dafiahmad255-cell.github.io/PEDULI-LINGKUNGAN-BY-DAFFI/",
    repo: "https://github.com/dafiahmad255-cell/PEDULI-LINGKUNGAN-BY-DAFFI.git"
  },
  {
    title: "Aplikasi Hitung Kelulusan",
    emoji: "🧮",
    gradient: "linear-gradient(135deg,#f59e0b,#ef4444)",
    desc: "Form interaktif untuk menghitung nilai akhir dan menentukan status kelulusan.",
    detail: "Latihan JavaScript dasar yang memproses input nama dan nilai, lalu menampilkan hasil kelulusan secara langsung.",
    features: ["Input nama dan nilai", "Penentuan grade dengan switch", "Validasi input", "Hasil tampil instan"],
    tech: ["HTML5", "CSS3", "JavaScript"],
    demo: "https://dafiahmad255-cell.github.io/hitung-kelulusan/",
    repo: "https://github.com/dafiahmad255-cell/hitung-kelulusan.git"
  },
  {
    title: "Sistem Inventaris Barang",
    emoji: "📦",
    gradient: "linear-gradient(135deg,#8b5cf6,#ec4899)",
    desc: "Aplikasi fiktif pencatatan stok barang masuk dan keluar untuk toko kecil.",
    detail: "Proyek rancangan sistem informasi dengan ERD, CRUD data barang, dan laporan stok sederhana.",
    features: ["CRUD data barang", "Pencatatan barang masuk dan keluar", "Laporan stok", "Rancangan ERD"],
    tech: ["PHP", "MySQL", "Bootstrap"],
    demo: "https://dafiahmad255-cell.github.io/Sistem-Informasi-Inventaris-Barang/",
    repo: "https://github.com/dafiahmad255-cell/Sistem-Informasi-Inventaris-Barang.git"
  },
  {
    title: "Dashboard Pemilihan Vendor (TOPSIS)",
    emoji: "📊",
    gradient: "linear-gradient(135deg,#0ea5e9,#6366f1)",
    desc: "Kalkulator sistem pendukung keputusan untuk memilih vendor logistik dengan metode TOPSIS.",
    detail: "Proyek fiktif yang menghitung peringkat vendor dari beberapa kriteria beserta bobotnya secara otomatis.",
    features: ["Input kriteria dan bobot", "Normalisasi matriks", "Perhitungan jarak solusi ideal", "Peringkat alternatif"],
    tech: ["JavaScript", "Tailwind CSS", "Chart"],
    demo: "https://dafiahmad255-cell.github.io/Dashboard-Pemilihan-Vendor-TOPSIS-/",
    repo: "https://github.com/dafiahmad255-cell/Dashboard-Pemilihan-Vendor-TOPSIS-.git"
  }
];

/* ===== Elemen ===== */
const root = document.documentElement;
const themeBtn = document.getElementById("themeBtn");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const menuIcon = document.getElementById("menuIcon");
const navLinks = document.querySelectorAll(".nav-link");
const projectGrid = document.getElementById("projectGrid");
const modal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");
let lastFocused = null;

/* ===== Mode gelap / terang ===== */
function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const label = theme === "dark" ? "Ganti ke mode terang" : "Ganti ke mode gelap";
  themeBtn.setAttribute("aria-label", label);
  themeBtn.setAttribute("title", label);
}

function saveTheme(theme) {
  try {
    localStorage.setItem("theme", theme);
  } catch (e) {
    /* penyimpanan tidak tersedia, abaikan */
  }
}

applyTheme(root.getAttribute("data-theme") === "light" ? "light" : "dark");

themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  saveTheme(next);
});

/* ===== Menu mobile ===== */
function setMenu(open) {
  mobileMenu.classList.toggle("hidden", !open);
  menuBtn.setAttribute("aria-expanded", String(open));
  menuBtn.setAttribute("aria-label", open ? "Tutup menu" : "Buka menu");
  menuIcon.setAttribute("d", open ? "M6 6l12 12M18 6L6 18" : "M4 7h16M4 12h16M4 17h16");
}
menuBtn.addEventListener("click", () => setMenu(mobileMenu.classList.contains("hidden")));
navLinks.forEach((link) => link.addEventListener("click", () => setMenu(false)));
window.addEventListener("resize", () => { if (window.innerWidth >= 768) setMenu(false); });

/* ===== Menu aktif saat scroll ===== */
const sections = document.querySelectorAll("main section[id]");
const spy = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const id = entry.target.id;
    navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach((section) => spy.observe(section));

/* ===== Render kartu proyek ===== */
function createBadge(text) {
  const span = document.createElement("span");
  span.className = "badge";
  span.textContent = text;
  return span;
}

projects.forEach((project, index) => {
  const card = document.createElement("article");
  card.className = "card project-card";

  const thumb = document.createElement("div");
  thumb.className = "thumb";
  thumb.style.background = project.gradient;
  thumb.textContent = project.emoji;

  const title = document.createElement("h3");
  title.className = "font-bold text-lg mt-4";
  title.textContent = project.title;

  const desc = document.createElement("p");
  desc.className = "muted text-sm mt-2";
  desc.textContent = project.desc;

  const tech = document.createElement("div");
  tech.className = "flex flex-wrap gap-2 mt-4";
  project.tech.forEach((t) => tech.appendChild(createBadge(t)));

  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "btn btn-outline mt-4";
  btn.textContent = "Lihat Detail";
  btn.addEventListener("click", () => openModal(index));

  card.append(thumb, title, desc, tech, btn);
  projectGrid.appendChild(card);
});

/* ===== Modal proyek ===== */
function openModal(index) {
  const p = projects[index];
  lastFocused = document.activeElement;
  const thumb = document.getElementById("modalThumb");
  thumb.style.background = p.gradient;
  thumb.textContent = p.emoji;
  document.getElementById("modalTitle").textContent = p.title;
  document.getElementById("modalDesc").textContent = p.detail;

  const features = document.getElementById("modalFeatures");
  features.innerHTML = "";
  p.features.forEach((f) => {
    const li = document.createElement("li");
    li.textContent = f;
    features.appendChild(li);
  });

  const tech = document.getElementById("modalTech");
  tech.innerHTML = "";
  p.tech.forEach((t) => tech.appendChild(createBadge(t)));

  const demo = document.getElementById("modalDemo");
  demo.href = p.demo;
  demo.classList.toggle("hidden", p.demo === "#");
  document.getElementById("modalRepo").href = p.repo;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
  modalClose.focus();
}

function closeModal() {
  modal.classList.add("hidden");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.classList.contains("hidden")) closeModal();
});

/* ===== Validasi form kontak ===== */
const form = document.getElementById("contactForm");
const statusBox = document.getElementById("formStatus");
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const rules = {
  name: (v) => (v.length < 3 ? "Nama minimal 3 karakter." : ""),
  email: (v) => (!v ? "Email wajib diisi." : !emailPattern.test(v) ? "Format email tidak valid." : ""),
  subject: (v) => (v.length < 3 ? "Subjek minimal 3 karakter." : ""),
  message: (v) => (v.length < 10 ? "Pesan minimal 10 karakter." : "")
};

function showError(field, message) {
  const input = form.elements[field];
  form.querySelector('[data-error-for="' + field + '"]').textContent = message;
  input.classList.toggle("invalid", Boolean(message));
}

function validateField(field) {
  const message = rules[field](form.elements[field].value.trim());
  showError(field, message);
  return message === "";
}

Object.keys(rules).forEach((field) => {
  form.elements[field].addEventListener("blur", () => validateField(field));
  form.elements[field].addEventListener("input", () => {
    if (form.elements[field].classList.contains("invalid")) validateField(field);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusBox.classList.add("hidden");
  const results = Object.keys(rules).map(validateField);
  if (results.includes(false)) {
    const firstInvalid = form.querySelector(".invalid");
    if (firstInvalid) firstInvalid.focus();
    return;
  }
  const nama = form.elements.name.value.trim();
  statusBox.textContent = "Terima kasih, " + nama + "! Pesan Anda berhasil dikirim. Saya akan membalas secepatnya.";
  statusBox.classList.remove("hidden");
  form.reset();
});

/* ===== Footer ===== */
document.getElementById("year").textContent = new Date().getFullYear();