/* Builds the lookup tables the site scripts use, all from window.DAS_HOMES. */
(function () {
  'use strict';
  var homes = window.DAS_HOMES || [];
  function by(fn) { var o = {}; homes.forEach(function (h) { var v = fn(h); if (v) o[h.path] = v; }); return o; }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  window.DAS = {
    homes: homes,
    esc: esc,
    paths: function () { return homes.map(function (h) { return h.path; }); },
    find: function (path) { return homes.filter(function (h) { return h.path === path; })[0] || null; },
    /* dayton-airbnbs-seo-enhancements: [name, description, city, zip, lat, lng, bedrooms, baths, sleeps, key, direct, features] */
    seoMap: function () { return by(function (h) { return [h.name, h.seoDescription, h.postalCity, h.zip, h.lat, h.lng, h.bedrooms, h.bathrooms, h.sleeps, h.propertyKey, h.direct, h.seoFeatures]; }); },
    /* dayton-airbnbs-verified-review-sections-script */
    reviewMap: function () { return by(function (h) { return h.review || null; }); },
    /* das-guest-improvements: "Home at a glance" */
    factsMap: function () {
      return by(function (h) {
        return { name: h.name, capacity: (h.bedroomsNote || plural(h.bedrooms, 'bedroom', 'bedrooms')) + ' · ' + plural(h.bathrooms, 'bathroom', 'bathrooms') + ' · Sleeps ' + h.sleeps, beds: h.beds, features: h.glanceFeatures || [], parking: h.parking || '' };
      });
    },
    /* booking buttons (footer script) */
    bookingMap: function () { return by(function (h) { return { name: h.name, direct: h.direct, airbnb: h.airbnb, vrbo: h.vrbo, google: h.google || '' }; }); },
    /* "Explore all our Dayton-area homes" strip */
    stripList: function () { return homes.map(function (h) { return { alt: h.strip.alt, beds: h.strip.beds, city: h.city, href: h.path, img: h.strip.img, name: h.shortName || h.name }; }); },
    /* Properties-page comparison table rows */
    comparisonRows: function () {
      return homes.map(function (h) {
        return '<tr><td data-label="Property"><a href="' + esc(h.path) + '"><span class="comparison-property-name">' + esc(h.name) + '</span><span class="comparison-property-action">View home <span aria-hidden="true">→</span></span></a></td>' +
          '<td data-label="Location">' + esc(h.city) + '</td><td data-label="Bedrooms">' + esc(h.bedroomsNote ? h.bedrooms + ' + kids’ room' : h.bedrooms) + '</td><td data-label="Bathrooms">' + esc(h.bathrooms) + '</td><td data-label="Sleeps">' + esc(h.sleeps) + '</td>' +
          '<td data-label="Beds">' + esc(h.beds) + '</td><td data-label="Parking">' + esc(h.parking) + '</td><td data-label="Standout">' + esc(h.standout) + '</td></tr>';
      }).join('');
    }
  };
})();
