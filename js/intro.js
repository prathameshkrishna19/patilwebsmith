/* Counter preloader -> logo cutout reveal (first visit), curtain reveal (page changes). */
(function () {
  'use strict';
  var root = document.documentElement;
  if (!root.classList.contains('js')) return;
  window.PW_STARTED = true;

  var script = document.currentScript || document.querySelector('script[src$="intro.js"]');
  var base = script.src.replace(/js\/intro\.js.*$/, '');
  var LOGO = base + 'images/logo-light.svg';
  var FOCUS_X = 0.093, FOCUS_Y = 0.241, FOCUS_R = 0.078; /* solid point of the logo, used as zoom centre */

  function el(tag, cls, html) {
    var e = document.createElement(tag); e.className = cls; if (html) e.innerHTML = html; return e;
  }
  function ready() { root.classList.add('ready'); }

  /* ---------- curtain ---------- */
  var curtain = el('div', 'curtain', '<i></i><i></i>');
  curtain.setAttribute('aria-hidden', 'true');
  document.body.appendChild(curtain);

  function openCurtain() {
    curtain.className = 'curtain closed';
    root.classList.remove('curtain-in');
    curtain.offsetHeight; /* apply the closed state before animating */
    curtain.className = 'curtain opening';
    setTimeout(ready, 250);
    setTimeout(function () { curtain.className = 'curtain'; }, 1100);
  }

  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a || a.target === '_blank' || a.hasAttribute('download')) return;
    var url = new URL(a.href, location.href);
    if (url.protocol !== location.protocol || url.host !== location.host) return;
    if (url.pathname === location.pathname && url.search === location.search) return;
    e.preventDefault();
    curtain.className = 'curtain closing';
    setTimeout(function () { location.href = url.href; }, 620);
  });
  /* back / forward cache: remove the curtain again */
  window.addEventListener('pageshow', function (e) { if (e.persisted) { curtain.className = 'curtain'; ready(); } });

  if (!root.classList.contains('preload')) { openCurtain(); return; }

  /* ---------- counter preloader ---------- */
  var box = el('div', 'intro',
    '<canvas></canvas><div class="intro-ui"><div class="intro-logo"><img alt="" src="' + LOGO + '"><span>PatilWebsmith</span></div>' +
    '<div class="intro-bar"><b></b></div><div class="intro-count">00</div></div>');
  box.setAttribute('aria-hidden', 'true');
  document.body.appendChild(box);
  var canvas = box.querySelector('canvas'), ctx = canvas.getContext('2d');
  var ui = box.querySelector('.intro-ui'), count = box.querySelector('.intro-count'), bar = box.querySelector('b');
  var W, H, dpr;
  function size() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = window.innerWidth; H = window.innerHeight;
    canvas.width = W * dpr; canvas.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.fillStyle = '#002b42'; ctx.fillRect(0, 0, W, H);
  }
  size();
  root.classList.remove('preload');

  var mask = new Image(); mask.src = LOGO;
  var loaded = document.readyState === 'complete';
  window.addEventListener('load', function () { loaded = true; });

  var start = performance.now(), MIN = 1600, MAX = 4000, shown = 0;
  function tick(now) {
    var t = now - start;
    var target = Math.min(t / MIN, 1) * 100;
    if (!loaded && t < MAX) target = Math.min(target, 90);
    shown += (target - shown) * 0.18;
    if (target === 100 && shown > 99.4) shown = 100;
    var n = Math.floor(shown);
    count.textContent = (n < 10 ? '0' : '') + n;
    bar.style.transform = 'scaleX(' + shown / 100 + ')';
    if (shown < 100) return requestAnimationFrame(tick);
    ui.classList.add('out');
    setTimeout(cutout, 380);
  }
  requestAnimationFrame(tick);

  /* ---------- logo cutout reveal ---------- */
  function finish() {
    try { sessionStorage.setItem('pw-intro', '1'); } catch (e) {}
    box.remove(); ready();
  }
  function cutout() {
    if (!mask.complete || !mask.naturalWidth) return finish();
    size();
    var w0 = Math.min(W * 0.5, 300), h0 = w0 * mask.naturalHeight / mask.naturalWidth;
    var end = Math.hypot(W, H) / 2 / (FOCUS_R * w0) * 1.25; /* scale at which one stroke covers the screen */
    root.classList.add('from-intro');
    ready(); /* hero circle opens while the logo window grows */
    var t0 = performance.now(), DUR = 1700;
    function frame(now) {
      var p = Math.min((now - t0) / DUR, 1);
      var s = Math.pow(end, p * p);
      var m = Math.min(p * 1.6, 1); m = m * m * (3 - 2 * m);
      var fx = (FOCUS_X - 0.5) * w0, fy = (FOCUS_Y - 0.5) * h0;
      var cx = W / 2 + fx * (1 - m), cy = H / 2 + fy * (1 - m);
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = '#002b42'; ctx.fillRect(0, 0, W, H);
      ctx.globalCompositeOperation = 'destination-out';
      ctx.drawImage(mask, cx - FOCUS_X * w0 * s, cy - FOCUS_Y * h0 * s, w0 * s, h0 * s);
      box.style.opacity = p > 0.82 ? String((1 - p) / 0.18) : '1';
      if (p < 1) requestAnimationFrame(frame); else finish();
    }
    requestAnimationFrame(frame);
  }
})();
