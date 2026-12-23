/* Scroll progress line, hero depth parallax and staggered 3D reveal. */
(function () {
  'use strict';
  if (!document.documentElement.classList.contains('js')) return;

  var line = document.createElement('div');
  line.className = 'progress'; line.setAttribute('aria-hidden', 'true');
  document.body.appendChild(line);

  var hero = document.querySelector('.hero-section');
  var body = hero && hero.querySelector('.hero-body');
  var video = hero && hero.querySelector('.hero-video');
  var queued = false;
  function update() {
    queued = false;
    var y = window.scrollY, max = document.documentElement.scrollHeight - window.innerHeight;
    line.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    if (hero && y < hero.offsetHeight) {
      var p = y / hero.offsetHeight;
      body.style.transform = 'translate3d(0,' + (y * 0.25) + 'px,' + (-p * 160) + 'px)';
      body.style.opacity = String(1 - p * 1.1);
      video.style.translate = '0 ' + (y * 0.18) + 'px';
    }
  }
  window.addEventListener('scroll', function () {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();
