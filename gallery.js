/* ====================================================================
   js/gallery.js
   Renders GALLERY_DATA into the masonry grid, wires up heart-reaction
   bursts on each item, and drives a full lightbox viewer with
   prev/next navigation and its own heart reaction.
==================================================================== */
(function () {
  const grid = document.getElementById('masonryGrid');
  const lightbox = document.getElementById('lightbox');
  const stage = document.getElementById('lightboxStage');
  const closeBtn = document.getElementById('lightboxClose');
  const prevBtn = document.getElementById('lightboxPrev');
  const nextBtn = document.getElementById('lightboxNext');
  const heartBtn = document.getElementById('lightboxHeart');
  if (!grid) return;

  let activeIndex = 0;
  const likedSet = new Set();

  function mediaMarkup(item, forLightbox) {
    const attrs = forLightbox ? 'controls autoplay loop' : 'muted loop playsinline preload="metadata"';
    if (item.type === 'video') {
      return `<video src="${item.src}" ${attrs}></video>`;
    }
    return `<img src="${item.src}" alt="${item.caption || ''}" ${forLightbox ? '' : 'loading="lazy"'}>`;
  }

  /* ---- Build masonry grid ----------------------------------------------*/
  GALLERY_DATA.forEach((item, i) => {
    const cell = document.createElement('div');
    cell.className = 'masonry-item reveal';
    cell.innerHTML = `
      ${mediaMarkup(item, false)}
      <button class="heart-react" aria-label="React with a heart" data-idx="${i}">🤍</button>
      <div class="masonry-item__overlay"><span class="masonry-item__cap">${item.caption || ''}</span></div>
    `;
    cell.addEventListener('click', (e) => {
      if (e.target.closest('.heart-react')) return; // heart click shouldn't open lightbox
      openLightbox(i);
    });
    grid.appendChild(cell);
  });

  // Hover-to-play videos in the grid (desktop convenience)
  grid.querySelectorAll('video').forEach((v) => {
    v.addEventListener('mouseenter', () => v.play());
    v.addEventListener('mouseleave', () => v.pause());
  });

  // Lazy <img> fade-in
  grid.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    if (img.complete) img.classList.add('loaded');
    else img.addEventListener('load', () => img.classList.add('loaded'));
  });

  /* ---- Heart reaction burst ---------------------------------------------*/
  grid.addEventListener('click', (e) => {
    const btn = e.target.closest('.heart-react');
    if (!btn) return;
    const idx = btn.dataset.idx;
    toggleLike(btn, idx);
    spawnHeartParticles(btn);
  });

  function toggleLike(btn, idx) {
    if (likedSet.has(idx)) {
      likedSet.delete(idx);
      btn.classList.remove('is-liked');
      btn.textContent = '🤍';
    } else {
      likedSet.add(idx);
      btn.classList.add('is-liked', 'heart-pop');
      btn.textContent = '💗';
      setTimeout(() => btn.classList.remove('heart-pop'), 450);
    }
  }

  function spawnHeartParticles(anchor) {
    const rect = anchor.getBoundingClientRect();
    for (let i = 0; i < 5; i++) {
      const p = document.createElement('span');
      p.className = 'heart-particle';
      p.textContent = '💕';
      p.style.left = (rect.left + rect.width / 2 + (Math.random() * 30 - 15)) + 'px';
      p.style.top = (rect.top + rect.height / 2) + 'px';
      p.style.position = 'fixed';
      p.style.animationDelay = (i * 0.06) + 's';
      document.body.appendChild(p);
      setTimeout(() => p.remove(), 1100);
    }
  }

  /* ---- Lightbox -----------------------------------------------------------*/
  function openLightbox(i) {
    activeIndex = i;
    renderLightbox();
    lightbox.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lightbox.classList.remove('is-open');
    document.body.style.overflow = '';
    stage.innerHTML = '';
  }
  function renderLightbox() {
    const item = GALLERY_DATA[activeIndex];
    stage.innerHTML = mediaMarkup(item, true);
    heartBtn.textContent = likedSet.has(String(activeIndex)) ? '💗' : '🤍';
  }
  function step(delta) {
    activeIndex = (activeIndex + delta + GALLERY_DATA.length) % GALLERY_DATA.length;
    renderLightbox();
  }

  closeBtn.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', (e) => { if (e.target === lightbox) closeLightbox(); });
  prevBtn.addEventListener('click', () => step(-1));
  nextBtn.addEventListener('click', () => step(1));
  heartBtn.addEventListener('click', () => {
    const idx = String(activeIndex);
    if (likedSet.has(idx)) { likedSet.delete(idx); heartBtn.textContent = '🤍'; }
    else { likedSet.add(idx); heartBtn.textContent = '💗'; heartBtn.classList.add('heart-pop'); setTimeout(() => heartBtn.classList.remove('heart-pop'), 450); }
    // keep the grid's own heart icon in sync
    const gridHeart = grid.querySelector(`.heart-react[data-idx="${idx}"]`);
    if (gridHeart) {
      gridHeart.textContent = likedSet.has(idx) ? '💗' : '🤍';
      gridHeart.classList.toggle('is-liked', likedSet.has(idx));
    }
  });
  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  });
})();
