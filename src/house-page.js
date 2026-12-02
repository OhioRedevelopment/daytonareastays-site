/* House page builder (Dec 2, 2026).
   A new house page in Squarespace needs only ONE code block containing:
       <div data-das-house></div>
   This script finds that block, looks up the page's address in the property list (src/homes.js)
   and writes the whole page: heading, booking buttons, photo gallery, nearby places, details,
   reviews, good-to-know and questions. The warm design (warm-house.js) then styles it like the others.

   The content comes from the home's entry in homes.js; the page text lives under `page:`
   (see the commented example at the bottom of this file, and the Property Intake tab).
   Runs first in foot.js, before the other site scripts, so they treat it like a hand-built page.
   The existing six pages are hand-built and are not touched by this script. */
(function () {
  'use strict';
  function path() { return location.pathname.replace(/\/$/, '') || '/'; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function slug(p) { return p.replace(/^\//, '').replace(/[^a-z0-9-]/gi, '-'); }

  function gallery(h, pg) {
    var photos = pg.photos || [], id = slug(h.path), n = photos.length;
    if (!n) return '';
    var inputs = '', slides = '';
    photos.forEach(function (ph, i) {
      var k = i + 1, prev = k === 1 ? n : k - 1, next = k === n ? 1 : k + 1;
      var src = ph.src || ph[0], cap = ph.caption || ph[1] || '', alt = ph.alt || cap || (h.name + ' photo ' + k);
      inputs += '<input class="gallery-radio" type="radio" name="' + id + '-gallery" id="' + id + '-photo-' + k + '"' + (k === 1 ? ' checked' : '') + '>';
      slides += '<figure class="gallery-slide"><div class="gallery-count">' + k + ' / ' + n + '</div>' +
        '<img src="' + esc(src) + '" alt="' + esc(alt) + '"' + (k === 1 ? ' loading="eager" fetchpriority="high"' : ' loading="lazy"') + ' decoding="async">' +
        '<label class="gallery-arrow gallery-prev" for="' + id + '-photo-' + prev + '" aria-label="Previous photo" tabindex="0">‹</label>' +
        '<label class="gallery-arrow gallery-next" for="' + id + '-photo-' + next + '" aria-label="Next photo" tabindex="0">›</label>' +
        (cap ? '<figcaption>' + esc(cap) + '</figcaption>' : '') + '</figure>';
    });
    return '<div class="property-gallery" aria-label="' + esc(h.name) + ' photo gallery">' + inputs + '<div class="gallery-stage">' + slides + '</div></div>';
  }

  function booking(h) {
    function a(href, cls, ch, label, small, sameTab) {
      if (!href) return '';
      return '<a href="' + esc(href) + '" class="dayton-booking-choice' + (cls ? ' ' + cls : '') + '" target="' + (sameTab ? '_self' : '_blank') + '" rel="noopener noreferrer" data-booking-channel="' + ch + '" data-das-location="property_detail" aria-label="' + esc(label + ' — ' + h.name) + '"><span>' + esc(label) + ' ↗</span>' + (small ? '<small>' + esc(small) + '</small>' : '') + '</a>';
    }
    return '<nav class="dayton-booking-choices" aria-label="Book ' + esc(h.name) + '" data-booking-choices="' + esc(h.path) + '">' +
      a(h.direct, 'dayton-booking-choice-direct', 'direct', 'Book direct & save', 'No booking fees', true) +
      a(h.google, '', 'google', 'View on Google', 'Compare rates') +
      a(h.airbnb, '', 'airbnb', 'Book on Airbnb') + a(h.vrbo, '', 'vrbo', 'Book on Vrbo') + '</nav>';
  }

  function list(items) { return '<ul>' + (items || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'; }

  function render(h) {
    var pg = h.page || {};
    var short = h.shortName || h.name;
    var size = (h.bedroomsNote || plural(h.bedrooms, 'bedroom', 'bedrooms')) + ' · ' + plural(h.bathrooms, 'bathroom', 'bathrooms') + ' · Sleeps ' + h.sleeps;
    var comfort = pg.comfort || {};
    var comfortItems = [plural(h.bedrooms, 'bedroom', 'bedrooms'), plural(h.bathrooms, 'bathroom', 'bathrooms'), 'Sleeps up to ' + h.sleeps + ' guests']
      .concat(pg.badgeLine ? [pg.badgeLine] : []).concat(comfort.items || []);
    var good = pg.goodToKnow || [
      'Check-in after ' + (pg.checkIn || '4:00 PM') + ', checkout by ' + (pg.checkOut || '10:00 AM'),
      'Sleeps up to ' + h.sleeps + ' guests',
      pg.pets || 'No pets (service animals welcome)',
      'Your full price, deposit and cancellation terms are shown before you pay'];
    var faq = (pg.faq || []).concat([
      ['Why book direct instead of Airbnb or Vrbo?', 'It is the same home and the same host, without Airbnb or Vrbo booking fees, and you deal with Renee directly.'],
      ['Who do I contact with questions?', 'Renee answers directly: call <a href="tel:+19376721122">(937) 672-1122</a> or email <a href="mailto:renee@daytonareastays.com">renee@daytonareastays.com</a>.', true]]);
    var quotes = (pg.quotes || []).map(function (q) { return '<blockquote><p>“' + esc(q[0]) + '”</p><cite>' + esc(q[1]) + '</cite></blockquote>'; }).join('');
    var ratings = (h.ratings || []).map(function (r) { return '<span><span class="star">★</span> ' + esc(r) + '</span>'; }).join('');

    return '<article class="property-detail das-gen">' +
      '<p class="eyebrow">' + esc(h.city) + ' vacation rental</p>' +
      '<h1>' + esc(h.name) + '</h1>' +
      '<p class="lead">' + esc(h.city + ' · ' + size) + '</p>' +
      '<div class="actions property-top-actions"><a class="primary" href="' + esc(h.direct) + '">Check availability and book direct</a>' +
      '<a class="secondary" href="#dayton-guest-review">See guest ratings &amp; reviews</a></div>' +
      gallery(h, pg) + booking(h) +
      (pg.nearby && pg.nearby.length ? '<section class="local-intro concise-location"><h2>Nearby destinations</h2>' + list(pg.nearby) + '</section>' : '') +
      (ratings ? '<div class="ratings" aria-label="Guest ratings">' + ratings + '</div>' : '') +
      '<div class="detail-grid" id="property-stay-details"><section><h2>Comfortable space for your stay</h2>' +
      (comfort.intro ? '<p>' + esc(comfort.intro) + '</p>' : '') + list(comfortItems) + '</section>' +
      '<section><h2>Plan your stay</h2>' + list(['Choose dates to see availability and the total price.', 'Review photos and amenities before booking.', 'Explore our Dayton Area Guide for dining and activities.']) + '</section></div>' +
      '<section class="das-proof" id="dayton-guest-review">' +
      (pg.why ? '<h2>Why groups pick ' + esc(short) + '</h2><p>' + esc(pg.why) + '</p>' : '') +
      (quotes ? '<h2>What guests say</h2><div class="das-quotes">' + quotes + '</div>' : '') +
      '<p class="das-host-note">Hosted by Renee, an Airbnb Superhost with 396 reviews across her Dayton-area homes.</p>' +
      '<h2>Good to know</h2>' + list(good) +
      '<h2>Questions guests ask</h2><div class="das-faq">' + faq.map(function (f) {
        return '<details><summary>' + esc(f[0]) + '</summary><p>' + (f[2] ? f[1] : esc(f[1])) + '</p></details>';
      }).join('') + '</div></section></article>';
  }

  function run() {
    var slot = document.querySelector('[data-das-house]');
    if (!slot || slot.getAttribute('data-das-built') === '1' || !window.DAS) return;
    var h = DAS.find(slot.getAttribute('data-das-house') || path());
    if (!h) return;
    slot.setAttribute('data-das-built', '1');
    slot.innerHTML = render(h);
  }
  window.DAS_renderHouse = render; /* for testing */
  run();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true });
})();

/* Example homes.js entry for a new house (fill from the Property Intake tab):
  {
    path: "/westbrook-...", name: "...", shortName: "...", city: "...", postalCity: "...", zip: "...",
    lat: 0, lng: 0, mapPin: { lat: 0, lng: 0, label: "..." },
    bedrooms: 3, bathrooms: 2, sleeps: 6, beds: "1 king · 2 queens",
    propertyKey: "...", direct: "https://app.ownerrez.com/widgets/...", airbnb: "", vrbo: "", google: "",
    seoDescription: "...", seoFeatures: ["..."], glanceFeatures: ["...", "..."], standout: "...", parking: "...",
    review: null, isNew: true,
    card: { img: "...", alt: "..." }, strip: { img: "...", alt: "...", beds: "3 bedrooms · 2 baths" },
    page: {
      photos: [["https://...photo1", "Caption one"], ["https://...photo2", "Caption two"]],
      nearby: ["...", "...", "..."],
      comfort: { intro: "...", items: ["Game room", "Hot tub"] },
      why: "2–3 sentences on who the home suits and why.",
      quotes: [["Quote text", "First name, Airbnb guest"]],
      checkIn: "4:00 PM", checkOut: "10:00 AM", pets: "No pets (service animals welcome)",
      faq: [["Question?", "Answer."]]
    }
  }
*/
