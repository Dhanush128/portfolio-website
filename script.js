// Smooth scroll highlight (optional feature)
window.addEventListener("scroll", () => {
  const navLinks = document.querySelectorAll("nav ul li a");
  const fromTop = window.scrollY;

  navLinks.forEach(link => {
    const section = document.querySelector(link.hash);
    if (
      section.offsetTop <= fromTop + 150 &&
      section.offsetTop + section.offsetHeight > fromTop + 150
    ) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});
