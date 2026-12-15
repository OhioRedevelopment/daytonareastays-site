/* Book-on-the-page section for every house page (Tony, Dec 3, 2026).
   Puts each home's OwnerRez availability calendar (3 months) and booking box right on the house
   page, so guests see open dates and their price without leaving daytonareastays.com.
   Payment still finishes on OwnerRez's secure checkout.
   The widgets come from the property list (src/homes.js): calendarWidget + the widget in `direct`.

   PREVIEW ONLY until Tony approves: add ?das-booking=1 to any house page URL (stays on for the
   browser tab), ?das-booking=0 turns it off. To make it live for everyone, set LIVE = true. */
(function () {
  'use strict';
  var LIVE = true; /* Live for everyone since Dec 3, 2026 (Tony). Set false to go back to preview-only. */
  var KEY = 'das-booking';
  function flag() {
    try {
      var m = location.search.match(/[?&]das-booking=([01])/);
      if (m) { if (m[1] === '1') sessionStorage.setItem(KEY, '1'); else sessionStorage.removeItem(KEY); }
      return LIVE || sessionStorage.getItem(KEY) === '1';
    } catch (e) { return LIVE || /[?&]das-booking=1/.test(location.search); }
  }
  function path() { return location.pathname.replace(/\/$/, '') || '/'; }
  function track(name, extra) { try { if (window.gtag) gtag('event', name, extra || {}); } catch (e) {} }

  function loadOwnerRez() {
    var ss = document.scripts, have = false;
    for (var i = 0; i < ss.length; i++) if (/app\.ownerrez\.com\/widget\.js/.test(ss[i].src)) have = true;
    if (!have) { var sc = document.createElement('script'); sc.src = 'https://app.ownerrez.com/widget.js'; sc.async = true; document.body.appendChild(sc); }
    else if (window.OwnerRez && OwnerRez.widgets && typeof OwnerRez.widgets.init === 'function') { try { OwnerRez.widgets.init(); } catch (e) {} }
  }

  function goTo(e) {
    if (e) e.preventDefault();
    var s = document.getElementById('das-book');
    if (s) { s.scrollIntoView({ behavior: 'smooth', block: 'start' }); track('book_section_jump', { click_type: 'book_direct' }); }
  }

  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function iso(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
  function parseDay(v) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(v || '').trim());
    if (!m) return null;
    var d = new Date(+m[1], +m[2] - 1, +m[3]);
    return (d.getFullYear() === +m[1] && d.getMonth() === +m[2] - 1 && d.getDate() === +m[3]) ? d : null;
  }
  function addDays(d, n) { return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n); }
  function urlParam(name) { var m = new RegExp('[?&]' + name + '=([^&#]*)').exec(location.search); try { return m ? decodeURIComponent(m[1]) : ''; } catch (e) { return ''; } }

  function addPickers(box, h) {
    var btn = box && box.querySelector('a.das-book-btn');
    if (!btn) return;
    var max = Math.max(1, Math.min(20, parseInt(h.sleeps, 10) || 8));
    var today = new Date(); today = new Date(today.getFullYear(), today.getMonth(), today.getDate());
    var opts = function (from, to, sel) { var o = ''; for (var i = from; i <= to; i++) o += '<option value="' + i + '"' + (i === sel ? ' selected' : '') + '>' + i + '</option>'; return o; };
    var w = document.createElement('div');
    w.className = 'das-book-pick';
    w.innerHTML =
      '<div class="das-book-pick-row das-book-dates">' +
        '<label>Check-in<input type="date" class="das-in" min="' + iso(today) + '" autocomplete="off"></label>' +
        '<label>Check-out<input type="date" class="das-out" min="' + iso(addDays(today, 1)) + '" autocomplete="off"></label>' +
      '</div>' +
      '<div class="das-book-pick-row">' +
        '<label>Adults<select class="das-ad">' + opts(1, max, 2 <= max ? 2 : 1) + '</select></label>' +
        '<label>Children<select class="das-ch">' + opts(0, Math.max(0, max - 1), 0) + '</select></label>' +
      '</div>' +
      '<p class="das-book-hint" aria-live="polite"></p>';
    box.insertBefore(w, btn);
    var fin = w.querySelector('.das-in'), fout = w.querySelector('.das-out'), fad = w.querySelector('.das-ad'), fch = w.querySelector('.das-ch'), hint = w.querySelector('.das-book-hint');

    /* Start from dates/guests already in this page's link (for example from an ad or email), if valid */
    var pa = parseDay(urlParam('or_arrival')), pd = parseDay(urlParam('or_departure'));
    if (pa && pa >= today) fin.value = iso(pa);
    if (pd && pa && pd > pa) fout.value = iso(pd);
    var pad_ = parseInt(urlParam('or_adults'), 10), pch = parseInt(urlParam('or_children'), 10);
    if (pad_ >= 1 && pad_ <= max) fad.value = String(pad_);
    if (pch >= 0 && pch <= max - 1) fch.value = String(pch);

    var touched = !!(fin.value || urlParam('or_adults') || urlParam('or_children'));
    function fitChildren() {
      /* Children list only offers what still fits the home with the adults picked */
      var ad = parseInt(fad.value, 10) || 1, room = Math.max(0, max - ad), cur = parseInt(fch.value, 10) || 0;
      if (fch.options.length !== room + 1) { fch.innerHTML = opts(0, room, Math.min(cur, room)); }
      if (cur > room) { fch.value = String(room); return true; }
      return false;
    }
    function update(changed) {
      if (changed !== 'load' && changed !== 'click') touched = true;
      var clipped = fitChildren();
      var a = parseDay(fin.value), d = parseDay(fout.value), msg = '';
      if (a && a < today) { msg = 'Check-in can’t be in the past. You can also pick dates on the next page.'; a = null; }
      /* Only touch check-out's min when it really changes; resetting it while a guest types can wipe the box */
      var outMin = iso(addDays(a || today, 1));
      if (fout.getAttribute('min') !== outMin && document.activeElement !== fout) fout.setAttribute('min', outMin);
      if (a && changed === 'in' && d && d <= a) { d = null; fout.value = ''; }
      if (a && d && d <= a) { msg = 'Check-out has to be after check-in.'; d = null; }
      var ad = parseInt(fad.value, 10), ch = parseInt(fch.value, 10);
      if (!(ad >= 1 && ad <= max)) ad = 0;
      if (!(ch >= 0 && ch <= max)) ch = -1;
      if (clipped) msg = msg || (h.shortName || h.name) + ' sleeps ' + max + ', so we lowered the number of children.';
      var q = [];
      if (a && d) { q.push('or_arrival=' + iso(a)); q.push('or_departure=' + iso(d)); }
      if (touched && ad) q.push('or_adults=' + ad);
      if (touched && ch >= 0) q.push('or_children=' + ch);
      btn.setAttribute('href', h.direct + (q.length ? (h.direct.indexOf('?') < 0 ? '?' : '&') + q.join('&') : ''));
      hint.textContent = msg;
    }
    fin.addEventListener('change', function () { update('in'); });
    fin.addEventListener('input', function () { update('in'); });
    fout.addEventListener('change', function () { update('out'); });
    fout.addEventListener('input', function () { update('out'); });
    fad.addEventListener('change', function () { update('ad'); });
    fch.addEventListener('change', function () { update('ch'); });
    /* Last check right before the guest leaves, so the link always matches what they see */
    btn.addEventListener('mousedown', function () { try { update('click'); } catch (e) { btn.setAttribute('href', h.direct); } }, true);
    btn.addEventListener('touchstart', function () { try { update('click'); } catch (e) { btn.setAttribute('href', h.direct); } }, { capture: true, passive: true });
    btn.addEventListener('click', function () { try { update('click'); } catch (e) { btn.setAttribute('href', h.direct); } }, true);
    update('load');
  }

  function build() {
    var a = document.querySelector('article.property-detail');
    var h = window.DAS && DAS.find(path());
    if (!a || !h || document.getElementById('das-book')) return false;
    if (!h.calendarWidget || !h.direct || !h.propertyKey) return false;
    var esc = DAS.esc, short = h.shortName || h.name;

    var s = document.createElement('section');
    s.id = 'das-book';
    s.className = 'das-book';
    s.setAttribute('aria-label', 'Check dates and book ' + h.name);
    s.innerHTML =
      '<div class="das-book-grid">' +
        '<div class="das-book-left">' +
          '<div class="das-book-head"><h2>Check dates &amp; book direct</h2>' +
          '<p>Shaded dates are booked. Tap Book direct to choose your dates and guests and see your full price. No booking fees, and you finish on our secure checkout.</p></div>' +
          '<div class="das-book-cal"><div class="ownerrez-widget" data-propertyid="' + esc(h.propertyKey) + '" data-widget-type="' + esc(short) + ' Calendar - Multiple Month Calendar" data-widgetid="' + esc(h.calendarWidget) + '"></div></div>' +
          '<ul class="das-book-why"><li>Same home and same host as on Airbnb and Vrbo</li><li>No Airbnb or Vrbo booking fees</li><li>You deal with Renee directly, before and during your stay</li></ul>' +
          '<p class="das-book-help">Questions first? Renee answers directly: <a href="tel:+19376721122">(937) 672-1122</a> · <a href="mailto:renee@daytonareastays.com">renee@daytonareastays.com</a></p>' +
        '</div>' +
        /* Dec 15, 2026 (TODO-012 / WEB-1204-5): a button that opens OwnerRez's own booking page replaces the
           embedded Booking/Inquiry box. The embedded box lost the guest's visit on iPhone/Safari (bookings showed
           as "direct" in GA4) and its form sat off the left edge on phones. GA4 adds the visit id (_gl) to this
           link on click because app.ownerrez.com is in the GA4 cross-domain list. The site link policy opens
           OwnerRez links from house pages in the same tab. */
        '<div class="das-book-box das-book-cta">' +
          '<h3>Ready to book ' + esc(short) + '?</h3>' +
          '<p>Add your dates and guests if you like, then see your full price on our secure booking page. No booking fees.</p>' +
          '<a class="das-book-btn" data-das-direct="1" data-das-location="book_section" href="' + esc(h.direct) + '">Book direct &amp; see your price</a>' +
          '<p class="das-book-note">Takes you to our secure OwnerRez checkout.</p>' +
        '</div>' +
      '</div>';

    /* Place it right under "Home at a glance" (or the hero, or the photo gallery) */
    var after = document.getElementById('das-stay-details');
    if (!after || after.parentNode !== a) after = a.querySelector(':scope > .dwh-hero');
    if (!after) after = a.querySelector(':scope > .property-gallery');
    if (after && after.parentNode === a) a.insertBefore(s, after.nextSibling); else a.appendChild(s);

    /* "Book direct" buttons on this page now jump to the section instead of leaving the site */
    Array.prototype.forEach.call(document.querySelectorAll('article.property-detail .actions a.primary, a.dayton-booking-choice-direct, .dwh-bar-btn'), function (b) {
      if (b.getAttribute('data-das-book')) return;
      b.setAttribute('data-das-book', '1');
      b.setAttribute('href', '#das-book');
      b.removeAttribute('target');
      var sp = b.querySelector('span'); if (sp) sp.textContent = sp.textContent.replace(/\s*↗\s*$/, '');
      b.addEventListener('click', goTo, true);
    });

    /* Clicks on this button are already counted as booking_link_click by the site-wide link tracker. */

    /* Optional date and guest pickers (Dec 15, 2026, Tony: "build the pickers if they are not easily broken").
       The button's plain link above always works on its own. The pickers only add or_arrival / or_departure /
       or_adults / or_children to it when the values are valid, and any error here removes the pickers and
       leaves the plain link. OwnerRez's booking page still checks availability, minimum stay and price. */
    var box = s.querySelector('.das-book-cta');
    try { addPickers(box, h); } catch (err) {
      try { var bad = box.querySelector('.das-book-pick'); if (bad) bad.parentNode.removeChild(bad); box.querySelector('a.das-book-btn').setAttribute('href', h.direct); } catch (e2) {}
    }

    loadOwnerRez();
    return true;
  }

  function run() { if (flag()) build(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
  window.addEventListener('load', function () { run(); setTimeout(run, 800); setTimeout(run, 2500); }, { once: true });
})();
