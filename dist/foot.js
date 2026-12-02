/* Runs each original Code Injection script in the global scope, isolated like a separate <script>. */
window.__dasRun=window.__dasRun||function(id,code){try{(0,eval)(code);}catch(e){if(window.console)console.warn('[DAS] script '+id+' failed',e);}};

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

__dasRun("dayton-home-host-position-script","\n(function(){function moveHostButton(){var path=location.pathname.replace(/\\/$/,\"\")||\"/\";if(path!==\"/\"&&path!==\"/home\")return;var section=document.querySelector('section[data-section-id=\"6aa9b1df0fbc1565aa8098b1\"]');if(!section)return;var button=section.querySelector(\".fe-block-6469bef4f68973ea6d37\");var stack=section.querySelector(\".fe-block-yui_3_17_2_1_1789606215877_3236 .sqs-stack-container\");if(button&&stack&&button.parentElement!==stack)stack.appendChild(button);}if(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",moveHostButton);else moveHostButton();window.addEventListener(\"load\",moveHostButton);})();\n");

__dasRun("dayton-airbnbs-remove-visible-css-fragment","\n(function(){function cleanVisibleCssFragment(){var site=document.getElementById(\"siteWrapper\");if(!site)return;var n=site.previousSibling;while(n){var prev=n.previousSibling;if(n.nodeType===3&&/content-wrapper\\{margin-bottom:-24px!important/.test(n.nodeValue||\"\"))n.remove();n=prev;}}if(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",cleanVisibleCssFragment);else cleanVisibleCssFragment();window.addEventListener(\"load\",cleanVisibleCssFragment);})();\n");

__dasRun("das-guest-improvements-20261014-script","\n(function(){\n'use strict';\nvar facts=window.DAS?DAS.factsMap():{};\nvar path=location.pathname.replace(/\\/$/,'')||'/';\nfunction el(tag,text){var e=document.createElement(tag);if(text)e.textContent=text;return e;}\nfunction addStayDetails(){\nvar f=facts[path],host=document.querySelector('main .property-detail');\nif(!f||!host||document.getElementById('das-stay-details'))return;\nvar book=host.querySelector('a[href*=\"app.ownerrez.com/widgets/\"]');if(!book)return;\nvar d=el('details');d.id='das-stay-details';d.className='das-stay-details';d.open=true;d.appendChild(el('summary','Home at a glance'));\nvar ul=el('ul');[f.capacity,f.beds].concat(f.features,['Full kitchen \u00b7 Wi-Fi','Free on-site parking']).filter(Boolean).forEach(function(t){ul.appendChild(el('li',t));});d.appendChild(ul);\nvar actions=host.querySelector('.property-top-actions');if(actions)actions.insertAdjacentElement('afterend',d);else host.appendChild(d);\nvar bar=el('nav');bar.className='das-mobile-booking';bar.setAttribute('aria-label','Quick availability');bar.appendChild(el('span',f.name));var cta=el('a','Check dates');cta.href=book.href;cta.dataset.dasLocation='mobile_sticky';cta.dataset.bookingChannel='direct';bar.appendChild(cta);document.body.appendChild(bar);\n}\nvar guides={\n'/places-to-stay-near-cedarville-university':{title:'Choose a home for your Cedarville visit',items:[['Tandem-Trails in Xenia','/tandem-trails-retreat-xenia','Sleeps 4 with a king bed and two twins; approximately 10 miles from campus.'],['Meadow Run in Beavercreek','/meadow-run-retreat','Sleeps 6 with three bedrooms for families who need more room.']],official:[['Cedarville campus visits','https://www.cedarville.edu/admissions/visit']]},\n'/stay-near-air-force-museum':{title:'Choose a home for your museum visit',items:[['Meadow Run Retreat','/meadow-run-retreat','Sleeps 6; three bedrooms, a kitchen and private hot tub.'],['Koi House of Kettering','/koi-house-kettering','Sleeps 8; theater, games and a children\u2019s playroom.'],['Deer Bluff Landing','/deer-bluff-landing-huber-heights','Sleeps 10; five beds, an arcade and a private movie room.']]},\n'/stay-near-wright-patterson-afb':{title:'Choose a home for your base visit',items:[['Meadow Run Retreat','/meadow-run-retreat','Three bedrooms and free on-site parking for up to six guests.'],['Deer Bluff Landing','/deer-bluff-landing-huber-heights','Four bedrooms and space for up to ten guests.']],note:'Confirm your base destination, gate access and commute before choosing a home. Longer-stay availability and terms require confirmation.'},\n};\nfunction addGuideDetails(){var g=guides[path],main=document.querySelector('main article');if(!g||!main||document.getElementById('das-guide-details'))return;var d=el('details');d.id='das-guide-details';d.className='das-stay-details';d.appendChild(el('summary',g.title));var ul=el('ul');g.items.forEach(function(row){var li=el('li'),a=el('a',row[0]);a.href=row[1];li.appendChild(a);li.appendChild(document.createTextNode(' \u2014 '+row[2]));ul.appendChild(li);});d.appendChild(ul);if(g.note)d.appendChild(el('p',g.note));(g.official||[]).forEach(function(row){var p=el('p'),a=el('a',row[0]);a.href=row[1];a.target='_blank';a.rel='noopener';p.appendChild(a);d.appendChild(p);});var title=main.querySelector('h1');if(title){var intro=title.nextElementSibling; (intro||title).insertAdjacentElement('afterend',d);}else main.appendChild(d);}\nfunction forwardIntent(a){var here=new URL(location.href),to=new URL(a.href);['or_arrival','or_departure','or_guests','or_adults','or_children','or_pets'].forEach(function(k){var v=here.searchParams.get(k);if(v&&(/date|arrival|departure/.test(k)?/^\\d{4}-\\d{2}-\\d{2}$/.test(v):/^\\d{1,2}$/.test(v)))to.searchParams.set(k,v);});a.href=to.href;}\nfunction listen(){document.addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(!a)return;var u;try{u=new URL(a.href);}catch(_){return;}var booking=u.hostname==='app.ownerrez.com'&&u.pathname.indexOf('/widgets/')===0;var search=u.origin===location.origin&&u.pathname==='/properties'&&(/avail|dates|stay/i.test(a.textContent)||u.hash==='#available-homes');if(booking)forwardIntent(a);var choices=a.closest('[data-booking-choices]'),channel=a.dataset.bookingChannel;if(channel&&/^(direct|google|airbnb|vrbo)$/.test(channel)&&typeof window.gtag==='function'){window.gtag('event','booking_channel_click',{property_slug:choices?choices.dataset.bookingChoices.replace(/^\\//,''):(facts[path]?path.slice(1):'portfolio'),booking_channel:channel,page_path:location.pathname,link_location:a.dataset.dasLocation||'page',measurement_version:'20261024',transport_type:'beacon'});}if((booking||search)&&typeof window.gtag==='function'){window.gtag('event',booking?'booking_link_click':'availability_search_open',{property_slug:choices?choices.dataset.bookingChoices.replace(/^\\//,''):(facts[path]?path.slice(1):'portfolio'),page_path:location.pathname,link_location:a.dataset.dasLocation||'page',transport_type:'beacon'});}},false);}\nfunction run(){addStayDetails();addGuideDetails();}\nlisten();if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();window.addEventListener('load',run,{once:true});\n})();\n");

__dasRun("inline-script","\n(function(){\nvar bookingHomes=window.DAS?DAS.bookingMap():{};\nfunction bookingChoices(slug,where){var f=bookingHomes[slug],wrap=document.createElement('nav');if(!f)return null;wrap.className='dayton-booking-choices';wrap.setAttribute('aria-label','Book '+f.name);wrap.dataset.bookingChoices=slug;[['direct','Book direct & save','No booking fees'],['google','View on Google','Compare rates'],['airbnb','Book on Airbnb',''],['vrbo','Book on Vrbo','']].forEach(function(row){if(!f[row[0]])return;var a=document.createElement('a');a.href=f[row[0]];a.className='dayton-booking-choice'+(row[0]==='direct'?' dayton-booking-choice-direct':'');a.target='_blank';a.rel='noopener noreferrer';a.style.setProperty('background',row[0]==='direct'?'#315f70':'#fff','important');a.style.setProperty('color',row[0]==='direct'?'#fff':'#315f70','important');a.style.setProperty('width','100%','important');a.style.setProperty('max-width','none','important');a.style.setProperty('margin','0','important');a.style.setProperty('min-height','65px','important');a.style.setProperty('display','flex','important');a.style.setProperty('border','1px solid #b8d3cf','important');a.dataset.bookingChannel=row[0];a.dataset.dasLocation=where;a.setAttribute('aria-label',row[1]+' \u2014 '+f.name);var label=document.createElement('span');label.textContent=row[1]+' \u2197';a.appendChild(label);if(row[2]){var tag=document.createElement('small');tag.textContent=row[2];a.appendChild(tag);}wrap.appendChild(a);});return wrap;}\nfunction addBookingChoices(){var slug=location.pathname.replace(/\\/$/,'')||'/';document.querySelectorAll('.dayton-property-card,.cmr-tile,#guide-local-homes .guide-home').forEach(function(card){if(card.querySelector('[data-booking-choices]'))return;var link=Array.from(card.querySelectorAll('a[href]')).find(function(a){return bookingHomes[new URL(a.href,location.href).pathname];});if(!link)return;var key=new URL(link.href,location.href).pathname,actions=card.querySelector('.dayton-card-actions,.cmr-tile-actions'),host=card.querySelector('.guide-home-content')||card;if(actions)actions.querySelectorAll('a[href*=\"app.ownerrez.com/widgets/\"]').forEach(function(a){a.remove();});host.appendChild(bookingChoices(key,card.classList.contains('guide-home')?'guide_card':'property_card'));});var detail=document.querySelector('main .property-detail');if(bookingHomes[slug]&&detail&&!detail.querySelector('[data-booking-choices]')){var glance=document.getElementById('das-stay-details')||detail.querySelector('.property-top-actions');if(glance)glance.insertAdjacentElement('afterend',bookingChoices(slug,'property_detail'));}}\nfunction alignPropertyCardTitles(){\n document.querySelectorAll('.dayton-property-card,.cmr-property-tile,.cmr-tile,#guide-local-homes .guide-home').forEach(function(card){\n  if(card.closest('[data-das-static-cards]'))return;\n  var heading=card.querySelector('h2,h3'),photo=card.querySelector('.dayton-image-wrap,.cmr-image-wrap')||card.querySelector('img');\n  var link=Array.from(card.querySelectorAll('a[href]')).find(function(a){return !a.closest('[data-booking-choices]')&&bookingHomes[new URL(a.href,location.href).pathname];});\n  if(!heading||!photo||!link)return;\n  var row=card.querySelector('.das-card-title-row,.guide-home-title-row');\n  if(!row){row=document.createElement('div');photo.insertAdjacentElement('afterend',row);}\n  row.classList.add('das-card-title-row');\n  row.appendChild(heading);row.appendChild(link);\n  var rowStyles={display:'flex','align-items':'center','justify-content':'center','flex-wrap':'wrap',gap:'8px 12px',width:'100%',margin:'12px 0 10px','text-align':'center'};\n  Object.keys(rowStyles).forEach(function(k){row.style.setProperty(k,rowStyles[k],'important');});\n  heading.style.setProperty('margin','0','important');\n  heading.style.setProperty('font-size','18px','important');\n  heading.style.setProperty('width','auto','important');\n  heading.style.setProperty('flex','0 1 auto','important');\n  heading.style.setProperty('line-height','1.3','important');\n  link.textContent='View this home \u2197';link.classList.add('das-card-view');\n  var buttonStyles={height:'24px','min-height':'24px','max-height':'24px',padding:'3px 10px','line-height':'16px','font-size':'13px',width:'auto',margin:'0',display:'inline-flex','align-items':'center','justify-content':'center','box-sizing':'border-box',background:'#315f70',color:'#fff',border:'1px solid #315f70','border-radius':'5px','text-decoration':'none','white-space':'nowrap','font-weight':'600','flex':'0 0 auto'};\n  Object.keys(buttonStyles).forEach(function(k){link.style.setProperty(k,buttonStyles[k],'important');});\n  card.querySelectorAll('.dayton-card-actions,.cmr-tile-actions').forEach(function(actions){if(!actions.children.length)actions.style.setProperty('display','none','important');});\n });\n}\nfunction compactActions(){\n addBookingChoices();\n alignPropertyCardTitles();\n document.querySelectorAll('.dayton-card-actions a,.cmr-tile-actions a').forEach(function(a){\n \u00a0var current=a.textContent.trim();\n \u00a0if(current==='View property details')a.textContent='View details';\n \u00a0if(current==='Check availability and book direct')a.textContent='Book direct';\n });\n var panel=document.querySelector('#footer-sections .planning-links');\n if(!panel)return;\n var labels={'/stay-near-wright-patterson-afb':'Wright-Patterson AFB','/stay-near-air-force-museum':'Air Force Museum','/places-to-stay-near-cedarville-university':'Cedarville University','/xenia-bike-trail-lodging':'Xenia bike trails'};\n panel.querySelectorAll('.link-grid a').forEach(function(a){var label=labels[a.getAttribute('href')];if(label&&a.textContent!==label)a.textContent=label;});\n var p=panel.querySelector('p');if(p)p.textContent='Stay close to what brings you here.';\n}\nif(document.readyState==='loading')document.addEventListener('DOMContentLoaded',compactActions,{once:true});else compactActions();\nwindow.addEventListener('load',compactActions,{once:true});\nwindow.addEventListener('mercury:load',compactActions);\n})();\n");

__dasRun("das-footer-content-width","\n(function(){\n'use strict';\nvar frame=0,observer;\nfunction matchContent(){\nframe=0;\nvar main=document.querySelector('main#page')||document.querySelector('main'),footer=document.getElementById('footer-sections');\nif(!main||!footer)return;\nvar target=main.querySelector('.da-guide,.property-detail,.seo-guide,.cmr-page,.mbt,#dayton-home-rentals'),width=0;\nif(target){var rect=target.getBoundingClientRect(),style=getComputedStyle(target);width=rect.width-(parseFloat(style.paddingLeft)||0)-(parseFloat(style.paddingRight)||0)-(parseFloat(style.borderLeftWidth)||0)-(parseFloat(style.borderRightWidth)||0);}\nelse{var left=Infinity,right=-Infinity;main.querySelectorAll('.fluid-engine>.fe-block').forEach(function(block){var r=block.getBoundingClientRect(),s=getComputedStyle(block);if(r.width>0&&r.height>0&&s.display!=='none'&&s.visibility!=='hidden'&&(block.textContent.trim()||block.querySelector('img,form,video,iframe'))){left=Math.min(left,r.left);right=Math.max(right,r.right);}});if(isFinite(left)&&isFinite(right))width=right-left;}\nif(width>0){width=Math.min(width,footer.parentElement.clientWidth);var value=width.toFixed(2)+'px';if(footer.style.getPropertyValue('--das-footer-content-width')!==value)footer.style.setProperty('--das-footer-content-width',value);}\nif(!observer&&typeof ResizeObserver==='function'){observer=new ResizeObserver(schedule);observer.observe(main);if(target)observer.observe(target);}\n}\nfunction schedule(){if(!frame)frame=requestAnimationFrame(matchContent);}\nif(document.readyState==='loading')document.addEventListener('DOMContentLoaded',schedule,{once:true});else schedule();\nwindow.addEventListener('load',schedule,{once:true});window.addEventListener('resize',schedule,{passive:true});window.addEventListener('pageshow',schedule);\n})();\n");

__dasRun("das-property-home-strip-script","\n(function(){'use strict';var homes=window.DAS?DAS.stripList():[];\nfunction run(){var path=location.pathname.replace(/[/]$/,'');if(!homes.some(function(h){return h.href===path;}))return;var containers=document.querySelectorAll('main .sqs-code-container');var host=containers[containers.length-1];if(!host||document.getElementById('das-property-home-strip'))return;var section=document.createElement('section');section.id='das-property-home-strip';section.setAttribute('aria-labelledby','das-property-home-strip-heading');var heading=document.createElement('h2');heading.id='das-property-home-strip-heading';heading.textContent='Explore all our Dayton-area homes';section.appendChild(heading);var row=document.createElement('nav');row.className='das-home-row';row.setAttribute('aria-label','All our Dayton-area vacation rentals');homes.forEach(function(h){var a=document.createElement('a');a.className='das-home-card';a.href=h.href;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','View '+h.name+' in '+h.city);var img=document.createElement('img');img.src=h.img;img.alt=h.alt;img.width=300;img.height=180;img.loading='lazy';img.decoding='async';a.appendChild(img);var copy=document.createElement('span');copy.className='das-home-copy';var title=document.createElement('strong');title.textContent=h.name+' \u2197';copy.appendChild(title);[h.city,h.beds].forEach(function(t){var s=document.createElement('span');s.textContent=t;copy.appendChild(s);});a.appendChild(copy);row.appendChild(a);});section.appendChild(row);host.appendChild(section);}\nif(document.readyState==='loading')document.addEventListener('DOMContentLoaded',run,{once:true});else run();window.addEventListener('load',run,{once:true});window.addEventListener('mercury:load',run);\n})();\n");

__dasRun("das-ownerrez-referrer-20261117","(function(){function fix(a){if(a&&/ownerrez\\.com/.test(a.href||''))a.rel='noopener';}function all(){document.querySelectorAll('a[href*=\"ownerrez.com\"]').forEach(fix);}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',all);else all();document.addEventListener('click',function(e){fix(e.target&&e.target.closest&&e.target.closest('a'));},true);})();");

__dasRun("das-source-carry","(function(){\n try{\n  var K='dasSrc',P=new URLSearchParams(location.search),s=null;\n  try{s=JSON.parse(sessionStorage.getItem(K)||'null');}catch(e){}\n  if(!s){\n   if(P.get('utm_source')){s={source:P.get('utm_source'),medium:P.get('utm_medium')||'',campaign:P.get('utm_campaign')||''};}\n   else if(P.get('gclid')){s={source:'google',medium:'cpc',campaign:''};}\n   else{var r='';try{r=document.referrer?new URL(document.referrer).hostname.replace(/^www\\./,''):'';}catch(e){}\n    if(r&&!/daytonareastays\\.com$|daytonairbnbs\\.com$|ownerrez\\.com$/.test(r)){\n     var m=/(^|\\.)google\\.|bing\\.com$|duckduckgo\\.com$|yahoo\\.com$|ecosia\\.org$/.test(r)?'organic':/facebook\\.com$|instagram\\.com$|fb\\.me$|t\\.co$|pinterest\\.|linkedin\\.com$|tiktok\\.com$/.test(r)?'social':'referral';\n     var n=r.replace(/^(l|m|lm)\\./,'');if(/(^|\\.)google\\./.test(n))n='google';if(/facebook\\.com$|fb\\.me$/.test(n))n='facebook';if(/instagram\\.com$/.test(n))n='instagram';\n     s={source:n,medium:m,campaign:''};}\n    else{s={source:'',medium:'',campaign:''};}}\n   try{sessionStorage.setItem(K,JSON.stringify(s));}catch(e){}\n  }\n  if(!s||!s.source)return;\n  function tag(a){try{var u=new URL(a.href);if(!/ownerrez\\.com$/.test(u.hostname)||u.searchParams.get('utm_source'))return;\n   u.searchParams.set('utm_source',s.source);if(s.medium)u.searchParams.set('utm_medium',s.medium);if(s.campaign)u.searchParams.set('utm_campaign',s.campaign);a.href=u.toString();}catch(e){}}\n  document.addEventListener('mousedown',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a)tag(a);},true);\n  document.addEventListener('touchstart',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a)tag(a);},{capture:true,passive:true});\n  document.addEventListener('keydown',function(e){if(e.key==='Enter'){var a=document.activeElement&&document.activeElement.closest&&document.activeElement.closest('a[href]');if(a)tag(a);}},true);\n }catch(e){}\n})();");
