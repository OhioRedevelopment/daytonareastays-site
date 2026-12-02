/* Warm-design Properties page (Tony, Dec 2, 2026).
   The page is a copy of the warm homepage; this script turns it into the Properties page:
   new heading, the six home cards stay, home-page-only sections are removed, and a
   side-by-side comparison table (built from the property list) is added.
   Runs on /properties-preview-warm, and on /properties once that page is replaced by the warm copy. */
(function () {
  'use strict';
  var PATHS = ['/properties-preview-warm', '/properties'];
  function path() { return location.pathname.replace(/\/$/, '') || '/'; }
  function run() {
    var w = document.getElementById('das-warm');
    if (!w || !window.DAS || PATHS.indexOf(path()) < 0 || w.getAttribute('data-das-props') === '1') return;
    w.setAttribute('data-das-props', '1');
    document.documentElement.classList.add('das-warm-props');
    var homes = DAS.homes, n = homes.length, esc = DAS.esc;
    var words = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
    var nWord = words[n] || String(n), NWord = nWord.charAt(0).toUpperCase() + nWord.slice(1);
    var cities = homes.map(function (h) { return h.city; }).filter(function (c, i, a) { return a.indexOf(c) === i; }).sort();
    var cityText = cities.length > 1 ? cities.slice(0, -1).join(', ') + ' and ' + cities[cities.length - 1] : cities[0];
    var sleeps = homes.map(function (h) { return h.sleeps; });
    /* Hero */
    var hero = w.querySelector('section.hero');
    if (hero) {
      var h1 = hero.querySelector('h1'); if (h1) h1.textContent = 'Compare Dayton-area vacation rentals';
      var big = hero.querySelector('p.big'); if (big) big.innerHTML = NWord + ' homes.<br>One local host.';
      var sub = hero.querySelector('p.sub');
      if (sub) sub.textContent = 'Locally managed homes in ' + cityText + ' for groups of ' + Math.min.apply(null, sleeps) + '–' + Math.max.apply(null, sleeps) + '. Compare bedrooms, amenities and ratings, then check your dates and book direct.';
    }
    /* Keep: hero, date search, trust line, home cards, booking pop-up. Remove the homepage-only sections. */
    Array.prototype.forEach.call(w.querySelectorAll(':scope > section'), function (s) {
      if (s.classList.contains('hero') || s.classList.contains('search') || s.classList.contains('trust') || s.id === 'our-homes') return;
      s.remove();
    });
    var our = document.getElementById('our-homes');
    if (our) {
      var eb = our.querySelector('.eyebrow'); if (eb) eb.textContent = 'All ' + nWord + ' homes';
      var h2 = our.querySelector('h2'); if (h2) h2.textContent = 'Find the home that fits your group';
      var lead = our.querySelector('.lead'); if (lead) lead.textContent = 'Every home is furnished and cared for by Renee. Book direct for the best price — no booking fees.';
      /* Side-by-side comparison, from the property list */
      var cmp = document.createElement('section');
      cmp.className = 'das-compare';
      cmp.innerHTML = '<div class="w"><p class="eyebrow">Side by side</p><h2 class="sec serif">Compare the homes</h2>' +
        '<div class="das-compare-wrap"><table class="dayton-comparison-table das-compare-table"><thead><tr><th>Home</th><th>Location</th><th>Bedrooms</th><th>Baths</th><th>Sleeps</th><th>Beds</th><th>Parking</th><th>Standout</th></tr></thead><tbody>' +
        DAS.comparisonRows() + '</tbody></table></div></div>';
      our.parentNode.insertBefore(cmp, our.nextSibling);
      /* Same home order as the cards */
      var order = window.DAS_ORDER || [], tb = cmp.querySelector('tbody');
      var rank = function (tr) { var a = tr.querySelector('a'); var i = a ? order.indexOf(a.getAttribute('href')) : -1; return i < 0 ? 999 : i; };
      Array.prototype.slice.call(tb.children).sort(function (a, b) { return rank(a) - rank(b); }).forEach(function (tr) { tb.appendChild(tr); });
    }
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
  window.addEventListener('load', run, { once: true });
})();
