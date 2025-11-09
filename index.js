// --- Typing Animation ---
const text = "Innovating the Future with AI";
const heroHeading = document.querySelector(".hero h1");
let index = 0;
function typeEffect() {
  if (index < text.length) {
    heroHeading.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 80);
  }
}
typeEffect();

// --- Scroll-to-Top Button ---
const scrollBtn = document.getElementById("scrollTopBtn");
window.onscroll = function () {
  if (document.body.scrollTop > 150 || document.documentElement.scrollTop > 150) {
    scrollBtn.style.display = "block";
  } else {
    scrollBtn.style.display = "none";
  }
};
scrollBtn.onclick = function () {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// --- Dark Mode Toggle ---
const themeBtn = document.getElementById("themeToggle");

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// --- Contact Form Validation ---
const form = document.querySelector("form");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputs = form.querySelectorAll("input, textarea");
  for (const input of inputs) {
    if (!input.value.trim()) {
      alert("Please fill all fields!");
      return;
    }
  }
  alert("Message sent successfully!");
  form.reset();
});

