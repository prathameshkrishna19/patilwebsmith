/* Home page: demo switcher, old/new slider, project planner, website check. */
(function () {
  'use strict';
  var WA = 'https://wa.me/919172497767?text=';
  var $$ = function (s, r) { return [].slice.call((r || document).querySelectorAll(s)); };
  function press(group, btn) { $$('.pill', group).forEach(function (x) { x.setAttribute('aria-pressed', String(x === btn)); }); }

  /* See Your Business Online: preview, device size, feature picker */
  var BIZ = {"hotel": {"demo": "demos/hotel.html", "text": "Show your rooms and collect booking enquiries.", "a": ["Room gallery", "Date and guest selection", "Location map", "WhatsApp enquiry"], "b": ["Booking request list", "Room and photo updates", "Seasonal offers banner", "Guest reviews section"], "name": "Hotel"}, "clinic": {"demo": "demos/clinic.html", "text": "Let patients see services and ask for a time.", "a": ["Services and timings", "Appointment request", "Doctor profiles", "Directions and call button"], "b": ["Appointment list", "Holiday notices", "Patient reminders", "Health tips page"], "name": "Clinic"}, "food": {"demo": "demos/shop.html", "text": "Put your menu online and take orders.", "a": ["Menu with filters", "Order list", "Table reservation", "Delivery or pickup choice"], "b": ["Menu updates", "Order list", "Today special banner", "Customer reviews section"], "name": "Food"}, "fashion": {"demo": "demos/fashion.html", "text": "Display your collection like a showroom.", "a": ["Product catalogue", "Size selection", "Wishlist", "Online payment option"], "b": ["Stock management", "Order tracking", "Discount coupons", "Sales reports"], "name": "Fashion"}, "school": {"demo": "demos/school.html", "text": "Keep parents and students informed.", "a": ["Admission enquiry", "Courses and notices", "Photo gallery", "Parent and student login"], "b": ["Notice board updates", "Admission list", "Attendance and results", "Fee records"], "name": "School"}, "interior": {"demo": "demos/interior.html", "text": "Win clients with your finished work.", "a": ["Project gallery", "Category filter", "Before and after view", "Consultation request"], "b": ["Easy photo uploads", "Enquiry list", "Testimonials section", "Service pages"], "name": "Interior"}, "factory": {"demo": "demos/factory.html", "text": "Show products and receive quote requests.", "a": ["Product catalogue", "Specification sheets", "Quote request", "Certificates page"], "b": ["Product updates", "Lead list", "Dealer enquiries", "Downloadable brochure"], "name": "Manufacturing"}};
  var current = 'hotel', chosen = [];
  var get = function (id) { return document.getElementById(id); };
  function refresh() {
    chosen = $$('.biz-info input:checked').map(function (i) { return i.value; });
    get('featCount').textContent = chosen.length ? chosen.length + ' selected' : 'Tick the features you want.';
    var send = get('featSend');
    send.hidden = !chosen.length;
    send.href = WA + encodeURIComponent('Hello PatilWebsmith. My business: ' + BIZ[current].name + '. Features I want: ' + chosen.join(', ') + '.');
  }
  function fill(box, items) {
    box.textContent = '';
    items.forEach(function (t) {
      var l = document.createElement('label'), i = document.createElement('input'), s = document.createElement('span');
      i.type = 'checkbox'; i.value = t; s.textContent = t; l.appendChild(i); l.appendChild(s); box.appendChild(l);
    });
  }
  $$('[data-biz]').forEach(function (b) {
    b.addEventListener('click', function () {
      current = b.getAttribute('data-biz');
      var d = BIZ[current];
      press(b.parentNode, b);
      get('bizFrame').src = d.demo; get('bizLink').href = d.demo; get('bizText').textContent = d.text;
      fill(get('featA'), d.a); fill(get('featB'), d.b); refresh();
    });
  });
  var info = document.querySelector('.biz-info');
  if (info) info.addEventListener('change', refresh);
  var frame = document.querySelector('.frame'), view = get('bizFrame');
  var WIDTHS = { desktop: 1100, tablet: 768, mobile: 390 };
  function fit() { /* draw the demo at real device width, then scale it into the box */
    var w = WIDTHS[frame.getAttribute('data-size')], k = Math.min(1, frame.clientWidth / w);
    view.style.width = w + 'px'; view.style.height = (400 / k) + 'px'; view.style.transform = 'scale(' + k + ')';
    view.style.marginLeft = Math.max(0, (frame.clientWidth - w * k) / 2) + 'px';
  }
  if (frame) {
    $$('[data-device]').forEach(function (b) {
      b.addEventListener('click', function () {
        press(b.parentNode, b); frame.setAttribute('data-size', b.getAttribute('data-device')); fit();
      });
    });
    window.addEventListener('resize', fit); fit();
  }

  var cmp = document.getElementById('compare');
  if (cmp) cmp.querySelector('input').addEventListener('input', function () { cmp.style.setProperty('--x', this.value + '%'); });

  var rows = $$('.planner fieldset');
  rows.forEach(function (row) {
    $$('.pill', row).forEach(function (b) {
      b.addEventListener('click', function () {
        press(row, b);
        var a = rows.map(function (r) { var p = r.querySelector('[aria-pressed="true"]'); return p && p.textContent; });
        if (a.indexOf(null) > -1) return;
        var msg = 'Hello PatilWebsmith. I need: ' + a[0] + '. My goal: ' + a[1] + '. Start: ' + a[2] + '.';
        document.getElementById('planText').textContent = msg;
        var send = document.getElementById('planSend');
        send.href = WA + encodeURIComponent(msg); send.hidden = false;
      });
    });
  });

  var form = document.getElementById('siteCheck');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var v = document.getElementById('siteUrl').value.trim(), err = document.getElementById('siteErr');
    if (!/^[^\s]+\.[^\s]{2,}$/.test(v)) { err.textContent = 'Enter your website link, for example yourwebsite.com'; return; }
    err.textContent = '';
    window.open(WA + encodeURIComponent('Hello PatilWebsmith, please check my website: ' + v), '_blank', 'noopener');
  });
})();
