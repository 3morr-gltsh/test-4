/* ====================================================================
   js/letters.js
   ────────────────────────────────────────────────────────────────
   Renders the envelope grid from LETTERS_DATA, and drives the full-
   screen letter overlay: opening, closing, mood-specific decoration
   (snow speed, candle glow, polaroids, stars), music crossfade, and
   prev/next navigation between letters.
==================================================================== */
(function () {
  const grid = document.getElementById('envelopeGrid');
  const overlay = document.getElementById('letterOverlay');
  const paper = document.getElementById('letterPaper');
  const deco = document.getElementById('letterDeco');
  const kickerEl = document.getElementById('letterKicker');
  const headingEl = document.getElementById('letterHeading');
  const bodyEl = document.getElementById('letterBody');
  const signEl = document.getElementById('letterSign');
  const closeBtn = document.getElementById('letterClose');
  const prevBtn = document.getElementById('letterPrev');
  const nextBtn = document.getElementById('letterNext');
  const dotsWrap = document.getElementById('letterDots');
  const fxCanvas = document.getElementById('letterFxCanvas');
  if (!grid || !overlay) return;

  let activeIndex = -1;
  let fxRAF = null;

  /* ---- Build the envelope grid ---------------------------------------- */
  LETTERS_DATA.forEach((letter, i) => {
    const env = document.createElement('button');
    env.className = 'envelope';
    env.setAttribute('aria-label', `Open letter: ${letter.envelopeTitle}`);
    env.innerHTML = `
      <span class="envelope__body">
        <span class="envelope__flap"></span>
        <span class="envelope__seal wax-seal">${i + 1}</span>
        <span class="envelope__label">
          <span class="envelope__num">letter no. ${i + 1}</span>
          <span class="envelope__title">${letter.envelopeTitle}</span>
        </span>
      </span>
    `;
    env.addEventListener('click', () => openLetter(i));
    grid.appendChild(env);
  });

  /* ---- Build nav dots ---------------------------------------------------*/
  LETTERS_DATA.forEach((_, i) => {
    const dot = document.createElement('span');
    dot.addEventListener('click', () => openLetter(i));
    dotsWrap.appendChild(dot);
  });

  function updateDots() {
    [...dotsWrap.children].forEach((d, i) => d.classList.toggle('is-active', i === activeIndex));
  }

  /* ---- Per-mood decoration builders -------------------------------------
     Each function paints into `deco` (the .letter-deco layer) and/or
     drives the small letter-local canvas (fxCanvas) for that letter's
     unique animation. Returns a cleanup function. */
  const moodDecorators = {
    'pink-snow': () => {
      // Slow, soft snowfall — handled by globally-running SnowFX, just slow it
      window.SnowFX && window.SnowFX.setSpeed(0.4);
      window.PetalFX && window.PetalFX.burst(10);
      return () => window.SnowFX && window.SnowFX.setSpeed(1);
    },
    'beige-rose': () => {
      // Floating memory polaroids drifting gently in the side margins,
      // clear of the centered paper card so they never cover the text.
      const imgs = ['love-for-you-kitty.jpg', 'hello-kitty-dance.jpg', 'kittens-picnic.gif'];
      const positions = [
        { left: '3%', top: '12%', r: -7 },
        { right: '4%', top: '18%', r: 6 },
        { left: '5%', bottom: '10%', r: 5 }
      ];
      imgs.forEach((src, i) => {
        const p = document.createElement('div');
        p.className = 'scrap-polaroid float-bob';
        const pos = positions[i];
        const cssPos = Object.entries(pos).filter(([k]) => k !== 'r').map(([k, v]) => `${k}:${v}`).join(';');
        p.style.cssText = `${cssPos}; --r:${pos.r}deg; opacity:.9;`;
        p.innerHTML = `<img src="${src}" alt="" loading="lazy">`;
        deco.appendChild(p);
      });
      window.PetalFX && window.PetalFX.burst(8);
      return () => { deco.innerHTML = ''; };
    },
    'candle-red': () => {
      // Two flickering candle-glow blobs
      const glow1 = document.createElement('div');
      glow1.className = 'candle-glow';
      glow1.style.cssText = 'left:8%; bottom:6%;';
      const glow2 = document.createElement('div');
      glow2.className = 'candle-glow';
      glow2.style.cssText = 'right:6%; top:10%; animation-delay:1.2s;';
      deco.appendChild(glow1);
      deco.appendChild(glow2);
      window.SnowFX && window.SnowFX.setSpeed(0);
      return () => { deco.innerHTML = ''; window.SnowFX && window.SnowFX.setSpeed(1); };
    },
    'scrapbook': () => {
      // Polaroids scattered in the far corners, well clear of the
      // centered paper card so nothing overlaps the letter text.
      const imgs = ['hello-kitty.gif', 'love-for-you-kitty.jpg', 'kittens-picnic.gif', 'hello-kitty-dance.jpg'];
      const positions = [
        { left: '2%', top: '8%', r: -10 },
        { right: '2%', top: '10%', r: 8 },
        { left: '2%', bottom: '8%', r: 6 },
        { right: '2%', bottom: '6%', r: -7 }
      ];
      imgs.forEach((src, i) => {
        const p = document.createElement('div');
        p.className = 'scrap-polaroid';
        const pos = positions[i];
        const cssPos = Object.entries(pos).filter(([k]) => k !== 'r').map(([k, v]) => `${k}:${v}`).join(';');
        p.style.cssText = `${cssPos}; transform: rotate(${pos.r}deg);`;
        p.innerHTML = `<img src="${src}" alt="" loading="lazy">`;
        deco.appendChild(p);
      });
      window.SnowFX && window.SnowFX.setSpeed(0);
      return () => { deco.innerHTML = ''; window.SnowFX && window.SnowFX.setSpeed(1); };
    },
    'night-sky': () => {
      // Twinkling stars scattered via the fx canvas-less DOM stars (cheap + crisp)
      const starCount = 50;
      const frag = document.createDocumentFragment();
      for (let i = 0; i < starCount; i++) {
        const s = document.createElement('span');
        s.className = 'star';
        const size = Math.random() * 2.4 + 1;
        s.style.cssText = `width:${size}px;height:${size}px;left:${Math.random() * 100}%;top:${Math.random() * 100}%;animation-delay:${Math.random() * 3}s;`;
        frag.appendChild(s);
      }
      deco.appendChild(frag);
      window.SnowFX && window.SnowFX.setSpeed(0.6);
      return () => { deco.innerHTML = ''; window.SnowFX && window.SnowFX.setSpeed(1); };
    }
  };
  let activeCleanup = null;

  /* ---- Open / render a letter -------------------------------------------*/
  function openLetter(index) {
    const letter = LETTERS_DATA[index];
    if (!letter) return;
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    deco.innerHTML = '';

    // Only snapshot the currently-playing track the moment the overlay
    // transitions from fully closed to open — NOT on every prev/next
    // click while already inside the letters experience. This is what
    // lets closing the overlay later restore the original (main theme)
    // track instead of whichever letter song happened to play last.
    const wasClosed = !overlay.classList.contains('is-open');
    if (wasClosed) {
      window.AudioFX && window.AudioFX.snapshotCurrent();
    }

    activeIndex = index;
    overlay.dataset.mood = letter.mood;
    kickerEl.textContent = letter.kicker;
    headingEl.textContent = letter.heading;
    signEl.textContent = letter.sign;
    bodyEl.innerHTML = letter.body
      .split(/\n\s*\n/)
      .map((para) => `<p>${para.trim()}</p>`)
      .join('');

    if (moodDecorators[letter.mood]) {
      activeCleanup = moodDecorators[letter.mood]();
    }

    overlay.classList.add('is-open');
    document.body.style.overflow = 'hidden';
    paper.scrollTop = 0;
    updateDots();

    // Crossfade music to this letter's own song (fades out whatever
    // is currently playing, fades the new one in).
    if (letter.song) {
      window.AudioFX && window.AudioFX.crossfadeTo(
        { src: letter.song, label: letter.songLabel || 'a song for this letter' }
      );
    }
  }

  function closeLetter() {
    overlay.classList.remove('is-open');
    document.body.style.overflow = '';
    if (activeCleanup) { activeCleanup(); activeCleanup = null; }
    window.AudioFX && window.AudioFX.resumePrevious();
  }

  closeBtn.addEventListener('click', closeLetter);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeLetter(); });
  document.addEventListener('keydown', (e) => {
    if (!overlay.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLetter();
    if (e.key === 'ArrowRight') openLetter((activeIndex + 1) % LETTERS_DATA.length);
    if (e.key === 'ArrowLeft') openLetter((activeIndex - 1 + LETTERS_DATA.length) % LETTERS_DATA.length);
  });

  prevBtn.addEventListener('click', () => openLetter((activeIndex - 1 + LETTERS_DATA.length) % LETTERS_DATA.length));
  nextBtn.addEventListener('click', () => openLetter((activeIndex + 1) % LETTERS_DATA.length));
})();
