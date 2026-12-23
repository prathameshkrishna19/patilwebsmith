/* Shared behaviour for the three demo sites. */
(function () {
  'use strict';
  var body = document.body;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  var embedded = window.self !== window.top;

  /* counter preloader, then the initials become a window into the page */
  function intro() {
    var box = document.createElement('div'); box.className = 'intro';
    box.innerHTML = '<canvas></canvas><div class="count">0</div>';
    body.appendChild(box);
    var c = box.querySelector('canvas'), x = c.getContext('2d'), n = box.querySelector('.count');
    var W = c.width = innerWidth, H = c.height = innerHeight, mark = body.getAttribute('data-mark');
    var color = getComputedStyle(body).getPropertyValue('--d').trim();
    function paint(s) {
      x.globalCompositeOperation = 'source-over'; x.fillStyle = color; x.fillRect(0, 0, W, H);
      x.font = '500 ' + Math.min(W * 0.3, 200) + 'px Inter, sans-serif';
      x.textAlign = 'center'; x.textBaseline = 'middle';
      if (s === 0) { x.fillStyle = '#fff'; x.fillText(mark, W / 2, H / 2); return; }
      x.globalCompositeOperation = 'destination-out';
      x.save(); x.translate(W / 2, H / 2); x.scale(s, s); x.fillText(mark, 0, 0); x.restore();
    }
    var t0 = performance.now();
    (function count(now) {
      var p = Math.min(((now || t0) - t0) / 1200, 1);
      n.textContent = Math.round(p * 100); paint(0);
      if (p < 1) return requestAnimationFrame(count);
      n.remove(); body.classList.add('go');
      var t1 = performance.now();
      (function cut(now2) {
        var q = Math.max(0, Math.min((now2 - t1) / 1300, 1));
        paint(Math.pow(60, q * q));
        box.style.opacity = q > 0.75 ? (1 - q) * 4 : 1;
        if (q < 1) requestAnimationFrame(cut); else box.remove();
      })(t1);
    })(t0);
  }
  if (!reduce && !embedded) intro();
  $('#replay').addEventListener('click', function () { if (reduce) return; scrollTo(0, 0); body.classList.remove('go'); intro(); });

  /* curtain between sections */
  var curtain = document.createElement('div'); curtain.className = 'curtain'; body.appendChild(curtain);
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      if (reduce) return;
      e.preventDefault(); curtain.classList.remove('run'); curtain.offsetWidth; curtain.classList.add('run');
      setTimeout(function () { $(a.getAttribute('href')).scrollIntoView({ behavior: 'instant', block: 'start' }); }, 520);
    });
  });

  /* 3D carousel */
  var ring = $('.ring'), figs = $$('.ring figure'), step = 360 / (figs.length || 1), turn = 0;
  if (ring) ring.style.setProperty('--a', step + 'deg');
  function spin(d) { if (!ring) return; turn += d; ring.style.transform = 'translateZ(calc(var(--r) * -1)) rotateY(' + (-turn * step) + 'deg)'; }
  $$('[data-turn]').forEach(function (b) { b.addEventListener('click', function () { spin(+b.getAttribute('data-turn')); }); });
  spin(0);
  if (!reduce) setInterval(function () { if (!$('.stage').matches(':hover')) spin(1); }, 3000);

  /* scroll animation */
  var items = $$('.card, .fx, form');
  if ('IntersectionObserver' in window && !reduce) {
    body.classList.add('js');
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    });
    items.forEach(function (el) { io.observe(el); });
    $$('.card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.transform = 'perspective(700px) rotateY(' + ((e.clientX - r.left) / r.width - 0.5) * 12 + 'deg) rotateX(' + (0.5 - (e.clientY - r.top) / r.height) * 12 + 'deg)';
      });
      card.addEventListener('pointerleave', function () { card.style.transform = ''; });
    });
  }

  /* filters, picture zoom, selection */
  $$('[data-filter]').forEach(function (b) {
    b.addEventListener('click', function () {
      var f = b.getAttribute('data-filter');
      $$('[data-filter]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      $$('.card').forEach(function (c) { c.hidden = f !== 'all' && c.getAttribute('data-tag') !== f; });
    });
  });
  var zoom = $('#zoom');
  $$('[data-zoom]').forEach(function (b) {
    b.addEventListener('click', function () { zoom.querySelector('img').src = b.getAttribute('data-zoom'); if (zoom.showModal) zoom.showModal(); });
  });
  zoom.querySelector('button').addEventListener('click', function () { zoom.close(); });

  var picked = [], multi = body.getAttribute('data-multi') === '1';
  $$('[data-item]').forEach(function (b) {
    b.setAttribute('aria-pressed', 'false');
    b.addEventListener('click', function () {
      var on = b.getAttribute('aria-pressed') !== 'true';
      if (!multi) $$('[data-item]').forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', String(on));
      picked = $$('[data-item][aria-pressed="true"]').map(function (x) { return x.getAttribute('data-item'); });
      $('#picked').textContent = picked.length ? 'Selected: ' + picked.join(', ') : 'Nothing selected yet.';
    });
  });

  /* form with date checks and a summary */
  var form = $('#form'), from = form.elements.from, to = form.elements.to;
  var d = new Date(), today = new Date(d - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  if (from) from.min = today;
  if (to) { to.min = today; from.addEventListener('change', function () { to.min = from.value || today; }); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var done = $('#done');
    if (!picked.length) { done.textContent = 'Please select an item above first.'; return; }
    if (to && to.value <= from.value) { done.textContent = 'Check out must be after check in.'; return; }
    done.textContent = 'Thank you, ' + form.elements.name.value + '. ' + picked.join(', ') +
      (from ? ' on ' + from.value : '') + '. This is a demo, so nothing was sent.';
  });
})();
