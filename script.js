// 1. Fitur Dark Mode Toggle
const themeToggle = document.getElementById("theme-toggle");
const body = document.body;
const themeIcon = themeToggle.querySelector("i");

// Cek apakah pengguna sebelumnya memilih mode gelap
if (localStorage.getItem("theme") === "dark") {
  body.classList.add("dark-mode");
  themeIcon.classList.replace("fa-moon", "fa-sun");
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  // Ganti Icon dan simpan preferensi di localStorage
  if (body.classList.contains("dark-mode")) {
    themeIcon.classList.replace("fa-moon", "fa-sun");
    localStorage.setItem("theme", "dark");
  } else {
    themeIcon.classList.replace("fa-sun", "fa-moon");
    localStorage.setItem("theme", "light");
  }
});

// 2. Fitur Efek Mengetik Otomatis (Typing Effect)
const roles = ["Web Developer", "UI/UX Designer", "Freelancer", "AI Developer"];
let roleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedRoleElement = document.getElementById("typed-role");

function typeEffect() {
  const currentRole = roles[roleIndex];

  if (isDeleting) {
    // Hapus karakter
    typedRoleElement.textContent = currentRole.substring(0, charIndex - 1);
    charIndex--;
  } else {
    // Tambah karakter
    typedRoleElement.textContent = currentRole.substring(0, charIndex + 1);
    charIndex++;
  }

  // Kecepatan mengetik
  let typeSpeed = isDeleting ? 50 : 100;

  // Logika jeda setelah selesai mengetik satu kata atau menghapus
  if (!isDeleting && charIndex === currentRole.length) {
    typeSpeed = 1500; // Jeda sebelum mulai menghapus
    isDeleting = true;
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    roleIndex = (roleIndex + 1) % roles.length; // Pindah ke kata berikutnya
    typeSpeed = 500; // Jeda sebelum mulai mengetik kata baru
  }

  setTimeout(typeEffect, typeSpeed);
}

// Mulai efek mengetik saat halaman dimuat
document.addEventListener("DOMContentLoaded", typeEffect);

// 3. Fitur Form Submit (Simulasi)
const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", (e) => {
  e.preventDefault(); // Mencegah halaman reload

  // Tampilkan notifikasi berhasil
  alert("Terima kasih! Pesan Anda telah terkirim.");

  // Kosongkan form kembali
  contactForm.reset();
});
