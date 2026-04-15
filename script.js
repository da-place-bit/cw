const opening = document.getElementById("opening");

if (opening && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  window.addEventListener("load", () => {
    requestAnimationFrame(() => {
      opening.classList.add("is-open");
      window.setTimeout(() => {
        opening.classList.add("is-hidden");
      }, 1320);
    });
  });
} else if (opening) {
  opening.remove();
}

const revealElements = document.querySelectorAll(".reveal");

if (revealElements.length) {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0.16 }
  );

  for (const element of revealElements) {
    observer.observe(element);
  }
}
