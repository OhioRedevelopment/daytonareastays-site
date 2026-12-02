/* Warm-design house pages (Tony, Dec 2, 2026).
   One shared template for every home in the property list: a hero with the home's name,
   ratings and "Hosted by Renee" chips beside a three-photo mosaic, a "Home at a glance" strip, warm cards for the rest of the
   page, and a "Check dates" bar on phones. Nothing on the page has to be rewritten by hand —
   it restyles the existing page, so a new home only needs its normal page + its property-list entry.

   PREVIEW ONLY until Tony approves: add ?das-warm-house=1 to any house page URL (stays on for the
   browser tab), ?das-warm-house=0 turns it off. To make it live for everyone, set LIVE = true. */
(function () {
  'use strict';
  var LIVE = true; /* Live for everyone since Dec 2, 2026 (Tony). Set false to go back to preview-only. */
  var KEY = 'das-warm-house';
  function flag() {
    try {
      var m = location.search.match(/[?&]das-warm-house=([01])/);
      if (m) { if (m[1] === '1') sessionStorage.setItem(KEY, '1'); else sessionStorage.removeItem(KEY); }
      return LIVE || sessionStorage.getItem(KEY) === '1';
    } catch (e) { return LIVE || /[?&]das-warm-house=1/.test(location.search); }
  }
  function path() { return location.pathname.replace(/\/$/, '') || '/'; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function fonts() {
    if (document.getElementById('dwh-fonts')) return;
    var l = document.createElement('link');
    l.id = 'dwh-fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Manrope:wght@400;600;700;800&display=swap';
    document.head.appendChild(l);
  }

  function ratingChips(h) {
    return (h.ratings || []).map(function (r) {
      var m = String(r).match(/^(\w+).*?([\d.]+)\s*\/\s*5/);
      return m ? '<span class="dwh-chip"><span class="dwh-star">★</span> ' + DAS.esc(m[2]) + ' on ' + DAS.esc(m[1]) + '</span>' : '';
    }).join('');
  }

  function build() {
    var a = document.querySelector('article.property-detail');
    var h = window.DAS && DAS.find(path());
    if (!a || !h || a.getAttribute('data-dwh') === '1') return false;
    a.setAttribute('data-dwh', '1');
    document.documentElement.classList.add('das-warm-house');
    fonts();

    var esc = DAS.esc;
    var eyebrow = a.querySelector(':scope > p.eyebrow');
    var h1 = a.querySelector(':scope > h1');
    var lead = a.querySelector(':scope > p.lead');
    var actions = a.querySelector(':scope > .actions');
    var gallery = a.querySelector(':scope > .property-gallery');
    /* Photos for the hero mosaic: the first three gallery photos (or h.hero.imgs from the property list) */
    var srcs = (h.hero && h.hero.imgs) || (gallery ? Array.prototype.slice.call(gallery.querySelectorAll('img'), 0, 3).map(function (i) {
      var s = i.getAttribute('src') || i.getAttribute('data-src') || i.currentSrc || '';
      return /squarespace-cdn\.com/.test(s) ? s.split('?')[0] + '?format=1500w' : s;
    }) : []);
    var alts = gallery ? Array.prototype.slice.call(gallery.querySelectorAll('img'), 0, 3).map(function (i) { return i.getAttribute('alt') || ''; }) : [];

    /* Hero: text on the left (the page's own h1 is kept for Google), photo mosaic on the right */
    var hero = el('section', 'dwh-hero');
    var inner = el('div', 'dwh-hero-in');
    inner.appendChild(el('p', 'dwh-eyebrow', esc(eyebrow ? eyebrow.textContent : h.city + ' vacation rental')));
    if (h1) inner.appendChild(h1);
    inner.appendChild(el('p', 'dwh-lead', esc(lead ? lead.textContent : '')));
    inner.appendChild(el('div', 'dwh-chips', ratingChips(h) + '<span class="dwh-chip">Hosted by Renee, local in Dayton</span>'));
    function toGallery(e) { if (e) e.preventDefault(); if (gallery) gallery.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    if (actions) {
      actions.classList.add('dwh-actions');
      if (gallery) {
        var photos = el('a', 'dwh-photos', 'See all photos');
        photos.href = '#dwh-gallery';
        photos.addEventListener('click', toGallery);
        actions.appendChild(photos);
      }
      inner.appendChild(actions);
    }
    hero.appendChild(inner);
    if (srcs.length) {
      var mos = el('a', 'dwh-mosaic dwh-n' + Math.min(srcs.length, 3));
      mos.href = '#dwh-gallery';
      mos.setAttribute('aria-label', 'See all photos of ' + h.name);
      mos.addEventListener('click', toGallery);
      srcs.slice(0, 3).forEach(function (src, i) {
        var im = document.createElement('img');
        im.src = src; im.alt = alts[i] || ''; im.loading = i ? 'lazy' : 'eager'; im.decoding = 'async';
        mos.appendChild(im);
      });
      hero.appendChild(mos);
    }
    a.insertBefore(hero, a.firstChild);
    if (eyebrow) eyebrow.remove();
    if (lead) lead.remove();
    if (gallery) gallery.id = gallery.id || 'dwh-gallery';
    /* The mosaic already shows photos 1-3, so the gallery below opens on photo 4 (arrows still go back) */
    var radios = gallery ? gallery.querySelectorAll('input.gallery-radio') : [];
    if (radios.length > 3) radios[3].checked = true;

    /* "Guest favorite / Top 5%" becomes a gold badge at the top of its box instead of a list line */
    Array.prototype.forEach.call(a.querySelectorAll('#property-stay-details li'), function (li) {
      if (!/guest favorite|top \d+%/i.test(li.textContent)) return;
      var box = li.closest('section') || li.parentNode;
      var badge = el('p', 'dwh-badge', '<span class="dwh-star">★</span> ' + esc(li.textContent.replace(/\s*recognition\s*/i, ' ').replace(/\s+/g, ' ').trim()));
      box.insertBefore(badge, box.firstChild);
      li.remove();
    });

    glance(a, h);

    /* Phones: a slim "Check dates" bar */
    var primary = actions && actions.querySelector('a.primary');
    if (primary && !document.querySelector('.dwh-bar')) {
      var bar = el('div', 'dwh-bar', '<div class="dwh-bar-txt"><strong>' + esc(h.shortName || h.name) + '</strong><span>Book direct · no booking fees</span></div>');
      var go = el('a', 'dwh-bar-btn', 'Check dates');
      go.href = primary.href;
      go.addEventListener('click', function (e) { e.preventDefault(); primary.click(); });
      bar.appendChild(go);
      document.body.appendChild(bar);
    }
    return true;
  }

  /* "Home at a glance" (added by another script) becomes an open strip of facts right under the hero */
  function glance(a, h) {
    var d = document.getElementById('das-stay-details');
    var hero = a.querySelector('.dwh-hero');
    if (!d || !hero || d.getAttribute('data-dwh') === '1') return !!(d && d.getAttribute('data-dwh'));
    d.setAttribute('data-dwh', '1');
    d.open = true;
    d.classList.add('dwh-glance');
    var sum = d.querySelector('summary'); if (sum) sum.textContent = 'Home at a glance';
    a.insertBefore(d, hero.nextSibling);
    return true;
  }

  function run() {
    if (!flag()) return;
    build();
    var a = document.querySelector('article.property-detail[data-dwh]');
    if (a) glance(a, DAS.find(path()));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
  window.addEventListener('load', function () { run(); setTimeout(run, 800); setTimeout(run, 2500); }, { once: true });
})();
