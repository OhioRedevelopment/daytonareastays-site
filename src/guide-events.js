/* Live Dayton Area Guide: rebuild "What's Happening Nearby" (#dayton-guest-events) from window.DAS_EVENTS
   (src/events.js) so the section never goes stale. Keeps the original look (same dge-* classes).
   Shows the next 10 days in two date groups; ongoing events appear in the first group.
   Skipped when the warm Guide design is on (src/warm-page.js renders its own list from the same data).
   If DAS_EVENTS is missing, the hand-typed list in the Squarespace code block stays as it was. */
(function () {
  'use strict';
  if (location.pathname.replace(/\/$/, '') !== '/dayton-area-guide') return;
  var MON = ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'];
  var MONTH = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function todayET() {
    var p = {}; new Intl.DateTimeFormat('en-US', { timeZone: 'America/New_York', year: 'numeric', month: '2-digit', day: '2-digit' })
      .formatToParts(new Date()).forEach(function (x) { p[x.type] = x.value; });
    return p.year + '-' + p.month + '-' + p.day;
  }
  function add(ymd, n) { var p = ymd.split('-'); return new Date(Date.UTC(+p[0], +p[1] - 1, +p[2] + n)).toISOString().slice(0, 10); }
  function parts(ymd) { var p = ymd.split('-'); return { y: +p[0], m: +p[1] - 1, d: +p[2] }; }
  function rangeLabel(a, b) {
    var A = parts(a), B = parts(b);
    if (a === b) return MONTH[A.m] + ' ' + A.d;
    return A.m === B.m ? MONTH[A.m] + ' ' + A.d + '–' + B.d : MONTH[A.m] + ' ' + A.d + '–' + MONTH[B.m] + ' ' + B.d;
  }
  function badge(s, e, today) {
    var S = parts(s), E = parts(e);
    if (s < today && e > today) return '<span>THRU ' + MON[E.m] + '</span><strong>' + E.d + '</strong>'; /* already running */
    if (s === e) return '<span>' + MON[S.m] + '</span><strong>' + S.d + '</strong>';
    if (S.m === E.m) return '<span>' + MON[S.m] + '</span><strong>' + S.d + '–' + E.d + '</strong>';
    return '<span>' + MON[S.m] + '–' + MON[E.m] + '</span><strong>' + S.d + '–' + E.d + '</strong>';
  }
  function longRun(e) { var a = parts(e[0]), b = parts(e[1]); return (Date.UTC(b.y, b.m, b.d) - Date.UTC(a.y, a.m, a.d)) / 864e5 >= 8 ? 1 : 0; }
  function render() {
    var root = document.getElementById('dayton-guest-events');
    var data = window.DAS_EVENTS;
    if (!root || !data || !data.list || document.documentElement.classList.contains('das-warm-page')) return;
    var today = todayET();
    if (root.getAttribute('data-das-built') === today) return;
    var g1 = [today, add(today, 4)], g2 = [add(today, 5), add(today, 9)];
    var list = data.list.filter(function (e) { return e[1] >= today && e[0] <= g2[1]; })
      .sort(function (a, b) { /* dated events first, long-running ones (8+ days) after them */
        return longRun(a) - longRun(b) || (a[0] < today ? today : a[0]).localeCompare(b[0] < today ? today : b[0]) || a[1].localeCompare(b[1]); });
    function article(e) {
      return '<article class="dge-event" data-start="' + e[0] + '" data-end="' + e[1] + '"><div class="dge-date">' + badge(e[0], e[1], today) + '</div>' +
        '<div class="dge-info"><h3>' + esc(e[2]) + '</h3><p>' + esc(e[3]) + ' · ' + esc(e[4]) + '</p></div>' +
        '<a href="' + esc(e[5]) + '" target="_blank" rel="noopener noreferrer">Details ↗</a></article>';
    }
    var used = {}, groups = [g1, g2].map(function (g, gi) {
      var items = list.filter(function (e, i) {
        if (used[i]) return false;
        var hit = e[0] <= g[1] && e[1] >= g[0];
        if (hit) used[i] = 1;
        return hit;
      });
      if (!items.length) return '';
      return '<details' + (gi === 0 ? ' open' : '') + '><summary><span>' + rangeLabel(g[0], g[1]) + '<span class="dge-count">' + items.length + ' event' + (items.length === 1 ? '' : 's') + '</span></span></summary>' +
        items.map(article).join('') + '</details>';
    }).join('');
    var html = '<p class="dge-range">' + rangeLabel(g1[0], g2[1]) + ', ' + parts(today).y + '</p>' +
      '<p class="dge-updated">Verified ' + esc(data.updated) + ' · Refreshed every 3 days · Tap a date group to view events</p>' +
      (groups || '<p class="dge-empty">Nothing on our list for the next 10 days. <a href="https://www.daytonlive.org/events/" target="_blank" rel="noopener noreferrer">See the current Dayton Live calendar ↗</a></p>') +
      '<p class="dge-note">Selected events at major local venues. Dates and ticket availability can change. Multi-day listings keep their full dates.</p>';
    /* keep the heading and subtitle; replace the hand-typed rest */
    var kids = Array.prototype.slice.call(root.children);
    kids.forEach(function (k) { if (k.tagName !== 'H2' && !k.classList.contains('dge-sub')) k.remove(); });
    root.insertAdjacentHTML('beforeend', html);
    root.setAttribute('data-das-built', today);
    root.dataset.filteredDay = today; /* the older filter script (das-upcoming-events) then leaves it alone */
  }
  function go() { setTimeout(render, 0); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', go, { once: true }); else go();
  window.addEventListener('pageshow', go);
})();
