if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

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


document.addEventListener('DOMContentLoaded', () => {
  const subNav = document.querySelector('.sub-nav');
  const hero = document.querySelector('.split-container');
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.sub-nav a');

  // 1. Show vertical left navigation only after scrolling past the hero screen
  if (subNav && hero) {
    const heroObserver = new IntersectionObserver(
      ([entry]) => {
        subNav.classList.toggle('is-visible', !entry.isIntersecting);
      },
      { threshold: 0.15 }
    );
    heroObserver.observe(hero);
  }

  // 2. Scroll-spy: highlight the link corresponding to the section currently in view
  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  if (sections.length && navLinks.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveLink(entry.target.id);
          }
        });
      },
      {
        // Triggers when a section crosses the upper-middle band of the viewport
        rootMargin: '-25% 0px -60% 0px',
        threshold: 0,
      }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  // 3. Ensure the bottom-most section ("projects") activates when scrolled to the bottom
  window.addEventListener(
    'scroll',
    () => {
      const nearBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 20;
      if (nearBottom && sections.length) {
        setActiveLink(sections[sections.length - 1].id);
      }
    },
    { passive: true }
  );
});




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