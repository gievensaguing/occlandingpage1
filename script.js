function toggleMenu() {
  navLinks.classList.toggle("open");
}


function openLightbox(imageSource) {
  lbImg.src = imageSource;
  lightbox.style.display = "grid";
}

function closeLightbox() {
  lightbox.style.display = "none";
}


function checkScroll() {
  if (window.scrollY > 300) {
    toTop.classList.add("show");
  } else {
    toTop.classList.remove("show");
  }
}

function goToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}


const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");
const lightbox = document.getElementById("lightbox");
const lbImg = document.getElementById("lbImg");
const lbClose = document.getElementById("lbClose");
const toTop = document.getElementById("toTop");
const galleryImages = document.querySelectorAll(".g-item img");


navToggle.addEventListener("click", toggleMenu);
lbClose.addEventListener("click", closeLightbox);
lightbox.addEventListener("click", closeLightbox);
toTop.addEventListener("click", goToTop);
window.addEventListener("scroll", checkScroll);


for (let i = 0; i < galleryImages.length; i++) {
  galleryImages[i].addEventListener("click", function () {
    openLightbox(galleryImages[i].src);
  });
}


document.getElementById("year").textContent = new Date().getFullYear();