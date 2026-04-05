const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("show");
  });
}

const faders = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.15
});

faders.forEach((item) => observer.observe(item));

const filters = document.querySelectorAll(".category-filter");
const courseSections = document.querySelectorAll(".course-section");

function filterCourses() {
  const selected = Array.from(filters)
    .filter(filter => filter.checked)
    .map(filter => filter.value);

  if (selected.length === 0) {
    courseSections.forEach(section => {
      section.style.display = "block";
    });
    return;
  }

  courseSections.forEach(section => {
    const category = section.getAttribute("data-category");

    if (selected.includes(category)) {
      section.style.display = "block";
    } else {
      section.style.display = "none";
    }
  });
}

filters.forEach(filter => {
  filter.addEventListener("change", filterCourses);
});