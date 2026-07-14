/* ====================================================================
   js/special.js
   Renders GARDEN_DATA as clickable flower hotspots scattered across
   the .garden field. Clicking a flower reveals its hidden note in the
   popup, marks the flower "found", and updates the progress counter.
==================================================================== */
(function () {
  const garden = document.getElementById('garden');
  const progressEl = document.getElementById('gardenProgress');
  const popup = document.getElementById('notePopup');
  const noteText = document.getElementById('noteText');
  const noteClose = document.getElementById('noteClose');
  if (!garden) return;

  let foundCount = 0;
  const total = GARDEN_DATA.length;

  function updateProgress() {
    progressEl.textContent = `${foundCount} / ${total} secrets found`;
  }
  updateProgress();

  GARDEN_DATA.forEach((spot, i) => {
    const btn = document.createElement('button');
    btn.className = 'flower-spot';
    btn.style.left = spot.x + '%';
    btn.style.top = spot.y + '%';
    btn.style.setProperty('--bob-delay', (spot.delay || 0) + 's');
    btn.style.setProperty('--r', (i % 2 ? -6 : 6) + 'deg');
    btn.textContent = spot.emoji;
    btn.setAttribute('aria-label', 'Click to reveal a hidden note');

    btn.addEventListener('click', () => {
      if (!btn.classList.contains('is-found')) {
        btn.classList.add('is-found');
        foundCount++;
        updateProgress();
      }
      openNote(spot.note);
    });

    garden.appendChild(btn);
  });

  function openNote(text) {
    noteText.textContent = text;
    popup.classList.add('is-open');
  }
  function closeNote() {
    popup.classList.remove('is-open');
  }
  noteClose.addEventListener('click', closeNote);
  popup.addEventListener('click', (e) => { if (e.target === popup) closeNote(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeNote(); });
})();
