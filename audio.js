/* ====================================================================
   js/audio.js
   ────────────────────────────────────────────────────────────────
   THE MUSIC SYSTEM
   One shared <audio> element is reused for the whole site. This module
   exposes window.AudioFX with methods to:
     - play the main theme (FPMV_PFUDOR.mp3) — autoplays only after
       the visitor's first interaction, per the browser autoplay policy
       and the brief's "autoplay only after interaction" requirement
     - crossfade to a letter's song when an envelope opens
     - fade back to whatever was playing before when a letter closes
     - drive the persistent mini-player (play/pause icon, label, progress)
==================================================================== */
(function () {
  const audio = document.getElementById('bgAudio');
  const toggleBtn = document.getElementById('playerToggle');
  const iconPlay = document.getElementById('iconPlay');
  const iconPause = document.getElementById('iconPause');
  const trackLabel = document.getElementById('playerTrack');
  const progressBar = document.getElementById('playerProgress');

  const MAIN_THEME = { src: 'main_theme.mp3', label: 'FPMV — PFUDOR (our theme)' };

  let currentLabel = '';
  let fadeRAF = null;
  let hasStartedOnce = false;
  // Stack of {src,label} so a closed letter can resume whatever played before it
  let resumeStack = [];

  /** Smoothly ramp audio.volume from its current value to `target` over `ms` */
  function fadeVolume(target, ms, onDone) {
    cancelAnimationFrame(fadeRAF);
    const start = audio.volume;
    const startTime = performance.now();
    function step(now) {
      const t = Math.min(1, (now - startTime) / ms);
      const raw = start + (target - start) * t;
      audio.volume = Math.max(0, Math.min(1, raw));
      if (t < 1) {
        fadeRAF = requestAnimationFrame(step);
      } else if (onDone) {
        onDone();
      }
    }
    fadeRAF = requestAnimationFrame(step);
  }

  /** Load + play a new track, fading the old one out and the new one in */
  function crossfadeTo(track) {
    if (!track || !track.src) return;
    fadeVolume(0, 380, () => {
      audio.src = track.src;
      audio.dataset.src = track.src;
      audio.currentTime = 0;
      audio.volume = 0;
      const playPromise = audio.play();
      if (playPromise) playPromise.catch(() => { /* will resume on next user gesture */ });
      setPlayingUI(true);
      currentLabel = track.label;
      trackLabel.textContent = track.label;
      fadeVolume(0.62, 700);
    });
  }

  /** Snapshot whatever is currently playing, so it can be restored later.
      Called exactly once — when the letter overlay first opens — not on
      every prev/next navigation between letters within that overlay. */
  function snapshotCurrent() {
    if (!currentLabel) return;
    resumeStack.push({ src: audio.dataset.src, label: currentLabel, time: audio.currentTime });
  }

  /** Pop the resume stack — used when a letter overlay closes */
  function resumePrevious() {
    const prev = resumeStack.pop();
    if (!prev) return;
    fadeVolume(0, 380, () => {
      audio.src = prev.src;
      audio.dataset.src = prev.src;
      audio.currentTime = prev.time || 0;
      audio.volume = 0;
      const p = audio.play();
      if (p) p.catch(() => {});
      setPlayingUI(true);
      currentLabel = prev.label;
      trackLabel.textContent = prev.label;
      fadeVolume(0.62, 700);
    });
  }

  function setPlayingUI(isPlaying) {
    iconPlay.style.display = isPlaying ? 'none' : 'block';
    iconPause.style.display = isPlaying ? 'block' : 'none';
  }

  /** First-ever play: called from the landing "Open Your Gift" button */
  function startMainTheme() {
    if (hasStartedOnce) {
      togglePlayback();
      return;
    }
    hasStartedOnce = true;
    audio.src = MAIN_THEME.src;
    audio.dataset.src = MAIN_THEME.src;
    audio.loop = true;
    audio.volume = 0;
    currentLabel = MAIN_THEME.label;
    trackLabel.textContent = MAIN_THEME.label;
    const p = audio.play();
    if (p) p.catch(() => {
      // Autoplay was blocked for some reason; show paused state, the
      // visitor can hit the player's own play button.
      setPlayingUI(false);
    });
    setPlayingUI(true);
    fadeVolume(0.62, 1200);
  }

  function togglePlayback() {
    if (!hasStartedOnce) { startMainTheme(); return; }
    if (audio.paused) {
      const p = audio.play();
      if (p) p.catch(() => {});
      setPlayingUI(true);
    } else {
      audio.pause();
      setPlayingUI(false);
    }
  }

  toggleBtn.addEventListener('click', togglePlayback);

  // ---- Progress bar -----------------------------------------------------
  audio.addEventListener('timeupdate', () => {
    if (!audio.duration) return;
    progressBar.style.width = ((audio.currentTime / audio.duration) * 100) + '%';
  });
  audio.addEventListener('ended', () => {
    // loop is set true for continuous tracks, but guard anyway
    if (!audio.loop) progressBar.style.width = '0%';
  });

  window.AudioFX = {
    startMainTheme,
    togglePlayback,
    crossfadeTo,
    snapshotCurrent,
    resumePrevious,
    get isPlaying() { return !audio.paused; }
  };
})();
