/* =====================================================================
   GPC SATNA — SCROLL-ANIMATIONS.JS
   Intersection Observer fade/slide animations, section title underlines,
   and evaluation bar animations
   ===================================================================== */

(function () {
  'use strict';

  function initScrollAnimations() {
    /* ── Fade / slide animations ──────────────────────────────────── */
    const animElements = document.querySelectorAll('.animate-on-scroll');

    if (!animElements.length) return;

    if (!('IntersectionObserver' in window)) {
      animElements.forEach(function (el) {
        el.classList.add('animated');
      });
      return;
    }

    const animObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const delay = entry.target.getAttribute('data-delay') || '0s';
            entry.target.style.transitionDelay = delay;
            entry.target.classList.add('animated');
            animObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );

    animElements.forEach(function (el) {
      animObserver.observe(el);
    });

    /* ── Section title underline expansion ───────────────────────── */
    const sectionTitles = document.querySelectorAll('.section-title');

    const titleObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.closest('.section-header, .about-text, .about-text *')
              ?.classList.add('animated');
            entry.target.classList.add('animated');
            titleObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    sectionTitles.forEach(function (title) {
      titleObserver.observe(title);
    });

    /* ── Evaluation progress bars ─────────────────────────────────── */
    const evalBars = document.querySelectorAll('.eval-bar-fill');

    if (evalBars.length) {
      const barObserver = new IntersectionObserver(
        function (entries, obs) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('animated');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );

      evalBars.forEach(function (bar) {
        barObserver.observe(bar);
      });
    }

    /* ── Staggered children (program cards, faculty cards, etc.) ── */
    document.querySelectorAll('[data-stagger]').forEach(function (container) {
      const children = Array.from(container.children);
      children.forEach(function (child, i) {
        child.classList.add('animate-on-scroll');
        child.setAttribute('data-animation', 'fade-up');
        child.setAttribute('data-delay', (i * 0.1) + 's');
        animObserver.observe(child);
      });
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollAnimations);
  } else {
    initScrollAnimations();
  }

})();
