/**
 * Card swap animation for the Campus page.
 * Vanilla JavaScript port of the CardSwap React component, using GSAP.
 * Cards cycle automatically, and can also be swiped or tapped on touch screens.
 */
(function () {
  function CardSwap(container, options) {
    var o = Object.assign({
      cardDistance: 40,
      verticalDistance: 40,
      delay: 3000,
      pauseOnHover: true,
      skewAmount: 4,
      easing: 'elastic'
    }, options || {});

    var cards = Array.prototype.slice.call(container.querySelectorAll('.swap-card'));
    if (cards.length < 2) return;

    var cfg = o.easing === 'elastic'
      ? { ease: 'elastic.out(0.6,0.9)', dur: 2, overlap: 0.9, returnDelay: 0.05 }
      : { ease: 'power1.inOut', dur: 0.8, overlap: 0.45, returnDelay: 0.2 };

    var total = cards.length;
    var order = cards.map(function (_, i) { return i; });
    var tl = null;
    var timer = null;

    // Stop the browser from using horizontal drags for scrolling, so swipes reach this script.
    // Vertical drags still scroll the page.
    container.style.touchAction = 'pan-y';

    function slot(i) {
      return {
        x: i * o.cardDistance,
        y: -i * o.verticalDistance,
        z: -i * o.cardDistance * 1.5,
        zIndex: total - i
      };
    }

    function place(el, s) {
      gsap.set(el, {
        x: s.x, y: s.y, z: s.z,
        xPercent: -50, yPercent: -50,
        skewY: o.skewAmount,
        transformOrigin: 'center center',
        zIndex: s.zIndex,
        force3D: true
      });
    }

    cards.forEach(function (el, i) { place(el, slot(i)); });

    function swap() {
      if (order.length < 2) return;
      var front = order[0];
      var rest = order.slice(1);
      var elFront = cards[front];

      tl = gsap.timeline();

      tl.to(elFront, { y: '+=500', duration: cfg.dur, ease: cfg.ease });
      tl.addLabel('promote', '-=' + (cfg.dur * cfg.overlap));

      rest.forEach(function (idx, i) {
        var el = cards[idx];
        var s = slot(i);
        tl.set(el, { zIndex: s.zIndex }, 'promote');
        tl.to(el, {
          x: s.x, y: s.y, z: s.z,
          duration: cfg.dur,
          ease: cfg.ease
        }, 'promote+=' + (i * 0.15));
      });

      var back = slot(total - 1);
      tl.addLabel('return', 'promote+=' + (cfg.dur * cfg.returnDelay));
      tl.call(function () { gsap.set(elFront, { zIndex: back.zIndex }); }, null, 'return');
      tl.to(elFront, { x: back.x, y: back.y, z: back.z, duration: cfg.dur, ease: cfg.ease }, 'return');
      tl.call(function () { order = rest.concat([front]); });
    }

    // Respect visitors who have asked for less motion (automatic cycling only).
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    function start() {
      clearInterval(timer);
      if (!reduceMotion) timer = setInterval(swap, o.delay);
    }

    // Used by swipes and taps: move to the next photo, then restart the timer
    // so the automatic swap doesn't fire straight after.
    function advance() {
      if (tl && tl.isActive()) return;
      swap();
      start();
    }

    start();

    if (o.pauseOnHover) {
      container.addEventListener('mouseenter', function () {
        if (tl) tl.pause();
        clearInterval(timer);
      });
      container.addEventListener('mouseleave', function () {
        if (tl) tl.play();
        start();
      });
    }

    // Swipe left or right, or tap a card, to move to the next photo.
    var sx = 0, sy = 0, tracking = false;

    container.addEventListener('pointerdown', function (e) {
      sx = e.clientX;
      sy = e.clientY;
      tracking = true;
    });

    container.addEventListener('pointercancel', function () {
      tracking = false;
    });

    container.addEventListener('pointerup', function (e) {
      if (!tracking) return;
      tracking = false;
      var dx = e.clientX - sx;
      var dy = e.clientY - sy;
      var isSwipe = Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy);
      var isTap = Math.abs(dx) < 10 && Math.abs(dy) < 10;
      if (isSwipe || isTap) advance();
    });
  }

  // Builds the cards from a list of photos and starts the animation.
  // photos: [{ src: 'https://...', caption: 'Kreedo Learning Lab' }, ...]
  window.mountCampusSwap = function (photos) {
    var stage = document.getElementById('campus-photos');
    if (!stage || !photos || photos.length === 0) return;

    stage.innerHTML = '';
    var inner = document.createElement('div');
    inner.className = 'swap-inner';

    photos.forEach(function (p) {
      var card = document.createElement('figure');
      card.className = 'swap-card';
      card.style.margin = '0';

      var img = document.createElement('img');
      img.src = p.src;
      img.alt = p.caption || 'Coral Montessori campus';
      img.loading = 'lazy';
      card.appendChild(img);

      if (p.caption) {
        var cap = document.createElement('figcaption');
        cap.textContent = p.caption;
        card.appendChild(cap);
      }
      inner.appendChild(card);
    });

    stage.appendChild(inner);
    new CardSwap(inner, { delay: 3000, cardDistance: 40, verticalDistance: 40, skewAmount: 4 });
  };
})();
