/* =====================================================================
   GPC SATNA — GALLERY.JS
   Filter buttons + Lightbox with keyboard navigation
   ===================================================================== */

(function () {
  'use strict';

  /* ── Gallery Filter ───────────────────────────────────────────────── */
  function initFilter() {
    const filterBtns = document.querySelectorAll('.gallery-filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (!filterBtns.length || !galleryItems.length) return;

    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        /* Update active button */
        filterBtns.forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');

        const filter = btn.getAttribute('data-filter');

        galleryItems.forEach(function (item) {
          const category = item.getAttribute('data-category');

          if (filter === 'all' || category === filter) {
            item.classList.remove('hidden');
            /* Fade in */
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            requestAnimationFrame(function () {
              requestAnimationFrame(function () {
                item.style.transition = 'opacity 0.35s ease, transform 0.35s ease';
                item.style.opacity = '1';
                item.style.transform = 'scale(1)';
              });
            });
          } else {
            item.style.transition = 'opacity 0.25s ease';
            item.style.opacity = '0';
            setTimeout(function () { item.classList.add('hidden'); }, 250);
          }
        });
      });
    });
  }

  /* ── Lightbox ─────────────────────────────────────────────────────── */
  function initLightbox() {
    const lightbox    = document.getElementById('lightbox');
    const lbImage     = document.getElementById('lbImage');
    const lbTitle     = document.getElementById('lbTitle');
    const lbTag       = document.getElementById('lbTag');
    const lbClose     = document.getElementById('lbClose');
    const lbPrev      = document.getElementById('lbPrev');
    const lbNext      = document.getElementById('lbNext');
    const galleryItems = Array.from(document.querySelectorAll('.gallery-item:not(.hidden)'));

    if (!lightbox) return;

    let currentIndex = 0;

    function getVisibleItems() {
      return Array.from(document.querySelectorAll('.gallery-item:not(.hidden)'));
    }

    function openLightbox(index) {
      const items = getVisibleItems();
      if (!items[index]) return;
      currentIndex = index;

      const item     = items[index];
      const title    = item.getAttribute('data-title') || 'GPC Satna';
      const category = item.getAttribute('data-category') || '';
      const gradient = item.querySelector('.gallery-placeholder');
      const icon     = item.querySelector('.gallery-placeholder-icon');

      /* Clone gradient box into lightbox */
      if (lbImage && gradient) {
        lbImage.style.background = window.getComputedStyle(gradient).background;
      }
      if (lbImage && icon) {
        lbImage.innerHTML = '<span style="font-size:5rem;opacity:0.5">' + icon.textContent + '</span>';
      }

      if (lbTitle) lbTitle.textContent = title;
      if (lbTag)   lbTag.textContent   = category.charAt(0).toUpperCase() + category.slice(1);

      lightbox.classList.add('open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      lightbox.classList.remove('open');
      document.body.style.overflow = '';
    }

    function showPrev() {
      const items = getVisibleItems();
      currentIndex = (currentIndex - 1 + items.length) % items.length;
      openLightbox(currentIndex);
    }

    function showNext() {
      const items = getVisibleItems();
      currentIndex = (currentIndex + 1) % items.length;
      openLightbox(currentIndex);
    }

    /* Click on gallery item */
    document.querySelectorAll('.gallery-item').forEach(function (item, i) {
      item.addEventListener('click', function () {
        const visibleItems = getVisibleItems();
        const visibleIndex = visibleItems.indexOf(item);
        if (visibleIndex !== -1) openLightbox(visibleIndex);
      });
    });

    if (lbClose)   lbClose.addEventListener('click', closeLightbox);
    if (lbPrev)    lbPrev.addEventListener('click', showPrev);
    if (lbNext)    lbNext.addEventListener('click', showNext);

    /* Click overlay to close */
    lightbox.addEventListener('click', function (e) {
      if (e.target === lightbox) closeLightbox();
    });

    /* Keyboard navigation */
    document.addEventListener('keydown', function (e) {
      if (!lightbox.classList.contains('open')) return;
      if (e.key === 'Escape')      closeLightbox();
      if (e.key === 'ArrowLeft')   showPrev();
      if (e.key === 'ArrowRight')  showNext();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      initFilter();
      initLightbox();
    });
  } else {
    initFilter();
    initLightbox();
  }

})();
