/* ====================================================================
   js/landing.js
   Landing page behaviour: parallax bokeh on mouse/scroll movement,
   an initial gentle petal burst, and the "Open Your Gift" button which
   both starts the main theme music (first user interaction — satisfies
   autoplay policy) and smooth-scrolls into the timeline section.
==================================================================== */
(function () {
  const parallaxEl = document.querySelector('[data-parallax]');
  const openBtn = document.getElementById('openGiftBtn');

  // ---- Soft parallax on mouse move (desktop) -----------------------------
  if (parallaxEl && window.matchMedia('(pointer:fine)').matches) {
    window.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 18;
      const y = (e.clientY / window.innerHeight - 0.5) * 18;
      parallaxEl.style.transform = `translate(${x}px, ${y}px)`;
    });
  }

  // ---- Subtle parallax on scroll (all devices) ---------------------------
  let lastScroll = 0;
  function onScroll() {
    lastScroll = window.scrollY;
    if (parallaxEl) {
      parallaxEl.style.setProperty('--scrollY', (lastScroll * 0.08) + 'px');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  // ---- Gentle petal burst shortly after page load -------------------------
  window.addEventListener('load', () => {
    setTimeout(() => window.PetalFX && window.PetalFX.burst(14), 600);
    window.PetalFX && window.PetalFX.ambient(6);
  });

  // ---- Open Your Gift: starts music + scrolls to the timeline ------------
  openBtn.addEventListener('click', () => {
    window.AudioFX && window.AudioFX.startMainTheme();
    window.PetalFX && window.PetalFX.burst(26);
    const timeline = document.getElementById('timeline');
    if (timeline) timeline.scrollIntoView({ behavior: 'smooth' });
  });
})();
