/* ====================================================================
   js/finale.js
   Handles the "Replay Our Story" button: a soft fade transition back
   to the top of the page (landing), then re-triggers the petal burst
   so the journey feels alive again rather than just an instant jump.
==================================================================== */
(function () {
  const replayBtn = document.getElementById('replayBtn');
  if (!replayBtn) return;

  replayBtn.addEventListener('click', () => {
    document.body.style.transition = 'opacity .5s ease';
    document.body.style.opacity = '0.35';
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setTimeout(() => {
        document.body.style.opacity = '1';
        window.PetalFX && window.PetalFX.burst(20);
      }, 500);
    }, 350);
  });
})();
