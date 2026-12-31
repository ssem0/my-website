if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

// Cursor spotlight
(() => {
  const spotlight = document.querySelector('.cursor-spotlight');
  if (!spotlight) return;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = window.matchMedia('(hover: none), (pointer: coarse)').matches;
  if (prefersReducedMotion || isTouchDevice) return;

  let targetX = window.innerWidth / 2;
  let targetY = window.innerHeight / 2;
  let currentX = targetX;
  let currentY = targetY;
  let active = false;
  let rafId = null;

  function render() {
    if (!active) {
      rafId = null;
      return;
    }

    currentX += (targetX - currentX) * 0.14;
    currentY += (targetY - currentY) * 0.14;
    spotlight.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
    rafId = requestAnimationFrame(render);
  }

  document.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;

    if (!active) {
      currentX = targetX;
      currentY = targetY;
      active = true;
      spotlight.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
      spotlight.style.opacity = '1';
    }

    if (!rafId) {
      rafId = requestAnimationFrame(render);
    }
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    active = false;
    spotlight.style.opacity = '0';
  });
})();


// Fade sections in as they scroll into view
document.addEventListener('DOMContentLoaded', () => {
  if (!window.location.hash) {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }

  const sections = document.querySelectorAll('section');

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    sections.forEach((section) => section.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.15 });

  sections.forEach((section) => {
    section.classList.add('reveal');
    observer.observe(section);
  });
});