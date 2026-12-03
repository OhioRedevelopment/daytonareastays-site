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
    '/dayton-area-guide': { homeNames: true, guide: true } };
  /* Step 3 + 4 (Tony Dec 3): the 12 guide/landing pages + Privacy, PREVIEW ONLY (?das-warm-page=1) until Tony says go live */
  PAGES['/family-coming-to-dayton'] = { homeNames: true, preview: true };
  PAGES['/weddings-and-events-lodging'] = { homeNames: true, preview: true };
  PAGES['/stay-near-wright-patterson-afb'] = { homeNames: true, preview: true };
  PAGES['/stay-near-air-force-museum'] = { homeNames: true, preview: true };
  PAGES['/places-to-stay-near-cedarville-university'] = { homeNames: true, preview: true };
  PAGES['/xenia-bike-trail-lodging'] = { homeNames: true, preview: true };
  PAGES['/great-miami-river-trail'] = { homeNames: true, preview: true };
  PAGES['/dayton-youth-sports-tournament-lodging'] = { homeNames: true, preview: true };
  PAGES['/one-excellent-weekend-in-dayton'] = { homeNames: true, preview: true };
  PAGES['/what-to-do-on-a-rainy-day-in-dayton'] = { homeNames: true, preview: true };
  PAGES['/corporate-military-relocation-stays'] = { homeNames: true, preview: true };
  PAGES['/4-paws-for-ability-lodging-xenia'] = { homeNames: true, preview: true };
  PAGES['/privacy-policy'] = { homeNames: true, preview: true }; /* preview: true = only with ?das-warm-page=1, even when LIVE */
  function path() { return location.pathname.replace(/\/$/, '') || '/'; }
  function flag(cfg) {
    try {
      var m = location.search.match(/[?&]das-warm-page=([01])/);
      if (m) { if (m[1] === '1') sessionStorage.setItem(KEY, '1'); else sessionStorage.removeItem(KEY); }
      return (LIVE && !cfg.preview) || sessionStorage.getItem(KEY) === '1';
    } catch (e) { return (LIVE && !cfg.preview) || /[?&]das-warm-page=1/.test(location.search); }
  }
  function nextOn() { /* second preview for new guide sections: ?das-guide-next=1 turns it on, =0 off */
    try { var m = location.search.match(/[?&]das-guide-next=([01])/); if (m) { if (m[1] === '1') sessionStorage.setItem('das-guide-next', '1'); else sessionStorage.removeItem('das-guide-next'); }
      return sessionStorage.getItem('das-guide-next') === '1'; } catch (e) { return /[?&]das-guide-next=1/.test(location.search); }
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
  /* ---------- Dayton Area Guide redesign (Tony, Dec 2, 2026: items 1–6) ----------
     1. "Nearest home" on each attraction  2. one homes strip + "More" on long text  3. sticky category bar
     4. photos on attraction cards (free-license Wikimedia Commons photos, credited)  5. events from the list below
     (expired ones hide themselves)  6. one heading style.
     To update events: edit EVENTS (start/end as YYYY-MM-DD). Drive times: OpenStreetMap routing, no traffic, Dec 2, 2026. */
  var NEAR = { /* venue: [home path, minutes] */
    afm: ['/deer-bluff-landing-huber-heights', 14], carillon: ['/koi-house-kettering', 8], dai: ['/koi-house-kettering', 12],
    packard: ['/koi-house-kettering', 9], boonshoft: ['/koi-house-kettering', 15], clifton: ['/tandem-trails-retreat-xenia', 18],
    youngs: ['/tandem-trails-retreat-xenia', 12], ys: ['/tandem-trails-retreat-xenia', 11], schuster: ['/koi-house-kettering', 10],
    ballpark: ['/koi-house-kettering', 10], onpar: ['/meadow-run-retreat', 7], fraze: ['/koi-house-kettering', 3],
    rose: ['/deer-bluff-landing-huber-heights', 9], round1: ['/meadow-run-retreat', 11], grist: ['/koi-house-kettering', 9],
    cox: ['/the-arbor-hideaway-west-carrollton', 4], udarena: ['/koi-house-kettering', 11] };
  var VENUES = [ /* card title pattern -> venue */
    [/air force museum|museum of the u\.?s\.? air force/i, 'afm'], [/carillon/i, 'carillon'], [/dayton art institute/i, 'dai'],
    [/packard/i, 'packard'], [/boonshoft/i, 'boonshoft'], [/clifton mill/i, 'clifton'], [/young.s jersey dairy/i, 'youngs'],
    [/^yellow springs/i, 'ys'], [/^dayton live/i, 'schuster'], [/dragons/i, 'ballpark'], [/pins mechanical/i, 'ballpark'],
    [/on par/i, 'onpar'], [/fraze/i, 'fraze'], [/rose music/i, 'rose'], [/round1|round one/i, 'round1'], [/^grist$/i, 'grist'],
    [/five rivers metroparks/i, 'cox'] ];
  var C = 'https://upload.wikimedia.org/wikipedia/commons/thumb/';
  var U = 'https://images.unsplash.com/'; /* Unsplash License: free to use, credit appreciated */
  var PHOTOS = { /* venue: [image, credit, license, Commons file] */
    carillon: [C + '7/7f/Deeds_Carillon_Carillon_Historical_Park_Dayton_Ohio.jpg/960px-Deeds_Carillon_Carillon_Historical_Park_Dayton_Ohio.jpg', 'Jsteeber', 'CC BY-SA 4.0', 'Deeds_Carillon_Carillon_Historical_Park_Dayton_Ohio.jpg'],
    dai: [C + '7/72/The_Dayton_Art_Institute%2C_Belmonte_Park%2C_Grafton_Hill%2C_Dayton%2C_OH.jpg/960px-The_Dayton_Art_Institute%2C_Belmonte_Park%2C_Grafton_Hill%2C_Dayton%2C_OH.jpg', 'Warren LeMay', 'CC BY-SA 2.0', 'The_Dayton_Art_Institute,_Belmonte_Park,_Grafton_Hill,_Dayton,_OH.jpg'],
    packard: [C + '2/23/1937_Packard_Coupe.jpg/960px-1937_Packard_Coupe.jpg', "Don O'Brien", 'CC BY 2.0', '1937_Packard_Coupe.jpg'],
    boonshoft: [C + 'c/c6/Boonshoftmuseumof_discovery1.JPG/960px-Boonshoftmuseumof_discovery1.JPG', 'Texas141', 'CC BY-SA 3.0', 'Boonshoftmuseumof_discovery1.JPG'],
    clifton: [C + 'f/f9/Clifton_Mill_in_Clifton%2C_Ohio_2.jpg/960px-Clifton_Mill_in_Clifton%2C_Ohio_2.jpg', 'Eoline', 'CC0', 'Clifton_Mill_in_Clifton,_Ohio_2.jpg'],
    ys: [C + '8/8e/Yellow_Springs_Station.jpg/960px-Yellow_Springs_Station.jpg', 'Jamie Holly', 'CC BY-SA 2.0', 'Yellow_Springs_Station.jpg'],
    schuster: [C + 'f/f8/Schuster_Center_2017.jpg/960px-Schuster_Center_2017.jpg', 'TastyPoutine', 'CC BY-SA 4.0', 'Schuster_Center_2017.jpg'],
    ballpark: [C + 'e/eb/Day_Air_Ballpark.jpg/960px-Day_Air_Ballpark.jpg', 'Godrags01', 'CC BY-SA 4.0', 'Day_Air_Ballpark.jpg'],
    fraze: [C + '8/8e/Frazeentrance.jpg/960px-Frazeentrance.jpg', 'Coastermom', 'CC BY 3.0', 'Frazeentrance.jpg'],
    onpar: [C + '3/36/Duckpin_bowling_in_Pittsburgh_02.jpg/960px-Duckpin_bowling_in_Pittsburgh_02.jpg', 'Nosferattus', 'CC0', 'Duckpin_bowling_in_Pittsburgh_02.jpg'],
    cox: [C + '1/18/CoxArboretum_MetroPark2.jpeg/960px-CoxArboretum_MetroPark2.jpeg', 'Gisela A.', 'CC BY 2.0', 'CoxArboretum_MetroPark2.jpeg'],
    afm: [C + '5/5a/United_States_Air_Force_-_Northrop_Grumman_B-2_Spirit_Stealth_Bomber_4.jpg/960px-United_States_Air_Force_-_Northrop_Grumman_B-2_Spirit_Stealth_Bomber_4.jpg', 'James St. John', 'CC BY 2.0', 'United_States_Air_Force_-_Northrop_Grumman_B-2_Spirit_Stealth_Bomber_4.jpg'],
    youngs: [U + 'photo-1726054625412-796b67492050?w=960&q=75&auto=format&fit=crop', 'Meg Jenson', 'Unsplash', 'https://unsplash.com/photos/ZUcI_fFhG5k'],
    rose: [U + 'photo-1584521347968-ebb12c65f9bd?w=960&q=75&auto=format&fit=crop', 'Unsplash', 'Unsplash', 'https://unsplash.com/photos/PRakfbPONWU'],
    round1: [U + 'photo-1553640627-57a6de3bf0ff?w=960&q=75&auto=format&fit=crop', 'Matt & Chris Pua', 'Unsplash', 'https://unsplash.com/photos/_aSOc5RT-8U'] };
  /* Events come from the shared list in src/events.js (refreshed every 3 days); the list below is only a fallback. */
  var EVENTS_UPDATED = (window.DAS_EVENTS && DAS_EVENTS.updated) || 'Dec. 2, 2026';
  var EVENTS = (window.DAS_EVENTS && DAS_EVENTS.list) || [ /* start, end, title, where, when, url */
    ['2026-11-24', '2026-12-30', 'A Carillon Christmas', 'Carillon Historical Park · Dayton', 'Evenings from 5 p.m. · Closed Dec. 24–25', 'https://www.daytonhistory.org/'],
    ['2026-11-27', '2026-12-30', 'Legendary Lights of Clifton Mill', 'Historic Clifton Mill · Clifton', 'Nightly, 6–9 p.m. · Check the site for final dates', 'https://cliftonmill.com/christmas-lights'],
    ['2026-11-13', '2027-01-02', 'Deck the Diamond', 'Day Air Ballpark · Dayton', 'Dec. 5–6, then nightly Dec. 8–Jan. 2 (not Christmas)', 'https://www.dragonsdeckthediamond.com/'],
    ['2026-11-12', '2026-12-28', 'Santa Claus: The Musical / The Gift of Christmas', 'La Comedia Dinner Theatre · Springboro', 'Selected performances', 'https://www.lacomedia.com/'],
    ['2026-10-17', '2027-01-10', 'Wall Power! Spectacular Quilts', 'Dayton Art Institute · Dayton', 'Exhibition through Jan. 10', 'https://www.daytonartinstitute.org/'],
    ['2026-12-04', '2026-12-06', 'A Christmas Story: The Musical', 'Schuster Center · Dayton', 'Dec. 4–6', 'https://www.daytonlive.org/events/christmas-story/'],
    ['2026-12-11', '2026-12-20', 'The Nutcracker', 'Dayton Ballet & Dayton Philharmonic · Schuster Center', 'Dec. 11–13 and 18–20', 'https://www.daytonlive.org/events/nutcracker/'],
    ['2026-12-12', '2026-12-12', 'Flyers Men’s Basketball vs. South Florida', 'UD Arena · Dayton', 'Tip time to be announced', 'https://daytonflyers.com/sports/mens-basketball/schedule'],
    ['2026-12-13', '2026-12-13', 'Two Worlds: Above and Below the Sea', 'Victoria Theatre · Dayton', 'David Doubilet & Jennifer Hayes', 'https://www.daytonlive.org/'],
    ['2026-12-15', '2026-12-15', 'Flyers Men’s Basketball vs. UT Rio Grande Valley', 'UD Arena · Dayton', 'Tip time to be announced', 'https://daytonflyers.com/sports/mens-basketball/schedule'],
    ['2026-12-16', '2026-12-16', 'Handel’s Messiah', 'Dayton Philharmonic · Schuster Center', 'One night only', 'https://www.daytonlive.org/events/handels-messiah/'],
    ['2026-12-23', '2026-12-23', 'Flyers Men’s Basketball vs. Southeastern Louisiana', 'UD Arena · Dayton', 'Tip time to be announced', 'https://daytonflyers.com/sports/mens-basketball/schedule'] ];
  /* ---- Guide, round 2 (Dec 2, 2026). Live Dec 2 (Tony). Renee's tip drafts only show with ?das-guide-next=1 until she approves ---- */
  function track(name, params) { try { if (typeof window.gtag === 'function') window.gtag('event', name, params); } catch (e) {} }
  function track0() {
    if (window.__dwpTrack) return;
    window.__dwpTrack = 1;
    document.addEventListener('click', function (e) {
      var a = e.target.closest ? e.target.closest('a,button') : null;
      if (!a || !a.closest('#page, .dwp-catbar')) return;
      var t = a.classList.contains('dwp-near') ? 'nearest_home'
        : a.closest('.dwp-catbar') ? (a.classList.contains('dwp-catbar-cta') ? 'catbar_cta' : 'catbar')
        : a.closest('.dwp-trip') ? 'trip_card'
        : a.classList.contains('dwp-guide-link') ? 'stay_guide'
        : a.closest('.das-stay-tile') || a.classList.contains('das-stay-tile') ? 'home_tile'
        : a.closest('.dwp-ev, .dwp-events') ? 'event'
        : a.classList.contains('dwp-more') ? 'read_more'
        : a.closest('#dwp-know') ? 'know_before'
        : (a.hostname && a.hostname !== location.hostname) ? 'outbound' : 'internal';
      track('guide_click', { click_type: t, link_text: (a.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 90), link_url: a.href || '' });
    }, true);
    window.addEventListener('blur', function () { /* a click inside the OwnerRez date search moves focus into its frame */
      var f = document.activeElement;
      if (f && f.tagName === 'IFRAME' && /ownerrez/.test(f.src || '') && !window.__dwpDates) { window.__dwpDates = 1; track('guide_date_search', { click_type: 'date_search' }); }
    });
  }
  var STAYGUIDE = { /* venue: [guide page, link text] */
    afm: ['/stay-near-air-force-museum', 'Where to stay near the Air Force Museum'],
    ys: ['/xenia-bike-trail-lodging', 'Where to stay near the bike trails'],
    clifton: ['/places-to-stay-near-cedarville-university', 'Where to stay near Cedarville'],
    youngs: ['/places-to-stay-near-cedarville-university', 'Where to stay near Cedarville'],
    carillon: ['/great-miami-river-trail', 'Stay near the Great Miami River Trail'],
    boonshoft: ['/what-to-do-on-a-rainy-day-in-dayton', 'More rainy-day ideas'],
    dai: ['/what-to-do-on-a-rainy-day-in-dayton', 'More rainy-day ideas'],
    packard: ['/what-to-do-on-a-rainy-day-in-dayton', 'More rainy-day ideas'],
    ballpark: ['/dayton-youth-sports-tournament-lodging', 'Staying for a tournament weekend'] };
  var TIPS = { /* approved by Renee, Dec 2, 2026 */
    afm: 'Plan at least half a day and wear comfortable shoes; the galleries add up to a lot of walking. Admission and parking are free, 9 a.m. to 5 p.m. daily.',
    youngs: 'Go on a nice evening: get a cone, visit the animals, then play mini golf. Weekday evenings are calmer than summer weekends.',
    onpar: 'Our go-to backup for a cold or rainy night. Reserve a lane ahead on Friday and Saturday.',
    grist: 'Small dining room, so make a reservation, especially on weekends.',
    cox: 'For an easy family outing, climb the Tree Tower at Cox Arboretum. It takes a few minutes, the view is great, and it is free.',
    ys: 'Park once and walk the downtown shops, then hike Glen Helen or Clifton Gorge nearby. Weekends are the busiest.' };
  var TRIPS = [ /* [title, page, photo venue, line, extra link] */
    ['Visiting family', '/family-coming-to-dayton', 'youngs', 'A home near the people you came to see, with room for everyone.'],
    ['A weekend in Dayton', '/one-excellent-weekend-in-dayton', 'carillon', 'Our two-day plan: museums, food and the river.'],
    ['Air Force Museum & Wright-Patt', '/stay-near-air-force-museum', 'afm', 'Free museum; our closest home is about 14 minutes away.', ['/stay-near-wright-patterson-afb', 'Wright-Patterson AFB']],
    ['Youth sports weekends', '/dayton-youth-sports-tournament-lodging', 'ballpark', 'Room for the team family, with game rooms for downtime.'],
    ['Bike trails', '/xenia-bike-trail-lodging', 'ys', 'The Xenia trail hub and the Little Miami Scenic Trail.', ['/great-miami-river-trail', 'Great Miami River Trail']],
    ['Weddings & big events', '/weddings-and-events-lodging', 'rose', 'Stay together under one roof instead of three hotel rooms.'],
    ['Rainy-day ideas', '/what-to-do-on-a-rainy-day-in-dayton', 'boonshoft', 'Indoor plans for kids and grown-ups.'],
    ['College visits', '/places-to-stay-near-cedarville-university', 'clifton', 'Cedarville, Wright State and the University of Dayton.'] ];
  function guideNext(main, strip, tipsOn) {
    if (document.getElementById('dwp-trips')) return;
    document.documentElement.classList.add('dwp-next');
    /* #4 trip types, above the events */
    var evs = document.getElementById('dayton-guest-events');
    if (evs) {
      var tr = el('section', 'dwp-trips', '<div class="dwp-wrap"><p class="dwp-kicker">Plan your trip</p><h2>What brings you to Dayton?</h2>' +
        '<p class="dwp-sub">Pick your reason for visiting. Each guide has where to stay, what to do and how far it is from our homes.</p><div class="dwp-trip-grid">' +
        TRIPS.map(function (t) {
          var ph = PHOTOS[t[2]];
          return '<div class="dwp-trip"><a class="dwp-trip-main" href="' + t[1] + '">' + (ph ? '<img src="' + ph[0] + '" alt="" loading="lazy" decoding="async">' : '') +
            '<span class="dwp-trip-copy"><strong>' + DAS.esc(t[0]) + ' <span aria-hidden="true">→</span></strong><span>' + DAS.esc(t[3]) + '</span></span></a>' +
            (t[4] ? '<a class="dwp-trip-also" href="' + t[4][0] + '">Also: ' + DAS.esc(t[4][1]) + '</a>' : '') +
            (ph ? '<span class="dwp-trip-cred">Photo: ' + DAS.esc(ph[1] === ph[2] ? ph[1] : ph[1] + ' · ' + ph[2]) + '</span>' : '') + '</div>';
        }).join('') + '</div><p class="dwp-trip-more">Also: <a href="/corporate-military-relocation-stays">Work, military &amp; longer stays</a> · <a href="/4-paws-for-ability-lodging-xenia">4 Paws for Ability families</a></p></div>');
      tr.id = 'dwp-trips';
      evs.parentNode.insertBefore(tr, evs);
    }
    /* #2 Renee's tips (drafts) and #7 links to the stay-near guides */
    var cards = main.querySelectorAll('#das-dayton-shortlist .shortlist-card, #attractions article, #entertainment article');
    for (var c = 0; c < cards.length; c++) {
      var card = cards[c], h3 = card.querySelector('h3');
      if (!h3) continue;
      var v = venueOf(h3.textContent.trim());
      if (!v) continue;
      var chip = card.querySelector('.dwp-near');
      if (tipsOn && TIPS[v.key] && card.classList.contains('shortlist-card') && !card.querySelector('.dwp-tip')) {
        var p0 = card.querySelector('p');
        var tip = el('p', 'dwp-tip', '<b>Renee’s tip</b> ' + DAS.esc(TIPS[v.key]));
        if (p0) p0.parentNode.insertBefore(tip, p0.nextSibling); else card.insertBefore(tip, chip);
      }
      var sg = STAYGUIDE[v.key];
      if (sg && !/pins/i.test(h3.textContent) && !card.querySelector('.dwp-guide-link') && sg[0] !== location.pathname) {
        var gl = el('a', 'dwp-guide-link', DAS.esc(sg[1]) + ' <span aria-hidden="true">→</span>');
        gl.href = sg[0];
        if (chip) card.insertBefore(gl, chip); else card.appendChild(gl);
      }
    }
    var bike = document.getElementById('suggested-trail-rides');
    if (bike && !bike.querySelector('.dwp-guide-link')) {
      var bl = el('p', 'dwp-guide-links', '<a class="dwp-guide-link" href="/xenia-bike-trail-lodging">Where to stay near the Xenia trails →</a><a class="dwp-guide-link" href="/great-miami-river-trail">Great Miami River Trail guide →</a>');
      bike.appendChild(bl);
    }
    /* #6 date search across all homes, right after the homes strip */
    if (strip && !document.getElementById('dwp-book')) {
      var bk = el('section', 'dwp-book', '<div class="dwp-book-card"><h2>Check dates across all ' + DAS.homes.length + ' homes</h2>' +
        '<p>Pick your dates and group size to see which homes are open, with the full price before you book.</p>' +
        '<div class="ownerrez-widget" data-widget-type="Dayton Properties Search - Availability/Property Search" data-widgetid="a4ef5c4c0f704efdb944559bc694f1c2"></div></div>');
      bk.id = 'dwp-book';
      var slx = document.getElementById('das-dayton-shortlist') || strip;
      slx.parentNode.insertBefore(bk, slx.nextSibling);
      var have = false, ss = document.scripts;
      for (var i = 0; i < ss.length; i++) if (/app\.ownerrez\.com\/widget\.js/.test(ss[i].src)) have = true;
      if (!have) { var sc = document.createElement('script'); sc.src = 'https://app.ownerrez.com/widget.js'; sc.async = true; document.body.appendChild(sc); }
      else if (window.OwnerRez && OwnerRez.widgets && typeof OwnerRez.widgets.init === 'function') { try { OwnerRez.widgets.init(); } catch (e) {} }
    }
    /* #5 know before you go, above the map */
    var mapSec = document.querySelector('.dayton-map-section');
    if (mapSec && !document.getElementById('dwp-know')) {
      var tiles = [
        ['✈', 'Flying in', '<ul><li><b>Dayton (DAY):</b> about 20–40 min from our homes</li><li><b>Cincinnati (CVG):</b> about 1 hr 20 min–1 hr 40 min</li><li><b>Columbus (CMH):</b> about 1 hr 20 min–1 hr 45 min</li></ul><p class="dwp-note">Drive times without traffic.</p>'],
        ['🚗', 'Getting around', '<p>Plan on a car. Our homes are about 10–25 minutes from downtown Dayton, and the big sights are spread across the region. Greater Dayton RTA runs city buses, and Uber and Lyft both operate here.</p>'],
        ['🅿', 'Parking', '<p>Free parking at every one of our homes. The Air Force Museum and the MetroParks have free lots. Downtown has more than 13,000 spaces, and the city’s Oregon District Garage has a low evening rate.</p>'],
        ['☀', 'Weather by season', '<ul><li><b>Winter:</b> highs near 37–42°F; about 20 inches of snow Dec.–Feb. in a normal year</li><li><b>Spring:</b> April highs near 65°F</li><li><b>Summer:</b> July highs near 86°F and humid</li><li><b>Fall:</b> September highs near 79°F</li></ul><p class="dwp-note">National Weather Service 1991–2020 normals for Dayton.</p>'],
        ['★', 'Free things to do', '<ul><li><a href="https://www.nationalmuseum.af.mil/Visit/" target="_blank" rel="noopener">Air Force Museum</a>: free admission and parking, 9–5 daily</li><li><a href="https://www.metroparks.org/" target="_blank" rel="noopener">Five Rivers MetroParks</a>, including Cox Arboretum’s Tree Tower</li><li><a href="https://www.nps.gov/daav/" target="_blank" rel="noopener">Dayton Aviation Heritage park</a>: the Wright Cycle Company and Huffman Prairie</li><li>The Great Miami River and Little Miami trails</li></ul>'] ];
      var kn = el('section', 'dwp-know', '<div class="dwp-wrap"><p class="dwp-kicker">Good to know</p><h2>Know before you go</h2><div class="dwp-know-grid">' +
        tiles.map(function (t) { return '<div class="dwp-know-tile"><h3><span aria-hidden="true">' + t[0] + '</span> ' + t[1] + '</h3>' + t[2] + '</div>'; }).join('') + '</div></div>');
      kn.id = 'dwp-know';
      mapSec.parentNode.insertBefore(kn, mapSec);
    }
  }
  var MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  function d8(s) { var p = s.split('-'); return new Date(+p[0], +p[1] - 1, +p[2]); }
  function homeBy(p) { for (var i = 0; i < DAS.homes.length; i++) if (DAS.homes[i].path === p) return DAS.homes[i]; return null; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }
  function venueOf(title) {
    for (var i = 0; i < VENUES.length; i++) if (VENUES[i][0].test(title)) return { key: VENUES[i][1], label: VENUES[i][2] || '' };
    return null;
  }
  function guide() {
    if (document.querySelector('.dwp-catbar')) return;
    var main = document.querySelector('.da-guide.das-guide-main');
    if (!main) return;
    document.documentElement.classList.add('dwp-guide');
    /* 2a. one homes strip (all our homes, site order); the repeats further down are hidden */
    var strips = document.querySelectorAll('.das-stay-strip');
    for (var s = 1; s < strips.length; s++) {
      strips[s].classList.add('dwp-hide');
      var pv = strips[s].previousElementSibling, nx = strips[s].nextElementSibling; /* rejoin the card grid the strip used to split */
      if (pv && nx && pv.classList.contains('cards') && nx.classList.contains('cards')) { while (nx.firstChild) pv.appendChild(nx.firstChild); nx.classList.add('dwp-hide'); }
    }
    if (strips[0]) {
      var order = window.DAS_ORDER || [], homes = DAS.homes.slice().sort(function (a, b) {
        var i = order.indexOf(a.path), j = order.indexOf(b.path); return (i < 0 ? 99 : i) - (j < 0 ? 99 : j);
      }).filter(function (h) { return h.card && h.card.img; });
      var hd = strips[0].querySelector('.das-stay-heading'), grid = strips[0].querySelector('.das-stay-grid');
      if (hd) hd.textContent = 'Stay close to it all: our ' + homes.length + ' Dayton-area homes';
      if (grid) {
        grid.classList.add('dwp-stay-grid');
        grid.innerHTML = homes.map(function (h) {
          return '<a class="das-stay-tile" href="' + DAS.esc(h.path) + '"><img src="' + DAS.esc(h.card.img) + '" alt="' + DAS.esc(h.card.alt || h.name) + '" loading="lazy" decoding="async">' +
            '<span class="das-stay-copy"><strong>' + DAS.esc(h.name) + ' <span aria-hidden="true" class="das-stay-arrow">→</span></strong><span class="das-stay-city">' + DAS.esc(h.city) + '</span>' +
            '<span class="das-stay-details">' + h.bedrooms + ' bedrooms · ' + h.bathrooms + ' bath' + (h.bathrooms == 1 ? '' : 's') + ' · sleeps ' + h.sleeps + '</span></span></a>';
        }).join('');
      }
    }
    /* 1 + 4. nearest home and photo on each attraction card */
    var cards = main.querySelectorAll('#das-dayton-shortlist .shortlist-card, #attractions article, #entertainment article');
    for (var c = 0; c < cards.length; c++) {
      var card = cards[c], h3 = card.querySelector('h3');
      if (!h3 || card.querySelector('.dwp-near')) continue;
      var v = venueOf(h3.textContent.trim());
      if (!v) continue;
      var n = NEAR[v.key], home = n && homeBy(n[0]);
      if (home) {
        var near = el('a', 'dwp-near', '<span class="dwp-near-ic" aria-hidden="true">⌂</span>' + (v.label ? DAS.esc(v.label) + ': ' : '') + 'about ' + n[1] + ' min from <b>' + DAS.esc(home.name) + '</b>');
        near.href = home.path;
        var more = card.querySelector('a.more, a:last-of-type');
        if (more && more.parentNode === card) card.insertBefore(near, more); else card.appendChild(near);
      }
      var ph = PHOTOS[v.key];
      if (ph && card.tagName === 'ARTICLE' && !card.querySelector('img')) {
        var fig = el('figure', 'dwp-card-photo', '<img src="' + ph[0] + '" alt="' + DAS.esc(h3.textContent.trim()) + '" loading="lazy" decoding="async">' +
          '<figcaption><a href="' + (/^https?:/.test(ph[3]) ? ph[3] : 'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(ph[3])) + '" target="_blank" rel="noopener">Photo: ' + DAS.esc(ph[1] === ph[2] ? ph[1] : ph[1] + ' · ' + ph[2]) + '</a></figcaption>');
        card.insertBefore(fig, card.firstChild);
        card.classList.add('dwp-has-photo');
      }
    }
    /* 2b. long descriptions show 3 lines with a "More" button (the full text stays on the page for Google) */
    var ps = main.querySelectorAll('section article p, #more-to-explore article p');
    for (var p = 0; p < ps.length; p++) {
      var para = ps[p];
      if (para.classList.contains('dwp-clamp') || para.textContent.trim().length < 150) continue;
      para.classList.add('dwp-clamp');
      var btn = el('button', 'dwp-more', 'More');
      btn.type = 'button';
      btn.addEventListener('click', (function (pp) { return function (e) {
        var open = pp.classList.toggle('dwp-open'); e.currentTarget.textContent = open ? 'Less' : 'More';
      }; })(para));
      para.parentNode.insertBefore(btn, para.nextSibling);
    }
    guideNext(main, strips[0], true); /* live Dec 2 (Tony); Renee's tips approved Dec 2 */
    track0();
    /* 5. events */
    events();
    /* 3. category bar that stays at the top while scrolling */
    var map = document.querySelector('.dayton-map-section');
    if (map && !map.id) map.id = 'dwp-map';
    var links = [['dwp-trips', 'Trip ideas'], ['dayton-guest-events', 'Events'], ['das-dayton-shortlist', 'Top 6'], ['attractions', 'Attractions'], ['entertainment', 'Entertainment'],
      ['restaurants', 'Food'], ['more-to-explore', 'Outdoors & more'], ['dwp-know', 'Know before'], [map ? map.id : '', 'Map']].filter(function (l) { return l[0] && document.getElementById(l[0]); });
    var bar = el('nav', 'dwp-catbar', '<div class="dwp-catbar-in">' + links.map(function (l) { return '<a href="#' + l[0] + '" data-id="' + l[0] + '">' + l[1] + '</a>'; }).join('') +
      '<a class="dwp-catbar-cta" href="/properties">See our homes</a></div>');
    bar.setAttribute('aria-label', 'Guide sections');
    document.body.appendChild(bar);
    var hero = document.querySelector('.guide-hero');
    function spy() {
      var show = !hero || hero.getBoundingClientRect().bottom < 0;
      bar.classList.toggle('dwp-on', show);
      var cur = '';
      links.forEach(function (l) { var t = document.getElementById(l[0]); if (t && t.getBoundingClientRect().top < 140) cur = l[0]; });
      var as = bar.querySelectorAll('a[data-id]');
      for (var i = 0; i < as.length; i++) as[i].classList.toggle('dwp-cur', as[i].getAttribute('data-id') === cur);
    }
    window.addEventListener('scroll', spy, { passive: true });
    spy();
  }
  function events() {
    var box = document.getElementById('dayton-guest-events');
    if (!box || box.querySelector('.dwp-events')) return;
    var today = new Date(); today.setHours(0, 0, 0, 0);
    var horizon = new Date(today.getTime() + 60 * 864e5);
    var list = EVENTS.filter(function (e) { return d8(e[1]) >= today && d8(e[0]) <= horizon; })
      .sort(function (a, b) { var A = d8(a[0]) < today ? today : d8(a[0]), B = d8(b[0]) < today ? today : d8(b[0]); return A - B || d8(a[1]) - d8(b[1]); });
    /* hide the old hand-typed list */
    var kids = box.children;
    for (var k = 0; k < kids.length; k++) if (!/^H2$/.test(kids[k].tagName) && !kids[k].classList.contains('dge-sub')) kids[k].classList.add('dwp-hide');
    var wrap = el('div', 'dwp-events');
    if (!list.length) {
      wrap.innerHTML = '<p class="dwp-ev-note">New events are on the way. In the meantime, see <a href="#attractions">the top attractions</a> below.</p>';
    } else {
      wrap.innerHTML = '<p class="dwp-ev-note">Updated ' + EVENTS_UPDATED + ' · Dates and times can change, so check the official site before you go.</p><div class="dwp-ev-list">' +
        list.map(function (e, i) {
          var s = d8(e[0]), f = d8(e[1]), on = s <= today && f > s;
          var badge = on ? '<span class="dwp-ev-m">Now</span><strong>thru</strong><span class="dwp-ev-m">' + MON[f.getMonth()] + ' ' + f.getDate() + '</span>'
            : '<span class="dwp-ev-m">' + MON[s.getMonth()] + '</span><strong>' + s.getDate() + (f > s && f.getMonth() === s.getMonth() ? '–' + f.getDate() : '') + '</strong>' + (f > s && f.getMonth() !== s.getMonth() ? '<span class="dwp-ev-m">–' + MON[f.getMonth()] + ' ' + f.getDate() + '</span>' : '');
          return '<article class="dwp-ev' + (i >= 6 ? ' dwp-ev-extra' : '') + '"><div class="dwp-ev-date">' + badge + '</div><div class="dwp-ev-info"><h3>' + DAS.esc(e[2]) + '</h3><p>' + DAS.esc(e[3]) + ' · ' + DAS.esc(e[4]) + '</p></div>' +
            '<a class="dwp-ev-link" href="' + e[5] + '" target="_blank" rel="noopener">Details ↗</a></article>';
        }).join('') + '</div>' + (list.length > 6 ? '<button type="button" class="dwp-more dwp-ev-all">Show all ' + list.length + ' events</button>' : '');
    }
    box.appendChild(wrap);
    var all = wrap.querySelector('.dwp-ev-all');
    if (all) all.addEventListener('click', function () { wrap.classList.add('dwp-ev-open'); all.remove(); });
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
    if (cfg.guide && window.DAS) guide();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
  window.addEventListener('load', function () { run(); setTimeout(run, 1500); }, { once: true });
})();
