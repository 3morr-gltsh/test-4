/* ====================================================================
   js/snow.js
   Lightweight canvas snow engine. Runs continuously behind the whole
   site at a low, soft density (winter dreamy atmosphere) and exposes
   window.SnowFX.setIntensity() so individual letters can ask for a
   slower / denser snowfall to match their mood.
==================================================================== */
(function () {
  const canvas = document.getElementById('snowCanvas');
  const ctx = canvas.getContext('2d');
  let flakes = [];
  let w, h, dpr;
  let intensity = 1; // multiplier, letters can adjust this
  let speedMul = 1;
  let raf;

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = window.innerWidth * dpr;
    h = canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
    seed();
  }

  function seed() {
    // Snow count scales gently with viewport area, capped for performance
    const base = Math.round((window.innerWidth * window.innerHeight) / 18000);
    const count = Math.max(24, Math.min(110, base)) * intensity;
    flakes = Array.from({ length: Math.round(count) }, makeFlake);
  }

  function makeFlake() {
    return {
      x: Math.random() * w,
      y: Math.random() * h,
      r: (Math.random() * 2.2 + 1) * dpr,
      speed: (Math.random() * 0.5 + 0.18) * dpr,
      drift: Math.random() * 0.6 - 0.3,
      sway: Math.random() * Math.PI * 2,
      swaySpeed: Math.random() * 0.015 + 0.005,
      opacity: Math.random() * 0.5 + 0.35
    };
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    ctx.fillStyle = '#ffffff';
    for (const f of flakes) {
      f.sway += f.swaySpeed;
      f.x += Math.sin(f.sway) * 0.4 * dpr + f.drift * speedMul;
      f.y += f.speed * speedMul;

      if (f.y > h + 10) { f.y = -10; f.x = Math.random() * w; }
      if (f.x > w + 10) f.x = -10;
      if (f.x < -10) f.x = w + 10;

      ctx.globalAlpha = f.opacity;
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(tick);
  }

  function start() {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  resize();
  start();

  // Public API: let letters slow the snow down for a "slow snowfall" mood
  window.SnowFX = {
    setSpeed(mul) { speedMul = mul; },
    setIntensity(mul) { intensity = mul; seed(); }
  };
})();
