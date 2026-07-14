/* ====================================================================
   js/petals.js
   Floating rose-petal canvas, layered above the snow. Mostly dormant
   (very low density) on normal pages, and "bursts" on demand — used
   by the landing page on load and by js/letters.js when a letter
   opens, to sell the "floating flowers" requirement.
==================================================================== */
(function () {
  const canvas = document.getElementById('petalCanvas');
  const ctx = canvas.getContext('2d');
  let petals = [];
  let w, h, dpr;
  let raf;
  const colors = ['#f3c9d1', '#e8a9b6', '#fbe6ea', '#d9a3ad'];

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = canvas.width = window.innerWidth * dpr;
    h = canvas.height = window.innerHeight * dpr;
    canvas.style.width = window.innerWidth + 'px';
    canvas.style.height = window.innerHeight + 'px';
  }

  function makePetal(burstFromTop) {
    return {
      x: Math.random() * w,
      y: burstFromTop ? -20 - Math.random() * h * 0.4 : Math.random() * h,
      size: (Math.random() * 10 + 8) * dpr,
      speedY: (Math.random() * 0.5 + 0.25) * dpr,
      speedX: (Math.random() * 0.6 - 0.3) * dpr,
      rot: Math.random() * Math.PI * 2,
      rotSpeed: (Math.random() * 0.02 - 0.01),
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1
    };
  }

  function drawPetal(p) {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.globalAlpha = p.life * 0.85;
    ctx.fillStyle = p.color;
    // simple petal shape: an ellipse pinched at one end
    ctx.beginPath();
    ctx.ellipse(0, 0, p.size * 0.6, p.size, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    ctx.clearRect(0, 0, w, h);
    for (let i = petals.length - 1; i >= 0; i--) {
      const p = petals[i];
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.y * 0.01) * 0.4;
      p.rot += p.rotSpeed;
      if (p.y > h + 30) petals.splice(i, 1);
      else drawPetal(p);
    }
    raf = requestAnimationFrame(tick);
  }

  function start() {
    if (!raf) raf = requestAnimationFrame(tick);
  }

  window.addEventListener('resize', resize);
  resize();
  start();

  // Public API
  window.PetalFX = {
    /** Burst `count` petals in from the top, used on landing load + letter open */
    burst(count = 18) {
      for (let i = 0; i < count; i++) petals.push(makePetal(true));
    },
    /** Maintain a light ambient drift of petals (called once) */
    ambient(targetCount = 10) {
      setInterval(() => {
        if (petals.length < targetCount) petals.push(makePetal(false));
      }, 1800);
    }
  };
})();
