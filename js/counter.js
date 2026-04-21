/* =====================================================================
   GPC SATNA — COUNTER.JS
   Intersection Observer animated number counters
   ===================================================================== */

(function () {
  'use strict';

  /* Easing: ease-out cubic */
  function easeOutCubic(t) {
    return 1 - Math.pow(1 - t, 3);
  }

  /* Parse the target value and metadata from a data attribute string
     Supports: "35+", "₹4.8 LPA", "70%", "20", "₹2.0-2.5 LPA"
  */
  function parseTarget(el) {
    const raw = el.getAttribute('data-target') || '';
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';
    return { raw, prefix, suffix };
  }

  /* Animate a single counter element */
  function animateCounter(el) {
    if (el.dataset.animated) return;
    el.dataset.animated = 'true';

    const raw    = el.getAttribute('data-target') || el.textContent;
    const prefix = el.getAttribute('data-prefix') || '';
    const suffix = el.getAttribute('data-suffix') || '';

    /* Extract numeric value — handles decimals */
    const numMatch = raw.match(/[\d.]+/);
    if (!numMatch) return;

    const target   = parseFloat(numMatch[0]);
    const isFloat  = raw.includes('.');
    const decimals = isFloat ? (raw.split('.')[1] || '').length : 0;
    const duration = 1800; // ms
    let startTime  = null;

    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const elapsed  = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased    = easeOutCubic(progress);
      const current  = target * eased;

      el.textContent = prefix + current.toFixed(decimals) + suffix;

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        /* Restore the original formatted string so suffixes like "+" are kept */
        el.textContent = prefix + raw.replace(/[\d.]+/, target.toFixed(decimals)) + suffix;
      }
    }

    requestAnimationFrame(step);
  }

  /* Observe all counter elements */
  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      function (entries, obs) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    counters.forEach(function (counter) {
      observer.observe(counter);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCounters);
  } else {
    initCounters();
  }

})();
