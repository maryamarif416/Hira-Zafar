const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll(".section-box");

// Scroll + active highlight on click
navLinks.forEach(link => {
  link.addEventListener("click", function(e) {
    e.preventDefault(); // prevent default jump

    const targetID = this.getAttribute("href").slice(1);
    const targetSection = document.getElementById(targetID);
    const navbarHeight = document.querySelector(".navbar").offsetHeight;

    // Smooth scroll so section shows below navbar
    window.scrollTo({
      top: targetSection.offsetTop - navbarHeight - 20,
      behavior: "smooth"
    });

    // Remove active from all sections and links
    sections.forEach(sec => sec.classList.remove("active"));
    navLinks.forEach(l => l.classList.remove("active"));

    // Add active to clicked navbar and corresponding section
    this.classList.add("active");
    targetSection.classList.add("active");
  });
});