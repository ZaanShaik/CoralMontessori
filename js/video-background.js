/**
 * Home page background: one drone video behind the whole page.
 * Desktop: an all-intra MP4 whose currentTime follows the page scroll (eased).
 * Phones, reduced motion, data saver, slow connections: no scrubbing.
 *   - small muted looping MP4 (phones / slow), or just the poster (reduced motion / data saver).
 * The poster shows immediately and is the fallback if the video fails.
 */
(function () {
  if (document.body.dataset.page !== 'home') return;

  var c = navigator.connection || {};
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var stillOnly = reduceMotion || c.saveData === true;
  var slow = /^(slow-2g|2g|3g)$/.test(c.effectiveType || '');
  var lite = window.innerWidth < 700 || slow;

  var v = document.createElement('video');
  v.id = 'bg-video';
  v.setAttribute('aria-hidden', 'true');
  v.poster = 'assets/drone-poster.jpg';
  v.muted = true; v.defaultMuted = true;
  v.setAttribute('playsinline', ''); v.setAttribute('muted', '');
  v.preload = stillOnly ? 'none' : 'auto';
  document.body.insertBefore(v, document.body.firstChild);
  if (stillOnly) return;                       // poster only

  v.addEventListener('error', function () { v.removeAttribute('src'); v.load(); }); // poster stays

  if (lite) {
    v.loop = true; v.autoplay = true;
    v.src = 'assets/drone-loop.mp4';
    var p = v.play(); if (p && p.catch) p.catch(function () {});
    return;
  }

  v.src = 'assets/drone-scrub.mp4';
  var cur = 0, target = 0, running = false;

  function progress() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    return max <= 0 ? 0 : Math.min(Math.max(window.scrollY / max, 0), 1);
  }
  function tick() {
    var d = v.duration;
    if (d && isFinite(d)) {
      target = progress() * (d - 0.05);
      cur += (target - cur) * 0.15;                          // ease toward the scroll position
      // Only seek when the last seek finished and the move is at least ~half a frame (1/48 s).
      if (!v.seeking && Math.abs(cur - v.currentTime) > 1 / 48) v.currentTime = cur;
    }
    if (v.seeking || Math.abs(target - cur) > 1 / 96) requestAnimationFrame(tick); else running = false;
  }
  function kick() { if (!running) { running = true; requestAnimationFrame(tick); } }

  v.addEventListener('loadedmetadata', kick);
  window.addEventListener('scroll', kick, { passive: true });
  window.addEventListener('resize', kick);
})();
