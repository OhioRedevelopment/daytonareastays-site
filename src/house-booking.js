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
           link on click because app.ownerrez.com is in the GA4 cross-domain list. */
        '<div class="das-book-box das-book-cta">' +
          '<h3>Ready to book ' + esc(short) + '?</h3>' +
          '<p>Pick your dates and guests on our secure booking page to see your full price. No booking fees.</p>' +
          '<a class="das-book-btn" data-das-direct="1" href="' + esc(h.direct) + '" target="_blank" rel="noopener">Book direct &amp; see your price</a>' +
          '<p class="das-book-note">Opens our secure OwnerRez checkout in a new tab.</p>' +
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

    var btn = s.querySelector('a[data-das-direct]');
    if (btn) btn.addEventListener('click', function () { track('booking_link_click', { click_type: 'book_direct_button', property_name: h.name }); });

    loadOwnerRez();
    return true;
  }

  function run() { if (flag()) build(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
  window.addEventListener('load', function () { run(); setTimeout(run, 800); setTimeout(run, 2500); }, { once: true });
})();
