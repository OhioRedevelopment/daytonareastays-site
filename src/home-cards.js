/* Adds a card for every home in DAS_HOMES that the homepage or Properties page doesn't already show,
   and adds missing homes to the Properties map. Existing cards are left exactly as they are. */
(function () {
  'use strict';
  if (!window.DAS) return;
  var esc = DAS.esc;
  function path() { return location.pathname.replace(/\/$/, '') || '/'; }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function summary(h) {
    return '<strong class="city-name">' + esc(h.city) + '</strong> · ' + esc(h.bedroomsNote || plural(h.bedrooms, 'bedroom', 'bedrooms')) + ' · ' + esc(plural(h.bathrooms, 'bathroom', 'bathrooms')) + ' · Sleeps ' + esc(h.sleeps);
  }
  function ratingRow(h) {
    var spans = h.review ? ['<span><span class="rating-star">★</span> ' + esc(h.review.rating) + '</span>'] : ['<span><span class="rating-star">★</span> New listing</span>'];
    return '<div class="dayton-rating-row" aria-label="Guest ratings">' + spans.join('') + '</div>';
  }
  function badge(h) { return h.isNew ? '<div class="airbnb-photo-badge">New</div>' : ''; }
  function img(h, eager) {
    var c = h.card || { img: h.strip.img, alt: h.strip.alt };
    return '<img width="600" height="400" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async" src="' + esc(c.img) + '" alt="' + esc(c.alt) + '">';
  }
  function choice(h, ch, label, small) {
    if (!h[ch]) return '';
    return '<a href="' + esc(h[ch]) + '" class="dayton-booking-choice' + (ch === 'direct' ? ' dayton-booking-choice-direct' : '') + '" target="_blank" rel="noopener noreferrer" data-booking-channel="' + ch + '" data-das-location="property_card" aria-label="' + esc(label + ' — ' + h.name) + '"><span>' + esc(label) + ' ↗</span>' + (small ? '<small>' + esc(small) + '</small>' : '') + '</a>';
  }
  function homeCard(h) {
    return '<article class="dayton-property-card" data-das-generated="1"><div class="dayton-image-wrap">' + img(h) + badge(h) + '</div>' +
      '<div class="das-card-title-row"><h2>' + esc(h.name) + '</h2><a href="' + esc(h.path) + '" class="das-card-view">View this home ↗</a></div>' +
      ratingRow(h) + '<p>' + summary(h) + '</p><div class="dayton-card-actions"></div>' +
      '<nav class="dayton-booking-choices" aria-label="Book ' + esc(h.name) + '" data-booking-choices="' + esc(h.path) + '">' +
      choice(h, 'direct', 'Book direct & save', 'No booking fees') + choice(h, 'google', 'View on Google', 'Compare rates') + choice(h, 'airbnb', 'Book on Airbnb') + choice(h, 'vrbo', 'Book on Vrbo') + '</nav></article>';
  }
  function propertiesCard(h) {
    return '<article class="dayton-property-card" data-das-generated="1"><h2>' + esc(h.name) + '</h2><div class="dayton-image-wrap">' + img(h) + badge(h) + '</div>' +
      ratingRow(h) + '<p>' + summary(h) + '</p><div class="dayton-card-actions"><a href="' + esc(h.path) + '">View property details</a><a class="dayton-book-direct" href="' + esc(h.direct) + '">Check availability and book direct</a></div></article>';
  }
  function shown(gallery, h) {
    return Array.prototype.some.call(gallery.querySelectorAll('.dayton-property-card a[href]'), function (a) {
      try { return new URL(a.getAttribute('href'), location.href).pathname.replace(/\/$/, '') === h.path; } catch (e) { return false; }
    });
  }
  function addCards() {
    var p = path(), gallery, build;
    if (p === '/' || p === '/home') { gallery = document.querySelector('#dayton-home-rentals .dayton-property-gallery'); build = homeCard; }
    else if (p === '/properties') { gallery = document.querySelector('main .dayton-property-gallery'); build = propertiesCard; }
    if (!gallery) return;
    DAS.homes.forEach(function (h) { if (!shown(gallery, h)) gallery.insertAdjacentHTML('beforeend', build(h)); });
  }
  DAS.addMissingMapPins = function (element) {
    var map = element && element._dasMap, L = window.L;
    if (!map || !L) return;
    var names = {};
    map.eachLayer(function (layer) { var t = layer.getTooltip && layer.getTooltip(); if (t) names[String(t.getContent())] = true; });
    DAS.homes.forEach(function (h) {
      if (names[h.name] || !h.mapPin) return;
      var m = L.circleMarker([h.mapPin.lat, h.mapPin.lng], { radius: 9, fillColor: '#c85d42', color: '#fff', weight: 3, opacity: 1, fillOpacity: 1 }).addTo(map);
      m.bindPopup('<div class="dayton-map-popup"><strong>' + esc(h.name) + '</strong><span>' + esc(h.mapPin.label) + '</span></div>');
      m.bindTooltip(h.name, { direction: 'top', offset: [0, -8] });
      m.setStyle({ className: 'stay-marker' });
    });
  };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', addCards, { once: true }); else addCards();
  window.addEventListener('load', addCards, { once: true });
  window.addEventListener('mercury:load', addCards);
})();
