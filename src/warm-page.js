/* Warm design for the content pages (About, Contact, guide pages) — Tony, Dec 2, 2026.
   Restyles the existing Squarespace pages (no text changes): cream background, serif headings,
   white form cards, rounded photos and the warm footer used on the homepage.
   About/Contact get a clean two-column layout; on Contact the stock photo is replaced with photos of our own homes.

   PREVIEW ONLY until Tony approves: add ?das-warm-page=1 to a page URL (stays on for the browser tab),
   ?das-warm-page=0 turns it off. To make it live, set LIVE = true. Pages it applies to: PAGES below. */
(function () {
  'use strict';
  var LIVE = true; /* live since Dec 2, 2026 (Tony) */
  var KEY = 'das-warm-page';
  var PAGES = { '/about': { chips: true, twoColumn: 'about' }, '/contact': { twoColumn: 'contact', homesPhoto: true },
    '/dayton-area-guide': { homeNames: true, preview: true } }; /* preview: true = only with ?das-warm-page=1, even when LIVE */
  function path() { return location.pathname.replace(/\/$/, '') || '/'; }
  function flag(cfg) {
    try {
      var m = location.search.match(/[?&]das-warm-page=([01])/);
      if (m) { if (m[1] === '1') sessionStorage.setItem(KEY, '1'); else sessionStorage.removeItem(KEY); }
      return (LIVE && !cfg.preview) || sessionStorage.getItem(KEY) === '1';
    } catch (e) { return (LIVE && !cfg.preview) || /[?&]das-warm-page=1/.test(location.search); }
  }
  function fonts() {
    if (document.getElementById('dwh-fonts')) return;
    var l = document.createElement('link');
    l.id = 'dwh-fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Manrope:wght@400;600;700;800&display=swap';
    document.head.appendChild(l);
  }
  /* Contact: in place of the stock photo, four of our homes (linking to the Properties page),
     sized to match the heading + form column on the left */
  function homesPhoto() {
    if (!window.DAS || document.querySelector('.dwp-homes')) return;
    var col = document.querySelector('.dwp-contact .dwp-col-r');
    if (!col) return;
    var order = window.DAS_ORDER || [], homes = DAS.homes.slice().sort(function (a, b) {
      var i = order.indexOf(a.path), j = order.indexOf(b.path); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j);
    }).filter(function (h) { return h.card && h.card.img; }).slice(0, 4);
    if (homes.length < 4) return;
    var a = document.createElement('a');
    a.className = 'dwp-homes'; a.href = '/properties'; a.setAttribute('aria-label', 'See all our Dayton-area homes');
    a.innerHTML = homes.map(function (h) {
      return '<span class="dwp-home"><img src="' + DAS.esc(h.card.img) + '" alt="' + DAS.esc(h.card.alt || h.name) + '" loading="lazy" decoding="async"><span class="dwp-home-name">' + DAS.esc(h.shortName || h.name) + ' · ' + DAS.esc(h.city) + '</span></span>';
    }).join('');
    col.appendChild(a);
    var photo = col.querySelector('.dwp-photo'); if (photo) photo.style.display = 'none';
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
  /* About and Contact: one clean two-column layout in place of Squarespace's grid (which left big gaps).
     about:   text centered on the left; Renee's photo with the contact form centered under it on the right.
     contact: heading, text and form on the left; our homes' photos on the right, the same height. */
  function twoColumn(mode) {
    if (document.querySelector('.dwp-about')) return;
    var secs = Array.prototype.slice.call(document.querySelectorAll('#page section.page-section'));
    var fe0 = secs[0] && secs[0].querySelector('.fluid-engine');
    if (!fe0) return;
    var blocks = Array.prototype.slice.call(document.querySelectorAll('#page section.page-section .fe-block'));
    var img = blocks.filter(function (b) { return b.querySelector('img') && !b.querySelector('form'); })[0];
    var form = blocks.filter(function (b) { return b.querySelector('form'); })[0];
    if (!img || !form) return;
    var w = document.createElement('div'), L = document.createElement('div'), R = document.createElement('div');
    w.className = 'dwp-about' + (mode === 'contact' ? ' dwp-contact' : ''); L.className = 'dwp-col-l'; R.className = 'dwp-col-r';
    w.appendChild(L); w.appendChild(R);
    blocks.forEach(function (b) {
      if (b === img || b === form) return;
      if (b.closest('section') !== secs[0]) b.classList.add('dwp-gap');
      L.appendChild(b);
    });
    img.classList.add('dwp-photo'); R.appendChild(img);
    form.classList.add('dwp-formblock');
    (mode === 'contact' ? L : R).appendChild(form);
    fe0.parentNode.insertBefore(w, fe0);
    fe0.classList.add('dwp-moved-empty');
    secs.slice(1).forEach(function (sec) { if (!sec.querySelector('.fe-block')) sec.classList.add('dwp-moved-empty'); });
  }
  /* Guide pages: the home tiles still carry old marketing titles ("Hot Tub Retreat"); show each home's real name from homes.js */
  function homeNames() {
    if (!window.DAS) return;
    var map = {};
    DAS.homes.forEach(function (h) { map[h.path.replace(/\/$/, '')] = h; });
    var tiles = document.querySelectorAll('a.das-stay-tile, a.das-lodging-tile');
    for (var i = 0; i < tiles.length; i++) {
      var h = map[tiles[i].pathname.replace(/\/$/, '')], st = tiles[i].querySelector('strong');
      if (h && st && st.firstChild && st.firstChild.nodeType === 3) st.firstChild.nodeValue = h.name + ' ';
    }
  }
  function run() {
    var cfg = PAGES[path()];
    if (!cfg || !flag(cfg)) return;
    document.documentElement.classList.add('das-warm-page');
    fonts();
    if (cfg.twoColumn) twoColumn(cfg.twoColumn);
    if (cfg.homesPhoto) homesPhoto();
    if (cfg.chips && window.DAS) credChips();
    if (cfg.homeNames) homeNames();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
  window.addEventListener('load', function () { run(); setTimeout(run, 1500); }, { once: true });
})();
