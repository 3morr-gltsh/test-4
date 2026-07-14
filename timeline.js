/* ====================================================================
   js/timeline.js
   Renders TIMELINE_DATA (js/data.js) into .timeline-track as a series
   of .memory-card elements. Detects image vs video automatically from
   the file extension so the same data shape works for either.
==================================================================== */
(function () {
  const track = document.getElementById('timelineTrack');
  if (!track) return;

  const VIDEO_EXT = /\.(mp4|webm|mov)$/i;

  function mediaTag(src, alt) {
    if (VIDEO_EXT.test(src)) {
      // preload="metadata" shows the first frame immediately (cinematic),
      // without downloading the whole clip up front. ontouchstart gives
      // mobile visitors a tap-to-play fallback since hover doesn't exist
      // on touch devices.
      return `<video src="${src}" muted loop playsinline preload="metadata"
                onmouseenter="this.play()" onmouseleave="this.pause()"
                ontouchstart="this.paused ? this.play() : this.pause()"></video>`;
    }
    return `<img src="${src}" alt="${alt}" loading="lazy">`;
  }

  TIMELINE_DATA.forEach((memory, i) => {
    const card = document.createElement('article');
    card.className = 'memory-card reveal';
    card.innerHTML = `
      <div class="memory-card__inner">
        <span class="memory-card__petal float-bob" style="left:${10 + (i % 3) * 30}%; top:-10px; --r:${i % 2 ? -8 : 8}deg;">${memory.petal || '🌸'}</span>
        <div class="memory-card__media">${mediaTag(memory.media, memory.title)}</div>
        ${memory.date ? `<span class="memory-card__date">${memory.date}</span>` : ''}
        <h3 class="memory-card__title">${memory.title}</h3>
        <p class="memory-card__text">${memory.text}</p>
      </div>
    `;
    track.appendChild(card);
  });

  // Lazy-loaded <img> fade-in once loaded
  track.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    if (img.complete) img.classList.add('loaded');
    else img.addEventListener('load', () => img.classList.add('loaded'));
  });
})();
