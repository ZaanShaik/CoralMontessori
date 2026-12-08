/**
 * Scroll-linked image sequence for the Coral Montessori site.
 * A tall section scrolls past; a sticky canvas shows the matching frame
 * of the drone clip for how far the visitor has scrolled through it.
 * Mark the section with data-scroll-frames and include a <canvas> inside.
 */
(function () {
  var FRAME_COUNT = 240;             // number of frames in /frames
  var FRAME_PATH = 'frames/frame-';  // folder and filename prefix
  var PAD = 3;                       // frame-001.jpg has 3 digits
  var PARALLEL = 4;                  // frames downloaded at the same time

  function frameUrl(i) {
    return FRAME_PATH + String(i + 1).padStart(PAD, '0') + '.jpg';
  }

  function setup(section) {
    var canvas = section.querySelector('canvas');
    if (!canvas) return;
    var ctx = canvas.getContext('2d');
    var frames = new Array(FRAME_COUNT);
    var shownIndex = -1;
    var ticking = false;
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Draw a frame, scaled to fill the canvas (like object-fit: cover).
    // If that frame hasn't downloaded yet, show the nearest earlier one.
    function drawFrame(index) {
      var img = null;
      for (var k = index; k >= 0; k--) {
        if (frames[k]) { img = frames[k]; break; }
      }
      if (!img) return;
      var cw = canvas.width, ch = canvas.height;
      var scale = Math.max(cw / img.width, ch / img.height);
      var w = img.width * scale, h = img.height * scale;
      ctx.clearRect(0, 0, cw, ch);
      ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
      shownIndex = index;
    }

    // Which frame matches the current scroll position (0 to FRAME_COUNT - 1).
    function frameForScroll() {
      var rect = section.getBoundingClientRect();
      var scrollable = section.offsetHeight - window.innerHeight;
      if (scrollable <= 0) return 0;
      var progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);
      return Math.round(progress * (FRAME_COUNT - 1));
    }

    function sizeCanvas() {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var r = canvas.getBoundingClientRect();
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
      drawFrame(shownIndex < 0 ? 0 : shownIndex);
    }

    function onScroll() {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        ticking = false;
        var idx = frameForScroll();
        if (idx !== shownIndex) drawFrame(idx);
      });
    }

    // Download one frame. When it arrives, redraw if it's the one being shown.
    function loadFrame(i) {
      return new Promise(function (resolve) {
        var img = new Image();
        img.onload = function () {
          frames[i] = img;
          if (i === frameForScroll() || shownIndex < 0) drawFrame(frameForScroll());
          resolve();
        };
        img.onerror = function () { resolve(); };
        img.src = frameUrl(i);
      });
    }

    // Download in small groups, starting from the first frame.
    function loadAll() {
      var next = 0;
      function worker() {
        if (next >= FRAME_COUNT) return Promise.resolve();
        var i = next++;
        return loadFrame(i).then(worker);
      }
      var workers = [];
      for (var w = 0; w < PARALLEL; w++) workers.push(worker());
      return Promise.all(workers);
    }

    sizeCanvas();
    window.addEventListener('resize', sizeCanvas);

    if (reduceMotion) {
      // Visitors who prefer less motion get one still image: the final frame.
      loadFrame(FRAME_COUNT - 1).then(function () { drawFrame(FRAME_COUNT - 1); });
      return;
    }

    loadAll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  document.addEventListener('DOMContentLoaded', function () {
    var sections = document.querySelectorAll('[data-scroll-frames]');
    for (var s = 0; s < sections.length; s++) setup(sections[s]);
  });
})();
