/* Real customer reviews only. Add one like this, with the customer's permission:
   { name: 'Customer name', business: 'Business name, city', stars: 5, text: 'Their words' },  */
window.PW_REVIEWS = [
];
(function () {
  'use strict';
  var list = document.getElementById('reviewList'), form = document.getElementById('reviewForm');
  if (list) window.PW_REVIEWS.forEach(function (r) {
    var card = document.createElement('figure'); card.className = 'glass-card review';
    var add = function (tag, cls, text) { var el = document.createElement(tag); el.className = cls; el.textContent = text; card.appendChild(el); };
    add('div', 'stars', '★★★★★'.slice(0, r.stars));
    add('blockquote', '', r.text);
    add('figcaption', '', r.name + (r.business ? ', ' + r.business : ''));
    list.appendChild(card);
  });
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var status = document.getElementById('reviewStatus'), btn = form.querySelector('[type=submit]');
    btn.disabled = true; status.textContent = 'Sending...';
    fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
      .then(function (r) { return r.json(); })
      .then(function (d) { if (String(d.success) !== 'true') throw new Error(); status.textContent = 'Thank you for your review.'; form.reset(); })
      .catch(function () { status.textContent = 'Could not send. Please try again or WhatsApp us.'; })
      .then(function () { btn.disabled = false; });
  });
})();
