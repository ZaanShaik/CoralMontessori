/**
 * Home page background: a scroll-linked drone sequence that runs behind the whole page.
 * The frame shown depends on how far down the page the visitor has scrolled.
 * Phones load every 4th frame (lighter on data); desktop loads all frames.
 */
(function () {
  if (document.body.dataset.page !== 'home') return;

  var FRAME_COUNT = 240;             // frames in /frames (frame-001.jpg to frame-240.jpg)
  var FRAME_PATH = 'frames/frame-';
  var PAD = 3;
  var PARALLEL = 4;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var mobile = window.innerWidth < 700;
  var STEP = mobile ? 4 : 1;         // phones: load every 4th frame so scrolling still moves

  var canvas = document.createElement('canvas');
  canvas.id = 'bg-frames';
  canvas.setAttribute('aria-hidden', 'true');
  document.body.insertBefore(canvas, document.body.firstChild);
  var ctx = canvas.getContext('2d');
  var frames = new Array(FRAME_COUNT);
  var shown = -1;
  var ticking = false;

  function frameUrl(i) { return FRAME_PATH + String(i + 1).padStart(PAD, '0') + '.jpg'; }

  function frameForScroll() {
    var max = document.documentElement.scrollHeight - window.innerHeight;
    if (max <= 0) return 0;
    var p = Math.min(Math.max(window.scrollY / max, 0), 1);
    return Math.round(p * (FRAME_COUNT - 1));
  }

  // Draws the wanted frame, or the nearest loaded frame before it.
  function draw(index) {
    var img = null;
    for (var k = index; k >= 0; k--) { if (frames[k]) { img = frames[k]; break; } }
    if (!img) return;
    var cw = canvas.width, ch = canvas.height;
    var s = Math.max(cw / img.width, ch / img.height);
    var w = img.width * s, h = img.height * s;
    ctx.clearRect(0, 0, cw, ch);
    ctx.drawImage(img, (cw - w) / 2, (ch - h) / 2, w, h);
    shown = index;
  }

  function size() {
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(window.innerWidth * dpr);
    canvas.height = Math.round(window.innerHeight * dpr);
    draw(shown < 0 ? 0 : shown);
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      var i = frameForScroll();
      if (i !== shown) draw(i);
    });
  }

  function loadFrame(i) {
    return new Promise(function (resolve) {
      var img = new Image();
      img.onload = function () {
        frames[i] = img;
        if (i === frameForScroll() || shown < 0) draw(frameForScroll());
        resolve();
      };
      img.onerror = function () { resolve(); };
      img.src = frameUrl(i);
    });
  }

  // Which frame numbers to load: every frame on desktop, every 4th on phones (always including the last).
  function framesToLoad() {
    var list = [];
    for (var i = 0; i < FRAME_COUNT; i += STEP) list.push(i);
    if (list[list.length - 1] !== FRAME_COUNT - 1) list.push(FRAME_COUNT - 1);
    return list;
  }

  function loadAll() {
    var list = framesToLoad();
    var next = 0;
    function worker() {
      if (next >= list.length) return Promise.resolve();
      var i = list[next++];
      return loadFrame(i).then(worker);
    }
    var ws = [];
    for (var w = 0; w < PARALLEL; w++) ws.push(worker());
    return Promise.all(ws);
  }

  size();
  window.addEventListener('resize', size);

  if (reduceMotion) {
    // Visitors who ask for less motion get one still image, the final frame.
    loadFrame(FRAME_COUNT - 1).then(function () { draw(FRAME_COUNT - 1); });
    return;
  }
  loadAll();
  window.addEventListener('scroll', onScroll, { passive: true });
})();
