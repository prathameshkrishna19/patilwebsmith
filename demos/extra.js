/* The tool and gallery that make each demo different. */
(function () {
  'use strict';
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return [].slice.call(document.querySelectorAll(s)); };
  var on = function (s, ev, fn) { var e = $(s); if (e) e.addEventListener(ev, fn); };
  var kind = document.body.className.split(' ')[0];

  var ANSWERS = {
    'Fever or cough': 'General Medicine, Mon to Sat, 10 am to 1 pm', 'Child care': 'Child Care, Mon, Wed, Fri, 5 pm to 8 pm',
    'Tooth pain': 'Dental, Tue, Thu, Sat, 4 pm to 7 pm', 'Regular checkup': 'Health Checkup, Tue, Thu, Sat, 4 pm to 7 pm',
    'Blush': 'Blush Overshirt selected.', 'Black': 'Black Knit selected.', 'Grey': 'Grey Sweater selected.'
  };
  var TOPS = { Blush: 'style1', Black: 'style2', Grey: 'style3' };
  var MOODS = { Natural: 'transparent', Warm: '#ff9a3c', Cool: '#3c8cff', Evening: '#2a1650' };
  var material = '';
  function planner() { $('#pickOut').textContent = 'Quantity ' + $('#qtyR').value + '. ' + (material ? 'Material: ' + material + '.' : 'Choose a material.'); }

  $$('[data-pick] button').forEach(function (b) {
    b.addEventListener('click', function () {
      [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var v = b.textContent;
      if (kind === 'factory') { material = v; return planner(); }
      if (kind === 'interior') { $('#mood i').style.background = MOODS[v]; $('#pickOut').textContent = v + ' mood selected.'; return; }
      if (kind === 'fashion') $('#topImg').src = 'img/' + TOPS[v] + '.webp';
      $('#pickOut').textContent = ANSWERS[v];
    });
  });

  /* hotel */
  on('#night', 'input', function () {
    var t = this.value / 100;
    $('#daynight img').style.filter = 'brightness(' + (1 - t * 0.6) + ') saturate(' + (1 - t * 0.3) + ') hue-rotate(' + (t * 25) + 'deg)';
  });
  on('#nights', 'input', function () { $('#stay').textContent = this.value + (this.value === '1' ? ' night' : ' nights'); });

  /* food */
  var turn = 0, names = ['Starter Platter', 'Grill Special', 'Garden Bowl', 'Signature Main', 'Noodle Plate', 'Family Meal'];
  on('#spin', 'click', function () {
    var pick = Math.floor(Math.random() * 6);
    turn = Math.ceil(turn / 360) * 360 + 720 - pick * 60;
    $('#wheel').style.setProperty('--turn', turn + 'deg');
    $('#dish').textContent = 'Try the ' + names[pick] + '.';
  });
  $$('[data-q]').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = b.parentNode.querySelector('b');
      n.textContent = Math.max(0, +n.textContent + +b.getAttribute('data-q'));
      var total = $$('.line b').reduce(function (s, x) { return s + +x.textContent; }, 0);
      $('#total').textContent = total ? total + (total === 1 ? ' item' : ' items') + ' in your tray.' : 'Tray is empty.';
    });
  });

  /* fashion: drag the lookbook */
  var film = $('.film'), startX = null, left = 0;
  if (film) {
    film.addEventListener('pointerdown', function (e) { if (e.pointerType !== 'mouse') return; e.preventDefault(); startX = e.clientX; left = film.scrollLeft; });
    addEventListener('pointermove', function (e) { if (startX !== null) film.scrollLeft = left - (e.clientX - startX); });
    addEventListener('pointerup', function () { startX = null; });
  }

  /* school */
  $$('.flip').forEach(function (f) { f.addEventListener('click', function () { f.setAttribute('aria-pressed', String(f.getAttribute('aria-pressed') !== 'true')); }); });
  on('#age', 'input', function () {
    var a = +this.value;
    $('#program').textContent = 'Age ' + a + ': ' + (a < 6 ? 'Nursery and KG' : a < 10 ? 'Classes 1 to 4' : a < 13 ? 'Classes 5 to 7' : 'Classes 8 to 10');
  });

  /* factory */
  on('#qtyR', 'input', planner);
  on('#blue', 'click', function () {
    var is = document.body.classList.toggle('blueprint');
    this.setAttribute('aria-pressed', String(is));
  });

  /* play stage animations when they come into view */
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('play'); io.unobserve(e.target); } });
    }, { threshold: 0.25 });
    $$('.stage').forEach(function (s) { io.observe(s); });
  } else $$('.stage').forEach(function (s) { s.classList.add('play'); });
})();
