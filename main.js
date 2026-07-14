/* ====================================================================
   js/main.js
   Global glue: IntersectionObserver-driven scroll reveals for every
   .reveal element (memory cards, gallery items), plus a couple of
   small page-wide niceties.
==================================================================== */
(function () {
  // ---- Scroll reveal for any .reveal element ------------------------------
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  function observeReveals() {
    document.querySelectorAll('.reveal:not(.is-visible)').forEach((el) => observer.observe(el));
  }

  // Run once on load, and again shortly after (covers elements injected
  // by timeline.js / gallery.js which run as separate script tags).
  document.addEventListener('DOMContentLoaded', observeReveals);
  window.addEventListener('load', observeReveals);

  // ---- Smooth-scroll for any in-page anchor (future-proofing) ------------
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const target = document.querySelector(a.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
})();
