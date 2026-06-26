const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const hero = document.querySelector(".hero");
const blobs = document.querySelectorAll(".hero-bg, .hero-shape");

window.addEventListener("pointermove", event => {
  if (!hero || window.innerWidth < 900) return;
  const x = (event.clientX / window.innerWidth - 0.5) * 16;
  const y = (event.clientY / window.innerHeight - 0.5) * 16;
  blobs.forEach((blob, index) => {
    blob.style.translate = `${x * (index + 1) * 0.18}px ${y * (index + 1) * 0.18}px`;
  });
});
