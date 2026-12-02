/* Warm design for the content pages (About, Contact, guide pages) — Tony, Dec 2, 2026.
   Restyles the existing Squarespace pages (no text changes): cream background, serif headings,
   white form cards, rounded photos and the warm footer used on the homepage.
   Contact: the stock photo is replaced with photos of our own homes.

   PREVIEW ONLY until Tony approves: add ?das-warm-page=1 to a page URL (stays on for the browser tab),
   ?das-warm-page=0 turns it off. To make it live, set LIVE = true. Pages it applies to: PAGES below. */
(function () {
  'use strict';
  var LIVE = false;
  var KEY = 'das-warm-page';
  var PAGES = { '/about': { chips: true }, '/contact': { homesPhoto: true } };
  function path() { return location.pathname.replace(/\/$/, '') || '/'; }
  function flag() {
    try {
      var m = location.search.match(/[?&]das-warm-page=([01])/);
      if (m) { if (m[1] === '1') sessionStorage.setItem(KEY, '1'); else sessionStorage.removeItem(KEY); }
      return LIVE || sessionStorage.getItem(KEY) === '1';
    } catch (e) { return LIVE || /[?&]das-warm-page=1/.test(location.search); }
  }
  function fonts() {
    if (document.getElementById('dwh-fonts')) return;
    var l = document.createElement('link');
    l.id = 'dwh-fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Manrope:wght@400;600;700;800&display=swap';
    document.head.appendChild(l);
  }
  /* Contact: swap the stock photo for four of our homes, linking to the Properties page */
  function homesPhoto() {
    if (!window.DAS || document.querySelector('.dwp-homes')) return;
    var img = document.querySelector('#page section .sqs-image-content img, #page section .fluid-image-container img');
    var box = img && (img.closest('.fluid-image-container') || img.parentNode);
    if (!box) return;
    var order = window.DAS_ORDER || [], homes = DAS.homes.slice().sort(function (a, b) {
      var i = order.indexOf(a.path), j = order.indexOf(b.path); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j);
    }).filter(function (h) { return h.card && h.card.img; }).slice(0, 4);
    if (homes.length < 4) return;
    var a = document.createElement('a');
    a.className = 'dwp-homes'; a.href = '/properties'; a.setAttribute('aria-label', 'See all our Dayton-area homes');
    a.innerHTML = homes.map(function (h) {
      return '<span class="dwp-home"><img src="' + DAS.esc(h.card.img) + '" alt="' + DAS.esc(h.card.alt || h.name) + '" loading="lazy" decoding="async"><span class="dwp-home-name">' + DAS.esc(h.shortName || h.name) + ' · ' + DAS.esc(h.city) + '</span></span>';
    }).join('');
    box.appendChild(a);
    box.classList.add('dwp-has-homes');
  }
  /* About: the credentials line ("Airbnb Superhost · 396 guest reviews · ...") becomes a row of chips */
  function credChips() {
    if (document.querySelector('.dwp-chips')) return;
    var ps = document.querySelectorAll('#page p');
    for (var i = 0; i < ps.length; i++) {
      var t = ps[i].textContent.trim();
      if (!/^Airbnb Superhost/i.test(t) || t.split('·').length < 3) continue;
      var row = document.createElement('div');
      row.className = 'dwp-chips';
      row.innerHTML = t.split('·').map(function (x) { return '<span class="dwp-chip">' + (/superhost/i.test(x) ? '<span class="dwp-star">★</span> ' : '') + DAS.esc(x.trim()) + '</span>'; }).join('');
      ps[i].style.display = 'none';
      ps[i].parentNode.insertBefore(row, ps[i]);
      return;
    }
  }
  function run() {
    var cfg = PAGES[path()];
    if (!cfg || !flag()) return;
    document.documentElement.classList.add('das-warm-page');
    fonts();
    if (cfg.homesPhoto) homesPhoto();
    if (cfg.chips && window.DAS) credChips();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
  window.addEventListener('load', function () { run(); setTimeout(run, 1500); }, { once: true });
})();
