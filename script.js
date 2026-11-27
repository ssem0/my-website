// Fade sections in as they scroll into view
document.addEventListener('DOMContentLoaded', () => {
  const sections = document.querySelectorAll('section');

  // Skip the animation if the visitor prefers reduced motion
  // or the browser doesn't support IntersectionObserver
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target); // animate once per section
    });
  }, { threshold: 0.15 });

  sections.forEach((section) => {
    section.classList.add('reveal');
    observer.observe(section);
  });
});

