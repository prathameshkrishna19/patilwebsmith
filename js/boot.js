/* Runs in <head> before first paint: decides which opening animation to show. */
(function () {
  var root = document.documentElement;
  if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var seen = false;
  try { seen = sessionStorage.getItem('pw-intro') === '1'; } catch (e) {}
  root.classList.add('js', seen ? 'curtain-in' : 'preload');
  /* safety net: never leave the page covered if something fails */
  setTimeout(function () {
    if (!window.PW_STARTED) { root.classList.remove('preload', 'curtain-in'); root.classList.add('ready'); }
  }, 6000);
})();
