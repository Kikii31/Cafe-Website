const navbarNav = document.querySelector(".navbar-nav");
const hamburger = document.querySelector("#hamburger-menu");

// toggle menu
hamburger.onclick = (e) => {
  e.preventDefault();
  e.stopPropagation();
  navbarNav.classList.toggle("active");
};

// tutup saat klik link di dalam nav
navbarNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navbarNav.classList.remove("active");
  });
});

// tutup saat klik di luar
document.addEventListener("click", function (e) {
  if (!hamburger.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
});
