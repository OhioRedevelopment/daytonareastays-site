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
    var list = h.ratings && h.ratings.length ? h.ratings : (h.review ? [h.review.rating] : ['New listing']);
    var spans = list.map(function (r) { return '<span><span class="rating-star">★</span> ' + esc(r) + '</span>'; });
    return '<div class="dayton-rating-row" aria-label="Guest ratings">' + spans.join('') + '</div>';
  }
  function badge(h) {
    if (h.badge) return '<div class="airbnb-photo-badge">' + esc(h.badge.text) + (h.badge.small ? '<small>' + esc(h.badge.small) + '</small>' : '') + '</div>';
    return h.isNew ? '<div class="airbnb-photo-badge">New</div>' : '';
  }
  /* Cards from the list (Dec 2, 2026). While testing, only with ?das-cards=list in the address; set FROM_LIST = true to make it the default. */
  var FROM_LIST = false;
  try { if (/[?&]das-cards=list\b/.test(location.search)) FROM_LIST = true; if (/[?&]das-cards=old\b/.test(location.search)) FROM_LIST = false; } catch (e) {}
  function ordered() {
    var order = window.DAS_ORDER || [], pos = function (h) { var i = order.indexOf(h.path); return i < 0 ? 1000 + DAS.homes.indexOf(h) : i; };
    return DAS.homes.slice().sort(function (a, b) { return pos(a) - pos(b); });
  }
  function img(h, eager) {
    var c = h.card || { img: h.strip.img, alt: h.strip.alt };
    return '<img width="600" height="400" loading="' + (eager ? 'eager' : 'lazy') + '" decoding="async" src="' + esc(c.img) + '" alt="' + esc(c.alt) + '">';
  }
  function choice(h, ch, label, small) {
    if (!h[ch]) return '';
    return '<a href="' + esc(h[ch]) + '" class="dayton-booking-choice' + (ch === 'direct' ? ' dayton-booking-choice-direct' : '') + '" target="_blank" rel="noopener noreferrer" data-booking-channel="' + ch + '" data-das-location="property_card" aria-label="' + esc(label + ' — ' + h.name) + '"><span>' + esc(label) + ' ↗</span>' + (small ? '<small>' + esc(small) + '</small>' : '') + '</a>';
  }
  function homeCard(h, eager) {
    return '<article class="dayton-property-card" data-das-generated="1"><div class="dayton-image-wrap">' + img(h, eager) + badge(h) + '</div>' +
      '<div class="das-card-title-row"><h2>' + esc(h.name) + '</h2><a href="' + esc(h.path) + '" class="das-card-view">View this home ↗</a></div>' +
      ratingRow(h) + '<p>' + summary(h) + '</p><div class="dayton-card-actions"></div>' +
      '<nav class="dayton-booking-choices" aria-label="Book ' + esc(h.name) + '" data-booking-choices="' + esc(h.path) + '">' +
      choice(h, 'direct', 'Book direct & save', 'No booking fees') + choice(h, 'google', 'View on Google', 'Compare rates') + choice(h, 'airbnb', 'Book on Airbnb') + choice(h, 'vrbo', 'Book on Vrbo') + '</nav></article>';
  }
  function propertiesCard(h, eager) {
    return '<article class="dayton-property-card" data-das-generated="1"><h2>' + esc(h.name) + '</h2><div class="dayton-image-wrap">' + img(h, eager) + badge(h) + '</div>' +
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
    if (FROM_LIST) {
      if (gallery.getAttribute('data-das-from-list') === '1') return;
      gallery.setAttribute('data-das-from-list', '1');
      Array.prototype.forEach.call(gallery.querySelectorAll(':scope > .dayton-property-card'), function (c) { c.remove(); });
      gallery.insertAdjacentHTML('beforeend', ordered().map(function (h, i) { return build(h, i < 2); }).join(''));
    } else {
      DAS.homes.forEach(function (h) { if (!shown(gallery, h)) gallery.insertAdjacentHTML('beforeend', build(h)); });
    }
    if (build === homeCard) evenUp(gallery);
  }
  /* A home with no Google link has one less row of booking links, which pulled its ratings and city line
     up out of line with the other cards. Give generated cards' booking area and rating row the same height as the tallest ones. */
  function evenUp(gallery) {
    function match(sel) {
      var els = gallery.querySelectorAll('.dayton-property-card ' + sel), max = 0, i;
      for (i = 0; i < els.length; i++) if (els[i].closest('[data-das-generated]')) els[i].style.minHeight = '';
      for (i = 0; i < els.length; i++) max = Math.max(max, els[i].offsetHeight);
      for (i = 0; i < els.length; i++) if (els[i].closest('[data-das-generated]') && els[i].offsetHeight < max) els[i].style.minHeight = max + 'px';
    }
    function run() { match('.dayton-booking-choices'); match('.dayton-rating-row'); }
    run(); setTimeout(run, 600); window.addEventListener('load', run);
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(run, 150); });
  }
  /* "All homes" tile rows on guide pages (.das-lodging-grid, e.g. Family Coming to Dayton, Weddings).
     Only rows that already list every other home get the missing (new) homes, so curated
     "homes near X" rows are left alone. The new tile copies an existing tile's markup. */
  function addLodgingTiles() {
    Array.prototype.forEach.call(document.querySelectorAll('.das-lodging-grid'), function (grid) {
      var tiles = grid.querySelectorAll(':scope > a.das-lodging-tile');
      if (!tiles.length) return;
      var have = {};
      Array.prototype.forEach.call(tiles, function (a) { try { have[new URL(a.href, location.href).pathname.replace(/\/$/, '')] = 1; } catch (e) {} });
      var missing = DAS.homes.filter(function (h) { return !have[h.path]; });
      if (!missing.length || missing.some(function (h) { return !h.isNew; })) return;
      missing.forEach(function (h) {
        var a = tiles[tiles.length - 1].cloneNode(true), t = h.tile || {};
        a.href = h.path; a.setAttribute('aria-label', 'View ' + h.name + ' in ' + h.city); a.setAttribute('data-das-generated', '1');
        var img = a.querySelector('img');
        if (img) { img.src = h.strip.img; img.alt = h.strip.alt; img.removeAttribute('srcset'); }
        var strong = a.querySelector('strong'); if (strong) strong.textContent = (t.title || h.name) + ' \u2197';
        var city = a.querySelector('.das-lodging-city'); if (city) city.textContent = h.city;
        var det = a.querySelector('.das-lodging-details'); if (det) det.textContent = t.details || (h.bedrooms + ' bedrooms · ' + h.bathrooms + ' baths');
        grid.appendChild(a);
      });
      grid.classList.add('das-lodging-grid-all');
    });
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
  function start() { addCards(); addLodgingTiles(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, { once: true }); else start();
  window.addEventListener('load', addCards, { once: true });
  window.addEventListener('mercury:load', addCards);
})();
