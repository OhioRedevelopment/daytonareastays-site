/* Runs each original Code Injection script in the global scope, isolated like a separate <script>. */
window.__dasRun=window.__dasRun||function(id,code){try{(0,eval)(code);}catch(e){if(window.console)console.warn('[DAS] script '+id+' failed',e);}};

/*
  Dayton Area Stays — the ONE property list.
  Every place on the site that lists our homes reads from this list:
  homepage + Properties cards, comparison table, "Explore all our homes" strip,
  booking buttons, Google listing data (schema), "Home at a glance" boxes,
  review summaries, the Properties map, and link rules.

  To add a home: copy one entry, change the values, save. To remove a home: delete its entry.
  Order here = order on the site.
*/
/* Display order for the home cards (Tony, Dec 2, 2026). Homes not named here follow, in list order. */
window.DAS_ORDER = ["/deer-bluff-landing-huber-heights", "/koi-house-kettering", "/meadow-run-retreat", "/tandem-trails-retreat-xenia", "/the-arbor-hideaway-west-carrollton", "/cottage-damore-miamisburg"];

window.DAS_HOMES = [
  {
    path: "/cottage-damore-miamisburg",
    name: "Cottage d’Amore",
    shortName: "Cottage d’Amore",
    city: "Miamisburg",
    postalCity: "Miamisburg",
    zip: "45342",
    /* City-level location only (about 1 mile) — never the home itself (Tony, Dec 8, 2026: no addresses or exact locations on the web). */
    lat: 39.64, lng: -84.29,
    mapPin: { lat: 39.64, lng: -84.29, label: "Miamisburg area" },
    bedrooms: 3, bathrooms: 2, sleeps: 6,
    beds: "1 king · 1 queen · 1 double",
    propertyKey: "560f48b335de454fa5ac0045035c7911",
    calendarWidget: "bf09c20bd33b4261bd603355b7e5f9a2", /* OwnerRez 3-month calendar widget (Dec 3, 2026) */
    direct: "https://app.ownerrez.com/widgets/dd5860016a534600b0750bad1813d210?view=form&propertyKey=560f48b335de454fa5ac0045035c7911",
    airbnb: "https://www.airbnb.com/rooms/862457541449175550",
    vrbo: "https://www.vrbo.com/2975631?dateless=true",
    google: "https://www.google.com/travel/hotels/entity/CgoQt-Ca6Mvd7pVIEAI=/overview?g2lb=43807868",
    seoDescription: "A welcoming three-bedroom, two-bath vacation rental for up to six guests in Miamisburg, Ohio, near downtown and the Great Miami River Trail.",
    seoFeatures: ["Family friendly", "Full kitchen", "Great Miami River Trail nearby", "Walkable downtown location"],
    glanceFeatures: ["Private patio and BBQ grill", "Walkable downtown Miamisburg"],
    standout: "Walkable downtown location near the Great Miami River Trail",
    parking: "Free street parking",
    review: { rating: "Airbnb verified reviews · 4.92/5", summary: "Guests consistently mention walkability, comfort, cleanliness and Renee’s attentive communication.", url: "https://www.airbnb.com/rooms/862457541449175550" },
    card: { img: "https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/fbc167be-e0dd-449b-9cc7-2cbcfc484da7/fast-7eaa6f306700465f9c5800bf15444a1d.webp?content-type=image%2Fwebp", alt: "Cottage d’Amore exterior in downtown Miamisburg" },
    badge: { text: "Guest favorite" },
    ratings: ["Airbnb verified reviews · 4.92/5", "Vrbo verified reviews · 4.90/5"],
    strip: { img: "https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/fbc167be-e0dd-449b-9cc7-2cbcfc484da7/fast-7eaa6f306700465f9c5800bf15444a1d.webp?content-type=image%2Fwebp", alt: "Cottage d’Amore exterior", beds: "3 bedrooms · 2 baths" }
  },
  {
    path: "/deer-bluff-landing-huber-heights",
    name: "Deer Bluff Landing",
    shortName: "Deer Bluff Landing",
    city: "Huber Heights",
    postalCity: "Huber Heights",
    zip: "45424",
    /* City-level location only (about 1 mile) — never the home itself (Tony, Dec 8, 2026: no addresses or exact locations on the web). */
    lat: 39.84, lng: -84.12,
    mapPin: { lat: 39.84, lng: -84.12, label: "Huber Heights area" },
    bedrooms: 4, bathrooms: 2.5, sleeps: 10,
    beds: "2 kings · 3 queens",
    propertyKey: "64767e61db4643a99ee95ecbe2ed81d7",
    calendarWidget: "5dc17cf111cc405587e5bfc98c572ec3", /* OwnerRez 3-month calendar widget (Dec 3, 2026) */
    direct: "https://app.ownerrez.com/widgets/cc4b531e5ece44579113c6f9f966e274?view=form&propertyKey=64767e61db4643a99ee95ecbe2ed81d7",
    airbnb: "https://www.airbnb.com/rooms/1676853958728910589",
    vrbo: "https://www.vrbo.com/5252567?dateless=true",
    google: "https://www.google.com/travel/hotels/entity/CgsQw4zK4vOfl9T4ARAC/overview?g2lb=43807868",
    seoDescription: "A spacious four-bedroom vacation rental for up to ten guests in Huber Heights, Ohio, with a game room and private movie room.",
    seoFeatures: ["Family friendly", "Game room", "Movie room", "Full kitchen"],
    glanceFeatures: ["Arcade game room and air hockey", "Private movie theater"],
    standout: "Game room and private movie room",
    parking: "Free on-site parking",
    review: { rating: "Airbnb verified reviews · 4.96/5", summary: "Airbnb recognizes Deer Bluff Landing as a Guest Favorite and a top 5% home based on ratings, reviews and reliability.", url: "https://www.airbnb.com/rooms/1676853958728910589" },
    card: { img: "https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/98c0df31-5010-442d-ac4d-6505d1371b6f/fast-8130ed0b240e49aea8e8ebb8352030b8.webp?content-type=image%2Fwebp", alt: "Colorful game room at Deer Bluff Landing in Huber Heights" },
    badge: { text: "Guest favorite", small: "Top 5% of homes" },
    ratings: ["Airbnb verified reviews · 4.96/5", "Vrbo verified reviews · 5.00/5"],
    strip: { img: "https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/98c0df31-5010-442d-ac4d-6505d1371b6f/fast-8130ed0b240e49aea8e8ebb8352030b8.webp?content-type=image%2Fwebp", alt: "Deer Bluff Landing game room", beds: "4 bedrooms · 2.5 baths" }
  },
  {
    path: "/koi-house-kettering",
    name: "Koi House of Kettering",
    shortName: "Koi House",
    city: "Kettering",
    postalCity: "Kettering",
    zip: "",
    /* City-level location only (about 1 mile) — never the home itself (Tony, Dec 8, 2026: no addresses or exact locations on the web). */
    lat: 39.69, lng: -84.17,
    mapPin: { lat: 39.69, lng: -84.17, label: "Kettering area" },
    bedrooms: 4, bathrooms: 2, sleeps: 8,
    beds: "2 kings · 1 queen · 1 queen Murphy bed",
    propertyKey: "49de42f59c0f4f31bdc15bce51ad6c68",
    calendarWidget: "ccca102f55954499813b7ce49ebf1568", /* OwnerRez 3-month calendar widget (Dec 3, 2026) */
    direct: "https://app.ownerrez.com/widgets/2f5fba8834994efba329938691fb8357?view=form&propertyKey=49de42f59c0f4f31bdc15bce51ad6c68",
    airbnb: "https://www.airbnb.com/rooms/1442120625005240974",
    vrbo: "https://www.vrbo.com/4644203?dateless=true",
    google: "https://www.google.com/travel/hotels/entity/CgoQoZzPtJn3-NtJEAI=/overview?g2lb=43807868",
    seoDescription: "A stylish four-bedroom, two-bath vacation rental for up to eight guests in Kettering, Ohio, featuring a theater, game room and dedicated kid zone.",
    seoFeatures: ["Family friendly", "Game room", "Home theater", "Dedicated kid zone", "Full kitchen"],
    glanceFeatures: ["Arcade game room and kids’ playroom", "Private theater and massage chair"],
    standout: "Theater, game room and kids’ zone",
    parking: "Free on-site parking",
    review: { rating: "Airbnb verified reviews · 4.95/5", summary: "Guests describe the home as neat, accurate to the listing and conveniently located near restaurants and amenities.", url: "https://www.airbnb.com/rooms/1442120625005240974" },
    card: { img: "https://uc.orez.io/i/c55689c6135b49c89d3ea516d0ac19bb-Medium", alt: "Full Kitchen with Eat-in Counter at Koi House of Kettering" },
    badge: { text: "Guest favorite" },
    ratings: ["Airbnb verified reviews · 4.95/5", "Vrbo verified reviews · 5.00/5"],
    strip: { img: "https://uc.orez.io/i/c55689c6135b49c89d3ea516d0ac19bb-Medium", alt: "Full Kitchen with Eat-in Counter at Koi House of Kettering", beds: "4 bedrooms · 2 baths" }
  },
  {
    path: "/meadow-run-retreat",
    name: "Meadow Run Retreat",
    shortName: "Meadow Run Retreat",
    city: "Beavercreek",
    postalCity: "Beavercreek",
    zip: "45434",
    /* City-level location only (about 1 mile) — never the home itself (Tony, Dec 8, 2026: no addresses or exact locations on the web). */
    lat: 39.71, lng: -84.06,
    mapPin: { lat: 39.71, lng: -84.06, label: "Beavercreek area" },
    bedrooms: 3, bathrooms: 1, sleeps: 6,
    beds: "1 king · 1 queen · 1 double",
    propertyKey: "4c6f0f23e14349d4b70930047924180c",
    calendarWidget: "5a77f9e801104223a39bb11dfe0c6a5d", /* OwnerRez 3-month calendar widget (Dec 3, 2026) */
    direct: "https://app.ownerrez.com/widgets/13ffd0de824e40d0be290a63ef161c82?view=form&propertyKey=4c6f0f23e14349d4b70930047924180c",
    airbnb: "https://www.airbnb.com/rooms/1234381288265927432",
    vrbo: "https://www.vrbo.com/4172543?dateless=true",
    google: "https://www.google.com/travel/hotels/entity/CgoQ7J7Q5Pyvl-57EAI=/overview?g2lb=43807868",
    seoDescription: "A comfortable three-bedroom Beavercreek, Ohio vacation rental for up to six guests, convenient to Wright-Patterson Air Force Base and Wright State University.",
    seoFeatures: ["Family friendly", "Full kitchen", "Residential neighborhood", "Wright-Patterson AFB access"],
    glanceFeatures: ["Private hot tub", "Fire pit and wooded yard"],
    standout: "Hot tub, fire pit and wooded setting",
    parking: "Free on-site parking",
    review: { rating: "Airbnb verified reviews · 4.92/5", summary: "Guests repeatedly mention cleanliness, comfortable beds, cozy design and Renee’s quick communication.", url: "https://www.airbnb.com/rooms/1234381288265927432" },
    card: { img: "https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/b486b38b-a649-4de1-b11e-c2edce73c4f2/fast-b0c81d458ebb4ae6a818c0c40e4ffaae.webp?content-type=image%2Fwebp", alt: "Feature kitchen at Meadow Run Retreat in Beavercreek" },
    badge: { text: "Guest favorite" },
    ratings: ["Airbnb verified reviews · 4.92/5", "Vrbo verified reviews · 4.90/5"],
    strip: { img: "https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/b486b38b-a649-4de1-b11e-c2edce73c4f2/fast-b0c81d458ebb4ae6a818c0c40e4ffaae.webp?content-type=image%2Fwebp", alt: "Kitchen at Meadow Run Retreat", beds: "3 bedrooms · 1 bath" }
  },
  {
    path: "/tandem-trails-retreat-xenia",
    name: "Tandem-Trails Retreat",
    shortName: "Tandem-Trails Retreat",
    city: "Xenia",
    postalCity: "Xenia",
    zip: "45385",
    /* City-level location only (about 1 mile) — never the home itself (Tony, Dec 8, 2026: no addresses or exact locations on the web). */
    lat: 39.68, lng: -83.93,
    mapPin: { lat: 39.68, lng: -83.93, label: "Xenia area" },
    bedrooms: 2, bathrooms: 1, sleeps: 4,
    beds: "1 king · 2 twins",
    propertyKey: "3e2909564c2842ef9290354d51fa1a88",
    calendarWidget: "c27b1823cdb94b89b24720f3e52a14ef", /* OwnerRez 3-month calendar widget (Dec 3, 2026) */
    direct: "https://app.ownerrez.com/widgets/8cd2b30b115346b882533fd97e4353fb?view=form&propertyKey=3e2909564c2842ef9290354d51fa1a88",
    airbnb: "https://www.airbnb.com/rooms/898815190848249365",
    vrbo: "https://www.vrbo.com/3492234?dateless=true",
    google: "https://www.google.com/travel/hotels/entity/CgoQt9e26aKi37osEAI=/overview?g2lb=43807868",
    seoDescription: "A welcoming two-bedroom vacation rental for up to four guests in Xenia, Ohio, with direct access to the Miami Valley bike-trail network.",
    seoFeatures: ["Family friendly", "Full kitchen", "Direct bike-trail access", "Bike-friendly location"],
    glanceFeatures: ["Direct bike-trail access", "Fire pit and BBQ grill"],
    standout: "Direct access to Xenia’s paved bike-trail network",
    parking: "Free on-site parking",
    review: { rating: "Airbnb verified reviews · 4.93/5", summary: "Guests frequently mention bike access, cleanliness, comfort, location and Renee’s hospitality.", url: "https://www.airbnb.com/rooms/898815190848249365" },
    card: { img: "https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/1c000c28-2205-4496-9dab-87e5cf682f91/fast-f952a548d08c46178fcca40efed449b6.webp?content-type=image%2Fwebp", alt: "Tandem-Trails Retreat exterior in Xenia" },
    badge: { text: "Guest favorite" },
    ratings: ["Airbnb verified reviews · 4.93/5", "Vrbo verified reviews · 5.00/5"],
    strip: { img: "https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/c453b2cc-beac-44d4-9e4b-93998e0ed294/guide-tandem-kitchen-1000.webp?content-type=image%2Fwebp", alt: "Kitchen at Tandem-Trails Retreat", beds: "2 bedrooms · 1 bath" }
  },
  {
    path: "/the-arbor-hideaway-west-carrollton",
    name: "The Arbor Hideaway",
    shortName: "The Arbor Hideaway",
    city: "West Carrollton",
    postalCity: "West Carrollton",
    zip: "45449",
    /* City-level location only (about 1 mile) — never the home itself (Tony, Dec 8, 2026: no addresses or exact locations on the web). */
    lat: 39.67, lng: -84.25,
    mapPin: { lat: 39.67, lng: -84.25, label: "West Carrollton area" },
    bedrooms: 4, bathrooms: 3, sleeps: 8,
    beds: "2 kings · 2 queens · 1 single (kids’ room)",
    bedroomsNote: "4 bedrooms + kids’ room",
    propertyKey: "a9c594a77c4d44dab899734be8e18690",
    calendarWidget: "bad8d32d647b4c458297a0c296801ade", /* OwnerRez 3-month calendar widget (Dec 3, 2026) */
    direct: "https://app.ownerrez.com/widgets/a774e04366cd443c80b293b25596cfed?view=form&propertyKey=a9c594a77c4d44dab899734be8e18690",
    airbnb: "https://www.airbnb.com/rooms/1820682058625481382",
    vrbo: "https://www.vrbo.com/5572529?dateless=true",
    google: "",
    seoDescription: "A four-bedroom vacation rental with a kids’ room, three full baths and room for up to eight guests near Cox Arboretum in south Dayton, Ohio, with a sauna, arcade game room and home theater.",
    seoFeatures: ["Family friendly", "Sauna", "Game room", "Home theater", "Full kitchen"],
    glanceFeatures: ["Sauna and massage chair", "Arcade game room, shuffleboard and home theater"],
    standout: "Sauna, arcade game room and home theater",
    parking: "Free driveway parking",
    review: null,
    isNew: true,
    tile: { title: "Sauna & Game Room Stay", details: "4 bedrooms + kids’ room · 3 baths" },
    card: { img: "https://uc.orez.io/i/fdce64a12cb44a308164c3bfebc13923-Large", alt: "Game room with arcade cabinets and shuffleboard at The Arbor Hideaway" },
    strip: { img: "https://uc.orez.io/i/fdce64a12cb44a308164c3bfebc13923-Medium", alt: "Game room at The Arbor Hideaway", beds: "4 bedrooms + kids’ room · 3 baths" }
  }
];

/* Dayton Area Guide — "What's Happening Nearby" events (one shared list).
   Used by the live Guide page (src/guide-events.js) and the warm Guide design (src/warm-page.js).
   Refreshed every 3 days by a Claude scheduled task (Tony approved Dec 2, 2026): it edits ONLY this file,
   runs build.py and commits. Each event: [start, end (YYYY-MM-DD), title, where, when, official URL].
   Keep events from major local venues/organizers, verified on the official site, ~4 weeks ahead.
   Past events hide themselves on the page, so stale rows are harmless but should be pruned. */
window.DAS_EVENTS = {
  updated: 'Dec. 19, 2026',
  verified: '2026-12-19',
  list: [
    ['2026-10-17', '2027-01-10', 'Wall Power! Spectacular Quilts', 'Dayton Art Institute · Dayton', 'Exhibition through Jan. 10', 'https://www.daytonartinstitute.org/do-see/exhibitions/2026/10/17/wall-power-spectacular-quilts-from-the-american-folk-art-museum'],
    ['2026-11-12', '2026-12-28', 'Santa Claus: The Musical / The Gift of Christmas', 'La Comedia Dinner Theatre · Springboro', 'Through Dec. 28 · Selected performances', 'https://lacomedia.com/'],
    ['2026-11-13', '2027-01-02', 'Deck the Diamond', 'Day Air Ballpark · Dayton', 'Select nights through Jan. 2 · See calendar for closed dates', 'https://www.dragonsdeckthediamond.com/'],
    ['2026-11-21', '2027-01-03', 'Rike’s Holiday Windows', 'Dayton Live · Downtown Dayton', 'Through Jan. 3 · Closed Dec. 24–25 and Dec. 31–Jan. 1', 'https://www.daytonlive.org/events/rikes-holiday-windows-2026/'],
    ['2026-11-24', '2026-12-30', 'A Carillon Christmas', 'Carillon Historical Park · Dayton', 'Evenings from 5 p.m. · Closed Dec. 24–25', 'https://daytonhistory.org/events/special-events/a-carillon-christmas/'],
    ['2026-11-27', '2026-12-30', 'Legendary Lights of Clifton Mill', 'Historic Clifton Mill · Clifton', 'Nightly, 6–9 p.m. · Closes at 8 p.m. Dec. 24–25', 'https://cliftonmill.com/2026-legendary-lights-of-historic-clifton-mill/'],
    ['2026-12-04', '2026-12-31', 'Iconic Starfighters: Rivals of the Silver Screen', 'National Museum of the U.S. Air Force · Dayton', 'Exhibit through Dec. 31', 'https://www.nationalmuseum.af.mil/Upcoming/Events/'],
    ['2026-12-09', '2026-12-20', 'Reindeer Sessions', 'Human Race Theatre · The Loft Theatre, Dayton', 'Dec. 9–20 · Adult holiday comedy, PG-16', 'https://humanracetheatre.org/season-shows/'],
    ['2026-12-11', '2026-12-20', 'The Nutcracker', 'Dayton Ballet & Dayton Philharmonic · Schuster Center', 'Dec. 11–13 and 18–20 · Sensory-friendly show Dec. 18', 'https://www.daytonlive.org/events/nutcracker/'],
    ['2026-12-12', '2026-12-19', 'Santa Saturdays at The Arcade', 'Dayton Arcade · Downtown Dayton', 'Dec. 12 & 19, 10 a.m.–noon', 'https://downtowndayton.org/things-to-do/holiday-festival/'],
    ['2026-12-18', '2026-12-19', 'The Littlest Angel', 'Dayton Contemporary Dance Company · UD Boll Theatre', 'Dec. 18 & 19, 7 p.m.', 'https://www.daytonlive.org/events/the-littlest-angel/'],
    ['2026-12-19', '2026-12-19', 'O Christmas Tea: A British Comedy', 'Victoria Theatre · Dayton', '3 and 7:30 p.m.', 'https://www.daytonlive.org/events/o-christmas-tea/'],
    ['2026-12-19', '2026-12-19', 'Family Movie: Rudolph the Red-Nosed Reindeer', 'The Neon · Downtown Dayton', '11 a.m. · Free for kids 12 and under', 'https://downtowndayton.org/things-to-do/holiday-festival/'],
    ['2026-12-19', '2026-12-19', 'Flyers Women’s Basketball vs. Purdue', 'UD Arena · Dayton', '1 p.m.', 'https://daytonflyers.com/sports/womens-basketball/schedule/2026-27'],
    ['2026-12-22', '2026-12-22', 'Flyers Women’s Basketball vs. Coppin State', 'UD Arena · Dayton', '7 p.m.', 'https://daytonflyers.com/sports/womens-basketball/schedule/2026-27'],
    ['2026-12-23', '2026-12-23', 'Flyers Men’s Basketball vs. Southeastern Louisiana', 'UD Arena · Dayton', '7 p.m.', 'https://daytonflyers.com/sports/mens-basketball/schedule/2026-27'],
    ['2026-12-29', '2026-12-29', 'Harlem Globetrotters', 'Nutter Center · Fairborn', 'One night only · 7 p.m.', 'https://www.nuttercenter.com/events-and-tickets/2026/harlem-globetrotters-rivalry-tour-presented-by-sprite'],
    ['2026-12-30', '2026-12-30', 'Flyers Men’s Basketball vs. La Salle', 'UD Arena · Dayton', '7 p.m.', 'https://daytonflyers.com/sports/mens-basketball/schedule/2026-27'],
    ['2027-01-02', '2027-01-02', 'Raiders Women’s Basketball vs. Oakland', 'Nutter Center · Fairborn', '2 p.m.', 'https://www.nuttercenter.com/events-and-tickets/2027/wsu-womens-basketball-vs-oakland'],
    ['2027-01-03', '2027-01-03', 'Raiders Men’s Basketball vs. Purdue Fort Wayne', 'Nutter Center · Fairborn', '2 p.m.', 'https://www.nuttercenter.com/events-and-tickets/2027/wsu-mens-basketball-vs-purdue-fort-wayne'],
    ['2027-01-03', '2027-01-03', 'Flyers Women’s Basketball vs. Davidson', 'UD Arena · Dayton', '11:30 a.m.', 'https://daytonflyers.com/sports/womens-basketball/schedule/2026-27'],
    ['2027-01-06', '2027-01-06', 'Flyers Men’s Basketball vs. Loyola Chicago', 'UD Arena · Dayton', '7 p.m.', 'https://daytonflyers.com/sports/mens-basketball/schedule/2026-27'],
    ['2027-01-06', '2027-01-06', 'Raiders Men’s Basketball vs. IU Indy', 'Nutter Center · Fairborn', '7 p.m.', 'https://www.nuttercenter.com/events-and-tickets/2027/wsu-mens-basketball-vs-iu-indy'],
    ['2027-01-07', '2027-01-07', 'Raiders Women’s Basketball vs. Green Bay', 'Nutter Center · Fairborn', '7 p.m.', 'https://www.nuttercenter.com/events-and-tickets/2027/wsu-womens-basketball-vs-green-bay'],
    ['2027-01-09', '2027-01-09', 'Flyers Women’s Basketball vs. Saint Louis', 'UD Arena · Dayton', '1 p.m.', 'https://daytonflyers.com/sports/womens-basketball/schedule/2026-27'],
    ['2027-01-10', '2027-01-10', 'Raiders Women’s Basketball vs. Robert Morris', 'Nutter Center · Fairborn', '2 p.m.', 'https://www.nuttercenter.com/events-and-tickets/2027/wsu-womens-basketball-vs-robert-morris'],
    ['2027-01-13', '2027-01-13', 'Flyers Men’s Basketball vs. Richmond', 'UD Arena · Dayton', '7 p.m.', 'https://daytonflyers.com/sports/mens-basketball/schedule/2026-27'],
    ['2027-01-14', '2027-01-14', 'Raiders Men’s Basketball vs. Robert Morris', 'Nutter Center · Fairborn', '7 p.m.', 'https://www.nuttercenter.com/events-and-tickets/2027/wsu-mens-basketball-vs-robert-morris'],
    ['2027-01-14', '2027-01-14', 'Deconstructing the Music Live: Sgt. Pepper’s', 'PNC Arts Annex · Dayton', 'One night only · 7:30 p.m.', 'https://www.daytonlive.org/events/deconstructing-sgt-peppers/'],
    ['2027-01-14', '2027-01-17', 'Disney’s The Lion King Jr.', 'Muse Machine · Victoria Theatre, Dayton', 'Jan. 14–17', 'https://www.daytonlive.org/events/lion-king-jr/'],
    ['2027-01-16', '2027-01-16', 'Mahler’s First Symphony', 'Dayton Philharmonic · Schuster Center', 'One night only · 7:30 p.m.', 'https://daytonperformingarts.org/production/mahlers-first-symphony/'],
    ['2027-01-16', '2027-01-16', 'Raiders Women’s Basketball vs. Northern Kentucky', 'Nutter Center · Fairborn', '2 p.m.', 'https://www.nuttercenter.com/events-and-tickets/2027/wsu-womens-basketball-vs-northern-kentucky'],
    ['2027-01-20', '2027-01-20', 'The Music of Studio Ghibli', 'Dayton Philharmonic · Schuster Center', 'One night only · 7:30 p.m. · Concert only, no film', 'https://www.daytonlive.org/events/studio-ghibli/'],
    ['2027-01-20', '2027-01-20', 'Flyers Women’s Basketball vs. La Salle', 'UD Arena · Dayton', '7 p.m.', 'https://daytonflyers.com/sports/womens-basketball/schedule/2026-27'],
    ['2027-01-21', '2027-01-21', 'Raiders Men’s Basketball vs. Detroit Mercy', 'Nutter Center · Fairborn', '7 p.m.', 'https://www.nuttercenter.com/events-and-tickets/2027/wsu-mens-basketball-vs-detroit-mercy'],
    ['2027-01-23', '2027-01-23', 'Flyers Women’s Basketball vs. Saint Joseph’s', 'UD Arena · Dayton', '1 p.m.', 'https://daytonflyers.com/sports/womens-basketball/schedule/2026-27'],
    ['2027-01-23', '2027-01-23', 'Raiders Men’s Basketball vs. Northern Illinois', 'Nutter Center · Fairborn', '2 p.m.', 'https://www.nuttercenter.com/events-and-tickets/2027/wsu-mens-basketball-vs-northern-illinois']
  ]
};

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
        '<div class="das-compare-wrap"><table class="das-compare-table"><thead><tr><th>Home</th><th>Location</th><th>Bedrooms</th><th>Baths</th><th>Sleeps</th><th>Beds</th><th>Parking</th><th>Standout</th></tr></thead><tbody>' +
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

/* Warm-design house pages (Tony, Dec 2, 2026).
   One shared template for every home in the property list: a hero with the home's name,
   ratings and "Hosted by Renee" chips beside a three-photo mosaic, a "Home at a glance" strip, warm cards for the rest of the
   page, and a "Check dates" bar on phones. Nothing on the page has to be rewritten by hand —
   it restyles the existing page, so a new home only needs its normal page + its property-list entry.

   PREVIEW ONLY until Tony approves: add ?das-warm-house=1 to any house page URL (stays on for the
   browser tab), ?das-warm-house=0 turns it off. To make it live for everyone, set LIVE = true. */
(function () {
  'use strict';
  var LIVE = true; /* Live for everyone since Dec 2, 2026 (Tony). Set false to go back to preview-only. */
  var KEY = 'das-warm-house';
  function flag() {
    try {
      var m = location.search.match(/[?&]das-warm-house=([01])/);
      if (m) { if (m[1] === '1') sessionStorage.setItem(KEY, '1'); else sessionStorage.removeItem(KEY); }
      return LIVE || sessionStorage.getItem(KEY) === '1';
    } catch (e) { return LIVE || /[?&]das-warm-house=1/.test(location.search); }
  }
  function path() { return location.pathname.replace(/\/$/, '') || '/'; }
  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

  function fonts() {
    if (document.getElementById('dwh-fonts')) return;
    var l = document.createElement('link');
    l.id = 'dwh-fonts'; l.rel = 'stylesheet';
    l.href = 'https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600&family=Manrope:wght@400;600;700;800&display=swap';
    document.head.appendChild(l);
  }

  function ratingChips(h) {
    return (h.ratings || []).map(function (r) {
      var m = String(r).match(/^(\w+).*?([\d.]+)\s*\/\s*5/);
      return m ? '<span class="dwh-chip"><span class="dwh-star">★</span> ' + DAS.esc(m[2]) + ' on ' + DAS.esc(m[1]) + '</span>' : '';
    }).join('');
  }

  function build() {
    var a = document.querySelector('article.property-detail');
    var h = window.DAS && DAS.find(path());
    if (!a || !h || a.getAttribute('data-dwh') === '1') return false;
    a.setAttribute('data-dwh', '1');
    document.documentElement.classList.add('das-warm-house');
    fonts();

    var esc = DAS.esc;
    var eyebrow = a.querySelector(':scope > p.eyebrow');
    var h1 = a.querySelector(':scope > h1');
    var lead = a.querySelector(':scope > p.lead');
    var actions = a.querySelector(':scope > .actions');
    var gallery = a.querySelector(':scope > .property-gallery');
    /* Photos for the hero mosaic: the first three gallery photos (or h.hero.imgs from the property list) */
    var srcs = (h.hero && h.hero.imgs) || (gallery ? Array.prototype.slice.call(gallery.querySelectorAll('img'), 0, 3).map(function (i) {
      var s = i.getAttribute('src') || i.getAttribute('data-src') || i.currentSrc || '';
      return /squarespace-cdn\.com/.test(s) ? s.split('?')[0] + '?format=1500w' : s;
    }) : []);
    var alts = gallery ? Array.prototype.slice.call(gallery.querySelectorAll('img'), 0, 3).map(function (i) { return i.getAttribute('alt') || ''; }) : [];

    /* Hero: text on the left (the page's own h1 is kept for Google), photo mosaic on the right */
    var hero = el('section', 'dwh-hero');
    var inner = el('div', 'dwh-hero-in');
    inner.appendChild(el('p', 'dwh-eyebrow', esc(eyebrow ? eyebrow.textContent : h.city + ' vacation rental')));
    if (h1) inner.appendChild(h1);
    inner.appendChild(el('p', 'dwh-lead', esc(lead ? lead.textContent : '')));
    inner.appendChild(el('div', 'dwh-chips', ratingChips(h) + '<span class="dwh-chip">Hosted by Renee, local in Dayton</span>'));
    function toGallery(e) { if (e) e.preventDefault(); if (gallery) gallery.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    if (actions) {
      actions.classList.add('dwh-actions');
      if (gallery) {
        var photos = el('a', 'dwh-photos', 'See all photos');
        photos.href = '#dwh-gallery';
        photos.addEventListener('click', toGallery);
        actions.appendChild(photos);
      }
      inner.appendChild(actions);
    }
    hero.appendChild(inner);
    if (srcs.length) {
      var mos = el('a', 'dwh-mosaic dwh-n' + Math.min(srcs.length, 3));
      mos.href = '#dwh-gallery';
      mos.setAttribute('aria-label', 'See all photos of ' + h.name);
      mos.addEventListener('click', toGallery);
      srcs.slice(0, 3).forEach(function (src, i) {
        var im = document.createElement('img');
        im.src = src; im.alt = alts[i] || ''; im.loading = i ? 'lazy' : 'eager'; im.decoding = 'async';
        mos.appendChild(im);
      });
      hero.appendChild(mos);
    }
    a.insertBefore(hero, a.firstChild);
    if (eyebrow) eyebrow.remove();
    if (lead) lead.remove();
    if (gallery) gallery.id = gallery.id || 'dwh-gallery';
    /* The mosaic already shows photos 1-3, so the gallery below opens on photo 4 (arrows still go back) */
    var radios = gallery ? gallery.querySelectorAll('input.gallery-radio') : [];
    if (radios.length > 3) radios[3].checked = true;

    /* "Guest favorite / Top 5%" becomes a gold badge at the top of its box instead of a list line */
    Array.prototype.forEach.call(a.querySelectorAll('#property-stay-details li'), function (li) {
      if (!/guest favorite|top \d+%/i.test(li.textContent)) return;
      var box = li.closest('section') || li.parentNode;
      var badge = el('p', 'dwh-badge', '<span class="dwh-star">★</span> ' + esc(li.textContent.replace(/\s*recognition\s*/i, ' ').replace(/\s+/g, ' ').trim()));
      box.insertBefore(badge, box.firstChild);
      li.remove();
    });

    glance(a, h);

    /* Phones: a slim "Check dates" bar */
    var primary = actions && actions.querySelector('a.primary');
    if (primary && !document.querySelector('.dwh-bar')) {
      var bar = el('div', 'dwh-bar', '<div class="dwh-bar-txt"><strong>' + esc(h.shortName || h.name) + '</strong><span>Book direct · no booking fees</span></div>');
      var go = el('a', 'dwh-bar-btn', 'Check dates');
      go.href = primary.href;
      go.addEventListener('click', function (e) { e.preventDefault(); primary.click(); });
      bar.appendChild(go);
      document.body.appendChild(bar);
    }
    return true;
  }

  /* "Home at a glance" (added by another script) becomes an open strip of facts right under the hero */
  function glance(a, h) {
    var d = document.getElementById('das-stay-details');
    var hero = a.querySelector('.dwh-hero');
    if (!d || !hero || d.getAttribute('data-dwh') === '1') return !!(d && d.getAttribute('data-dwh'));
    d.setAttribute('data-dwh', '1');
    d.open = true;
    d.classList.add('dwh-glance');
    var sum = d.querySelector('summary'); if (sum) sum.textContent = 'Home at a glance';
    a.insertBefore(d, hero.nextSibling);
    return true;
  }

  function run() {
    if (!flag()) return;
    build();
    var a = document.querySelector('article.property-detail[data-dwh]');
    if (a) glance(a, DAS.find(path()));
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run, { once: true }); else run();
  window.addEventListener('load', function () { run(); setTimeout(run, 800); setTimeout(run, 2500); }, { once: true });
})();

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
    function safe(which) { return function () { try { update(which); } catch (e) { btn.setAttribute('href', h.direct); } }; }
    fin.addEventListener('change', safe('in'));
    fin.addEventListener('input', safe('in'));
    fout.addEventListener('change', safe('out'));
    fout.addEventListener('input', safe('out'));
    fad.addEventListener('change', safe('ad'));
    fch.addEventListener('change', safe('ch'));
    /* No rewrite at click time: GA4 adds the visit id (_gl) to the link as the guest presses it, and changing
       the link then would drop it. The link is already up to date from the field events above. */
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
  /* Step 3 + 4 (Tony Dec 3): the 12 guide/landing pages + Privacy, LIVE Dec 3, 7:20 AM (Tony: Go live) */
  PAGES['/family-coming-to-dayton'] = { homeNames: true };
  PAGES['/weddings-and-events-lodging'] = { homeNames: true };
  PAGES['/stay-near-wright-patterson-afb'] = { homeNames: true };
  PAGES['/stay-near-air-force-museum'] = { homeNames: true };
  PAGES['/places-to-stay-near-cedarville-university'] = { homeNames: true };
  PAGES['/xenia-bike-trail-lodging'] = { homeNames: true };
  PAGES['/great-miami-river-trail'] = { homeNames: true };
  PAGES['/dayton-youth-sports-tournament-lodging'] = { homeNames: true };
  PAGES['/one-excellent-weekend-in-dayton'] = { homeNames: true };
  PAGES['/what-to-do-on-a-rainy-day-in-dayton'] = { homeNames: true };
  PAGES['/corporate-military-relocation-stays'] = { homeNames: true };
  PAGES['/4-paws-for-ability-lodging-xenia'] = { homeNames: true };
  PAGES['/privacy-policy'] = { homeNames: true }; /* preview: true = only with ?das-warm-page=1, even when LIVE */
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

__dasRun("das-subscriber-popup-guard","\n(function(){try{\n  var p=new URLSearchParams(location.search);\n  var fromEmail=/email/i.test(p.get('utm_medium')||'')||/sender|newsletter/i.test(p.get('utm_source')||'')||/sender\\.net/i.test(document.referrer||'');\n  if(fromEmail){localStorage.setItem('das_subscriber','1');}\n  if(localStorage.getItem('das_subscriber')==='1'){\n    document.cookie='sender_popup_shown_dR6ZLz='+Math.floor(Date.now()/1000)+'; path=/; max-age=31536000; SameSite=Lax';\n  }\n}catch(e){}})();\n");

__dasRun("inline-script","\n  (function (s, e, n, d, er) {\n    s['Sender'] = er;\n    s[er] = s[er] || function () {\n      (s[er].q = s[er].q || []).push(arguments)\n    }, s[er].l = 1 * new Date();\n    var a = e.createElement(n),\n        m = e.getElementsByTagName(n)[0];\n    a.async = 1;\n    a.src = d;\n    m.parentNode.insertBefore(a, m)\n  })(window, document, 'script', 'https://cdn.sender.net/accounts_resources/universal.js', 'sender');\n  sender('10828af7f81490')\n");

__dasRun("das-idle-enhancements-20261026","window.dasAfterInitialLoad=function(task){function queue(){if(window.requestIdleCallback)requestIdleCallback(task,{timeout:2000});else setTimeout(task,50);}if(document.readyState==='complete')queue();else window.addEventListener('load',queue,{once:true});};");

__dasRun("das-performance-and-test-mode-20261018","\n(function(){\n 'use strict';\n var u=new URL(location.href), flag=u.searchParams.get('das_test'), internal=/\\.squarespace\\.com$/.test(location.hostname);\n try { if(flag==='1')localStorage.setItem('das_internal_testing','1'); if(flag==='0')localStorage.removeItem('das_internal_testing'); internal=internal||localStorage.getItem('das_internal_testing')==='1'; }catch(e){internal=internal||flag==='1';}\n if(flag==='1'||flag==='0'){u.searchParams.delete('das_test');history.replaceState(history.state,'',u.pathname+u.search+u.hash);}\n document.documentElement.setAttribute('data-das-traffic',internal?'internal':'guest');\n if(internal){window.dataLayer=window.dataLayer||[];window.gtag=window.gtag||function(){window.dataLayer.push(arguments);};window.gtag('set',{traffic_type:'internal',debug_mode:true});}\n\nvar path=location.pathname.replace(/\\/$/,'')||'/',home=path==='/'||path==='/home',imageMap=[[\"136ed5c4-0c89-4eba-8f5f-46fbc8a9377c\",\"https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/37a27cb8-d7e6-42a2-8735-d8eb6ad737c9/deer-bluff-game-room-1500.webp?content-type=image%2Fwebp\",\"https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/7da431e2-cc44-42ea-962b-25683247dac6/deer-bluff-game-room-800.webp?content-type=image%2Fwebp\"],[\"6dbca6f1-2f8b-4e95-82d5-25367922d58c\",\"https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/5ca60799-1b78-4bf3-8743-a487ef653951/koi-green-bedroom-1000.webp?content-type=image%2Fwebp\"],[\"ad8eaf1f-507e-43c0-b369-6afd531954a4\",\"https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/cf6debc7-b7d5-4467-b721-c0a455ff3e2c/dayton-skyline-1500.webp?content-type=image%2Fwebp\",\"https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/19fd0ccd-269d-4289-b01d-1adb7565cae0/dayton-skyline-800.webp?content-type=image%2Fwebp\"],[\"16fee681446b40f6a40168d9faeb76f5\",\"https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/0d58af08-436f-4b95-9db0-ec8008c6d516/guide-koi-bedroom-1000.webp?content-type=image%2Fwebp\"],[\"fa277da8372d488dbc447397831001d7\",\"https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/c453b2cc-beac-44d4-9e4b-93998e0ed294/guide-tandem-kitchen-1000.webp?content-type=image%2Fwebp\"],[\"7eaa6f306700465f9c5800bf15444a1d-Medium\",\"https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/fbc167be-e0dd-449b-9cc7-2cbcfc484da7/fast-7eaa6f306700465f9c5800bf15444a1d.webp?content-type=image%2Fwebp\"],[\"8130ed0b240e49aea8e8ebb8352030b8-Medium\",\"https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/98c0df31-5010-442d-ac4d-6505d1371b6f/fast-8130ed0b240e49aea8e8ebb8352030b8.webp?content-type=image%2Fwebp\"],[\"b0c81d458ebb4ae6a818c0c40e4ffaae-Medium\",\"https://images.squarespace-cdn.com/content/6aa9b14fe350cc7e9077a574/b486b38b-a649-4de1-b11e-c2edce73c4f2/fast-b0c81d458ebb4ae6a818c0c40e4ffaae.webp?content-type=image%2Fwebp\"]];\nfunction preload(url,media,srcset,sizes){var l=document.createElement('link');l.rel='preload';l.as='image';l.href=url;l.fetchPriority='high';if(media)l.media=media;if(srcset)l.imageSrcset=srcset;if(sizes)l.imageSizes=sizes;document.head.appendChild(l);}\nif(home){preload(imageMap[0][2],null,imageMap[0][2]+' 800w, '+imageMap[0][1]+' 1500w','(max-width:767px) 100vw, 600px');}\nif(['/guide','/dayton-area-guide'].indexOf(path)>-1){preload(imageMap[2][2],'(max-width:767px)');preload(imageMap[2][1],'(min-width:768px)');}\nvar linkMap={'https://ohiodnr.gov/go-and-do/plan-a-visit/find-a-property/john-bryan-state-park':'https://www.greenecountyohio.org/things-to-do/outdoors/john-bryan-state-park/','https://ohiodnr.gov/go-and-do/plan-a-visit/find-a-property/great-council-state-park':'https://www.nps.gov/places/great-council-state-park.htm'};\nfunction optimize(root){if(!root||!root.querySelectorAll)return;var imgs=root.tagName==='IMG'?[root]:root.querySelectorAll('img');Array.prototype.forEach.call(imgs,function(img){if(img.getAttribute('data-das-optimized')==='1')return;var source=(img.getAttribute('src')||'')+' '+(img.getAttribute('data-src')||'');var row=imageMap.find(function(x){return source.indexOf(x[0])>-1||source.indexOf(x[1].split('/').pop().split('?')[0])>-1;});if(!row)return;img.setAttribute('data-das-optimized','1');if(!img.alt){if(row[0]===imageMap[0][0])img.alt='Colorful game room at Deer Bluff Landing in Huber Heights';if(row[0]===imageMap[1][0])img.alt='Green bedroom at Koi House of Kettering';}img.src=row[1];if(img.hasAttribute('data-src'))img.setAttribute('data-src',row[1]);if(img.hasAttribute('data-image'))img.setAttribute('data-image',row[1]);img.removeAttribute('data-srcset');if(row[2]){img.srcset=row[2]+' 800w, '+row[1]+' 1500w';img.sizes=row[0]===imageMap[0][0]?'(max-width:767px) 100vw, 600px':'100vw';}else img.removeAttribute('srcset');if(home&&row[0]===imageMap[0][0]){img.loading='eager';img.setAttribute('fetchpriority','high');}else if(home&&row[0]===imageMap[1][0]||source.indexOf('uc.orez.io')>-1){img.loading='lazy';img.decoding='async';}if(source.indexOf('uc.orez.io')>-1){img.width=600;img.height=400;}});var anchors=root.tagName==='A'?[root]:root.querySelectorAll('a[href*=\"ohiodnr.gov/\"]');Array.prototype.forEach.call(anchors,function(a){var url=a.href.replace(/\\/$/,'');if(linkMap[url])a.href=linkMap[url];});}\noptimize(document);var observer=new MutationObserver(function(){optimize(document);});observer.observe(document.documentElement,{childList:true,subtree:true});document.addEventListener('DOMContentLoaded',function(){optimize(document);observer.disconnect();},{once:true});window.addEventListener('load',function(){optimize(document);},{once:true});\n})();");

__dasRun("dayton-airbnbs-seo-enhancements","\n(function(){\n \u00a0function normalized(el){return (el.textContent||\"\").replace(/\\s+/g,\" \").trim();}\n \u00a0function changeTag(el,tag){\n \u00a0 \u00a0if(!el||el.tagName.toLowerCase()===tag)return el;\n \u00a0 \u00a0var replacement=document.createElement(tag);\n \u00a0 \u00a0Array.from(el.attributes).forEach(function(a){replacement.setAttribute(a.name,a.value);});\n \u00a0 \u00a0while(el.firstChild)replacement.appendChild(el.firstChild);\n \u00a0 \u00a0el.parentNode.replaceChild(replacement,el);\n \u00a0 \u00a0return replacement;\n  }\n \u00a0function findHeading(text){\n \u00a0 \u00a0return Array.from(document.querySelectorAll(\"h1,h2,h3,h4\")).find(function(el){return normalized(el)===text;});\n  }\n \u00a0function applySeoEnhancements(){\n \u00a0 \u00a0var path=window.location.pathname.replace(/\\/$/,\"\")||\"/\";\n \u00a0 \u00a0if(path===\"/\"||path===\"/home\")changeTag(findHeading(\"A better way to stay in the Dayton area\"),\"h2\");\n \u00a0 \u00a0if(path===\"/properties\")changeTag(findHeading(\"Find your Dayton-area stay\"),\"h1\");\n \u00a0 \u00a0if(path===\"/guide\")changeTag(findHeading(\"Discover Dayton Like a Local\"),\"h1\");\n \u00a0 \u00a0if(path===\"/about\")changeTag(findHeading(\"Questions about a stay?\"),\"h2\");\n \u00a0 \u00a0if(path===\"/guide\"||path===\"/dayton-area-guide\"){\n \u00a0 \u00a0 \u00a0Array.from(document.querySelectorAll('img[src*=\"dayton-guide-white-background\"]')).forEach(function(img){\n \u00a0 \u00a0 \u00a0 \u00a0if(!img.getAttribute(\"alt\"))img.setAttribute(\"alt\",\"Free Dayton Area Guide from Dayton Area Stays\");\n \u00a0 \u00a0  });\n \u00a0  }\n \u00a0 \u00a0var p=(window.DAS?DAS.seoMap():{})[path];\nif(p&&!document.getElementById(\"da-property-schema\")){\nvar s=document.createElement(\"script\"),a={\"@type\":\"PostalAddress\",\"addressLocality\":p[2],\"addressRegion\":\"OH\",\"addressCountry\":\"US\"};if(p[3])a.postalCode=p[3];\nvar d={\"@context\":\"https://schema.org\",\"@type\":\"VacationRental\",\"additionalType\":\"EntirePlace\",\"name\":p[0],\"url\":location.href.split(\"#\")[0],\"description\":p[1],\"identifier\":p[9],\"brand\":{\"@type\":\"Brand\",\"name\":\"Dayton Area Stays\",\"url\":\"https://www.daytonareastays.com/\"},\"address\":a,\"latitude\":String(p[4]),\"longitude\":String(p[5]),\"containsPlace\":{\"@type\":\"Accommodation\",\"additionalType\":\"EntirePlace\",\"occupancy\":{\"@type\":\"QuantitativeValue\",\"value\":p[8],\"unitCode\":\"C62\"},\"numberOfBedrooms\":p[6],\"numberOfBathroomsTotal\":p[7],\"amenityFeature\":p[11].map(function(n){return{\"@type\":\"LocationFeatureSpecification\",\"name\":n,\"value\":true}})},\"potentialAction\":{\"@type\":\"ReserveAction\",\"target\":{\"@type\":\"EntryPoint\",\"urlTemplate\":p[10]}}};\nvar im=Array.from(document.querySelectorAll(\"main img:not(.leaflet-tile)\")).map(function(x){return x.currentSrc||x.src}).filter(function(x,i,l){return x&&x.indexOf(\"data:\")!==0&&l.indexOf(x)===i}).slice(0,16);if(im.length)d.image=im;s.type=\"application/ld+json\";s.id=\"da-property-schema\";s.textContent=JSON.stringify(d);document.head.appendChild(s);\n}  }\n \u00a0if(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",applySeoEnhancements);else applySeoEnhancements();\n \u00a0window.addEventListener(\"load\",applySeoEnhancements);\n \u00a0setTimeout(applySeoEnhancements,1200);\n})();\n");

__dasRun("dayton-airbnbs-home-host-card-script","\n(function(){\nfunction addHostPhoto(){\nif((location.pathname.replace(/\\/$/,\"\")||\"/\")!==\"/\")return;\nvar link=document.querySelector(\".fe-block-6469bef4f68973ea6d37 a[href='/about']\");\nif(!link||link.querySelector(\".dayton-host-photo\"))return;\nvar img=document.createElement(\"img\");\nimg.className=\"dayton-host-photo\";\nimg.src=\"https://images.squarespace-cdn.com/content/v1/6aa9b14fe350cc7e9077a574/10061328-3f6f-4757-a595-981124c7ab1a/renee-airbnb-host-highres.jpg?format=100w\";\nimg.alt=\"Renee, Dayton-area vacation rental host\";\nimg.loading=\"lazy\";img.decoding=\"async\";\nlink.insertBefore(img,link.firstChild);\n}\nif(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",addHostPhoto);else addHostPhoto();\nwindow.addEventListener(\"load\",addHostPhoto);setTimeout(addHostPhoto,800);\n})();\n");

__dasRun("dayton-airbnbs-footer-name","window.dasAfterInitialLoad(function(){\n(function(){\nfunction updateFooterName(){\nvar heading=document.querySelector(\"#footer-sections #block-8e612011a2cc354faacc h1,#footer-sections #block-8e612011a2cc354faacc h2,#footer-sections #block-8e612011a2cc354faacc h3\");\nif(heading&&heading.textContent.trim()!==\"DaytonAreaStays.com\")heading.textContent=\"DaytonAreaStays.com\";\n}\nif(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",updateFooterName);else updateFooterName();\n\n})();\n});");

__dasRun("dayton-airbnbs-conversational-search","window.dasAfterInitialLoad(function(){\n(function(){\nfunction run(){\nvar path=location.pathname.replace(/\\/$/,\"\")||\"/\";\nif([\"/stay-near-air-force-museum\",\"/places-to-stay-near-cedarville-university\",\"/xenia-bike-trail-lodging\"].indexOf(path)>-1){\nvar guides=Array.from(document.querySelectorAll(\"main .seo-guide\"));\nguides.slice(1).forEach(function(g){g.style.display=\"none\";});\n}\nif(path!==\"/properties\"||document.getElementById(\"dayton-trip-fit\"))return;\nvar host=document.querySelector(\"main .sqs-code-container\");if(!host)return;\nvar s=document.createElement(\"section\");s.id=\"dayton-trip-fit\";\ns.innerHTML='<h2>Which Dayton-area vacation rental fits your trip?</h2><p class=\"intro\">Compare the homes by group size, trip purpose and location, then open the property page to review amenities and live availability.</p><div class=\"trip-fit-grid\"><article><h3>Which home works best for a larger group?</h3><p><a href=\"/deer-bluff-landing-huber-heights\">Deer Bluff Landing</a> sleeps up to 10 guests, while <a href=\"/koi-house-kettering\">Koi House of Kettering</a> sleeps up to 8. Both offer game and entertainment spaces.</p></article><article><h3>Which homes are convenient to Wright-Patterson AFB and the Air Force Museum?</h3><p><a href=\"/meadow-run-retreat\">Meadow Run Retreat</a>, <a href=\"/deer-bluff-landing-huber-heights\">Deer Bluff Landing</a> and <a href=\"/koi-house-kettering\">Koi House</a> are practical options. Drive time varies by destination and base gate.</p></article><article><h3>Which rental is best for a cycling trip?</h3><p><a href=\"/tandem-trails-retreat-xenia\">Tandem-Trails Retreat</a> has direct bike-path access. <a href=\"/cottage-damore-miamisburg\">Cottage d\u2019Amore</a> is about half a mile from the Great Miami River Trail.</p></article><article><h3>Do you accommodate corporate, military and relocation stays?</h3><p>Yes. Review our <a href=\"/corporate-military-relocation-stays\">corporate, military and relocation guide</a>, then contact Renee about dates and stay requirements.</p></article><article><h3>Can I book these homes directly?</h3><p>Yes. Each property page links to its secure OwnerRez availability and booking form, allowing you to check dates and book directly.</p></article></div>';\nhost.appendChild(s);\nvar q=[\n[\"Which home works best for a larger group?\",\"Deer Bluff Landing sleeps up to 10 guests, while Koi House of Kettering sleeps up to 8. Both offer game and entertainment spaces.\"],\n[\"Which homes are convenient to Wright-Patterson AFB and the Air Force Museum?\",\"Meadow Run Retreat, Deer Bluff Landing and Koi House of Kettering are practical options. Drive time varies by destination and base gate.\"],\n[\"Which rental is best for a cycling trip?\",\"Tandem-Trails Retreat has direct bike-path access. Cottage d\u2019Amore is about half a mile from the Great Miami River Trail.\"],\n[\"Do you accommodate corporate, military and relocation stays?\",\"Yes. Dayton Area Stays offers furnished homes for corporate, military and relocation stays, subject to availability and stay requirements.\"],\n[\"Can I book these homes directly?\",\"Yes. Each property page links to its secure OwnerRez availability and booking form.\"]\n];\nvar js=document.createElement(\"script\");js.type=\"application/ld+json\";js.id=\"dayton-trip-fit-schema\";js.textContent=JSON.stringify({\"@context\":\"https://schema.org\",\"@type\":\"FAQPage\",\"mainEntity\":q.map(function(x){return{\"@type\":\"Question\",\"name\":x[0],\"acceptedAnswer\":{\"@type\":\"Answer\",\"text\":x[1]}}})});document.head.appendChild(js);\n}\nif(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",run);else run();\n})();\n});");

__dasRun("dayton-airbnbs-verified-review-sections-script","window.dasAfterInitialLoad(function(){\n(function(){\nvar reviews=window.DAS?DAS.reviewMap():{};\nfunction updateCounts(){\nvar root=document.querySelector('main');if(!root)return;\nvar walker=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){return n.parentElement&&!n.parentElement.closest('script,style,textarea,iframe')&&/Airbnb |Vrbo |Top 10%|top 10% home/.test(n.nodeValue||'')?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_REJECT;}}),node;\nvar refresh=s=>s.replace(/Airbnb 4\\.92 \\((?:102|104|105) reviews\\)/g,'Airbnb 4.92 (106 reviews)').replace(/Airbnb 4\\.(?:95|96) \\((?:19|23) reviews\\)/g,'Airbnb 4.96 (25 reviews)').replace(/Airbnb 4\\.94 \\(35 reviews\\)/g,'Airbnb 4.95 (38 reviews)').replace(/Airbnb 4\\.(?:92|93) \\((?:62|69) reviews\\)/g,'Airbnb 4.92 (74 reviews)').replace(/Airbnb 4\\.94 \\((?:86|88) reviews\\)/g,'Airbnb 4.93 (90 reviews)').replace(/Vrbo 9\\.8\\/10 \\(35 reviews\\)/g,'Vrbo 9.8/10 (38 reviews)').replace(/Vrbo 10\\.0\\/10 \\(5 reviews\\)/g,'Vrbo 10.0/10 (6 reviews)').replace(/Vrbo 9\\.4\\/10 \\(9 reviews\\)/g,'Vrbo 9.8/10 (17 reviews)').replace(/Vrbo 10\\.0\\/10 \\(30 reviews\\)/g,'Vrbo 10.0/10 (38 reviews)').replace(/Airbnb 4\\.92\\/5 \u00b7 105 verified reviews/g,'Airbnb 4.92/5 \u00b7 106 verified reviews').replace(/Airbnb 4\\.96\\/5 \u00b7 23 verified reviews/g,'Airbnb 4.96/5 \u00b7 25 verified reviews').replace(/Airbnb 4\\.94\\/5 \u00b7 88 verified reviews/g,'Airbnb 4.93/5 \u00b7 90 verified reviews').replace(/Top 10%/g,'Top 5%').replace(/top 10% home/g,'top 5% home').replace(/Airbnb ratings checked October 14, 2026/g,'Airbnb ratings checked October 18, 2026').replace(/Airbnb ([\\d.]+) \\(\\d+ reviews?\\)/g,'Airbnb verified reviews \u00b7 $1/5').replace(/Vrbo ([\\d.]+)\\/10 \\(\\d+ reviews?\\)/g,function(_,score){return 'Vrbo verified reviews \u00b7 '+(Number(score)/2).toFixed(2)+'/5';});\nwhile((node=walker.nextNode())){var next=refresh(node.nodeValue);if(next!==node.nodeValue)node.nodeValue=next;}\n}\nfunction addReview(){\nvar path=location.pathname.replace(/\\/$/,\"\")||\"/\";\nvar r=reviews[path];\nif(!r||document.getElementById(\"dayton-guest-review\"))return;\nvar headings=Array.prototype.slice.call(document.querySelectorAll(\"main h2\"));\nvar target=headings.find(function(h){return /Comfortable space for your stay/i.test(h.textContent||\"\");});\nif(!target)return;\nvar section=document.createElement(\"section\");\nsection.id=\"dayton-guest-review\";\nsection.className=\"dayton-guest-review\";\nsection.setAttribute(\"aria-labelledby\",\"dayton-review-heading\");\nvar h=document.createElement(\"h2\");h.id=\"dayton-review-heading\";h.textContent=\"What guests appreciate\";\nvar rating=document.createElement(\"p\");rating.className=\"review-rating\";rating.textContent=r.rating;\nvar summary=document.createElement(\"p\");summary.className=\"review-summary\";summary.textContent=r.summary;\nvar source=document.createElement(\"p\");source.className=\"review-source\";\nvar link=document.createElement(\"a\");link.href=r.url;link.target=\"_blank\";link.rel=\"noopener noreferrer\";link.textContent=\"Read verified reviews on Airbnb\";\nvar checked=document.createElement(\"span\");checked.className=\"review-checked\";checked.textContent=\"Airbnb ratings checked October 18, 2026\";\nsource.appendChild(link);source.appendChild(checked);\nsection.appendChild(h);section.appendChild(rating);section.appendChild(summary);section.appendChild(source);\ntarget.parentNode.insertBefore(section,target);\n}\nfunction run(){updateCounts();addReview();}\nif(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",run);else run();\n\n})();\n});");

__dasRun("dayton-airbnbs-property-comparison-script","window.dasAfterInitialLoad(function(){\n(function(){\nfunction addComparison(){\nif(location.pathname.replace(/\\/$/,\"\")!==\"/properties\"||document.getElementById(\"dayton-property-comparison\"))return;\nvar target=Array.prototype.slice.call(document.querySelectorAll(\"main h2\")).find(function(h){return /Search all available homes/i.test(h.textContent||\"\");});\nif(!target)return;\nvar section=document.createElement(\"section\");\nsection.id=\"dayton-property-comparison\";\nsection.className=\"dayton-property-comparison\";\nsection.setAttribute(\"aria-labelledby\",\"dayton-comparison-heading\");\nsection.innerHTML='<h2 id=\"dayton-comparison-heading\">Compare our Dayton-area vacation rentals</h2><p class=\"comparison-intro\">Find your fit, then select a home to see photos and availability.</p><div class=\"dayton-comparison-wrap\"><table class=\"dayton-comparison-table\"><thead><tr><th>Property</th><th>Location</th><th>Bedrooms</th><th>Bathrooms</th><th>Sleeps</th><th>Beds</th><th>Parking</th><th>Standout feature</th></tr></thead><tbody>'+(window.DAS?DAS.comparisonRows():'')+'</tbody></table></div>';\ntarget.parentNode.insertBefore(section,target);\n}\nif(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",addComparison);else addComparison();\n\n})();\n});");

__dasRun("dayton-airbnbs-entity-linker","window.dasAfterInitialLoad(function(){\n(function(){\nfunction linkEntities(){\nArray.prototype.slice.call(document.querySelectorAll('script[type=\"application/ld+json\"]')).forEach(function(s){\nif(s.id===\"dayton-airbnbs-entity-schema\")return;\ntry{\nvar d=JSON.parse(s.textContent||\"\");\nif(d&&d[\"@type\"]===\"VacationRental\"){\nif(!d[\"@id\"])d[\"@id\"]=(d.url||location.href)+\"#vacation-rental\";\nd.provider={\"@id\":\"https://www.daytonareastays.com/#organization\"};\nd.brand={\"@id\":\"https://www.daytonareastays.com/#organization\"};\ns.textContent=JSON.stringify(d);\n}\n}catch(e){}\n});\n}\nif(document.readyState===\"loading\")document.addEventListener(\"DOMContentLoaded\",linkEntities);else linkEntities();\n\n})();\n});");

__dasRun("dayton-deferred-map-library","\nif([\"/properties\",\"/tandem-trails-retreat-xenia\",\"/miamisburg-bike-trail-lodging\"].indexOf(location.pathname.replace(/\\/$/,\"\"))!==-1){\n(function () {\n \u00a0'use strict';\n \u00a0var leafletPromise;\n \u00a0function asset(kind, urls, index) {\n \u00a0 \u00a0return new Promise(function (resolve, reject) {\n \u00a0 \u00a0 \u00a0if (index >= urls.length) { reject(new Error('Map library unavailable')); return; }\n \u00a0 \u00a0 \u00a0var node = document.createElement(kind === 'script' ? 'script' : 'link');\n \u00a0 \u00a0 \u00a0var done = false;\n \u00a0 \u00a0 \u00a0var timer = setTimeout(fail, 8000);\n \u00a0 \u00a0 \u00a0function fail() {\n \u00a0 \u00a0 \u00a0 \u00a0if (done) return;\n \u00a0 \u00a0 \u00a0 \u00a0done = true; clearTimeout(timer); node.remove();\n \u00a0 \u00a0 \u00a0 \u00a0asset(kind, urls, index + 1).then(resolve, reject);\n \u00a0 \u00a0  }\n \u00a0 \u00a0 \u00a0node.onload = function () { if (!done) { done = true; clearTimeout(timer); resolve(); } };\n \u00a0 \u00a0 \u00a0node.onerror = fail;\n \u00a0 \u00a0 \u00a0if (kind === 'script') { node.src = urls[index]; node.async = true; }\n \u00a0 \u00a0 \u00a0else { node.rel = 'stylesheet'; node.href = urls[index]; }\n \u00a0 \u00a0 \u00a0document.head.appendChild(node);\n \u00a0  });\n  }\n \u00a0function library() {\n \u00a0 \u00a0if (!leafletPromise) {\n \u00a0 \u00a0 \u00a0var roots = ['https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.', 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.'];\n \u00a0 \u00a0 \u00a0leafletPromise = Promise.all([\n \u00a0 \u00a0 \u00a0 \u00a0asset('style', roots.map(function (s) { return s + 'css'; }), 0),\n \u00a0 \u00a0 \u00a0 \u00a0window.L ? Promise.resolve() : asset('script', roots.map(function (s) { return s + 'js'; }), 0)\n \u00a0 \u00a0  ]).catch(function (error) { leafletPromise = null; throw error; });\n \u00a0  }\n \u00a0 \u00a0return leafletPromise;\n  }\n \u00a0window.dasWhenMapVisible = function (id, initialize) {\n \u00a0 \u00a0function observe() {\n \u00a0 \u00a0 \u00a0var element = document.getElementById(id);\n \u00a0 \u00a0 \u00a0if (!element || element.dataset.dasLazyMap) return;\n \u00a0 \u00a0 \u00a0element.dataset.dasLazyMap = 'waiting';\n \u00a0 \u00a0 \u00a0function start() {\n \u00a0 \u00a0 \u00a0 \u00a0if (element.dataset.dasLazyMap === 'loading' || element.dataset.dasLazyMap === 'ready') return;\n \u00a0 \u00a0 \u00a0 \u00a0element.dataset.dasLazyMap = 'loading';\n \u00a0 \u00a0 \u00a0 \u00a0element.setAttribute('aria-busy', 'true');\n \u00a0 \u00a0 \u00a0 \u00a0element.textContent = 'Loading map\u2026';\n \u00a0 \u00a0 \u00a0 \u00a0library().then(function () {\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0element.textContent = '';\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0initialize();if(id==='dayton-area-map'&&window.DAS&&DAS.addMissingMapPins)DAS.addMissingMapPins(element);\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0element.dataset.dasLazyMap = 'ready';\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0element.setAttribute('aria-busy', 'false');\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0if (window.ResizeObserver && element._dasMap) {\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0 \u00a0new ResizeObserver(function () { element._dasMap.invalidateSize({ pan: false }); }).observe(element);\n \u00a0 \u00a0 \u00a0 \u00a0  }\n \u00a0 \u00a0 \u00a0  }).catch(function () {\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0element.dataset.dasLazyMap = 'error';\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0element.setAttribute('aria-busy', 'false');\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0element.textContent = 'The map could not load. ';\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0var retry = document.createElement('button');\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0retry.type = 'button'; retry.textContent = 'Retry map';\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0retry.addEventListener('click', start);\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0element.appendChild(retry);\n \u00a0 \u00a0 \u00a0  });\n \u00a0 \u00a0  }\n \u00a0 \u00a0 \u00a0if (window.IntersectionObserver) {\n \u00a0 \u00a0 \u00a0 \u00a0var observer = new IntersectionObserver(function (entries) {\n \u00a0 \u00a0 \u00a0 \u00a0 \u00a0if (entries.some(function (entry) { return entry.isIntersecting; })) { observer.disconnect(); start(); }\n \u00a0 \u00a0 \u00a0  }, { rootMargin: '300px 0px' });\n \u00a0 \u00a0 \u00a0 \u00a0observer.observe(element);\n \u00a0 \u00a0  } else start();\n \u00a0  }\n \u00a0 \u00a0if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', observe, { once: true });\n \u00a0 \u00a0else observe();\n  };\n})();\n\n}\n");

__dasRun("das-koi-hosted-image-20261019","\n(function(){'use strict';var broken='0c4b40c0-ef0e-463e-ae48-15d4c5f927d3.jpeg',replacement=\"https://static1.squarespace.com/static/6aa9b14fe350cc7e9077a574/t/6ad627a04537e87953157484/1792419744595/fast-0c4b40c0-ef0e-463e-ae48-15d4c5f927d3.webp\";function repair(root){if(!root||root.nodeType!==1&&root.nodeType!==9)return;var imgs=root.tagName==='IMG'?[root]:root.querySelectorAll('img');Array.prototype.forEach.call(imgs,function(img){if((img.getAttribute('src')||'').indexOf(broken)<0&&(img.getAttribute('data-src')||'').indexOf(broken)<0)return;img.removeAttribute('srcset');img.removeAttribute('data-srcset');img.setAttribute('src',replacement);if(img.hasAttribute('data-src'))img.setAttribute('data-src',replacement);});}repair(document);var observer=new MutationObserver(function(records){records.forEach(function(record){record.addedNodes.forEach(repair);});});observer.observe(document.documentElement,{childList:true,subtree:true});function done(){repair(document);observer.disconnect();}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',done,{once:true});else done();window.addEventListener('load',function(){repair(document);},{once:true});})();\n");

__dasRun("das-upcoming-events-20261026","(function(){'use strict';if(location.pathname.replace(/\\/$/,'')!=='/dayton-area-guide')return;function refresh(){var root=document.getElementById('dayton-guest-events');if(!root)return;var parts=new Intl.DateTimeFormat('en-US',{timeZone:'America/New_York',year:'numeric',month:'2-digit',day:'2-digit'}).formatToParts(new Date()),date={};parts.forEach(function(p){date[p.type]=p.value;});var today=date.year+'-'+date.month+'-'+date.day;if(root.dataset.filteredDay===today)return;root.dataset.filteredDay=today;var cutoff=new Date(Date.UTC(Number(date.year),Number(date.month)-1,Number(date.day)+9)).toISOString().slice(0,10);root.querySelectorAll('.dge-event[data-end]').forEach(function(el){var end=el.getAttribute('data-end'),start=el.getAttribute('data-start');el.hidden=end<today||!!start&&start>cutoff;});root.querySelectorAll('details').forEach(function(group){var count=group.querySelectorAll('.dge-event:not([hidden])').length,badge=group.querySelector('.dge-count');if(badge)badge.textContent=count+' event'+(count===1?'':'s');group.hidden=count===0;});var range=root.querySelector('.dge-range'),year=range&&(range.textContent.match(/20\\d{2}/)||[])[0];if(year==='2026'){root.querySelectorAll('.dge-also a').forEach(function(a){var text=a.textContent,end=a.getAttribute('data-end');if(!end){if(text.indexOf('SALEM: Blood To Drink')===0&&text.indexOf('14\u201325')>-1)end='2026-10-25';else if(text.indexOf('The Stinky Cheese Man')===0&&text.indexOf('13\u201324')>-1)end='2026-10-24';else if(text.indexOf('Something Rotten!')===0&&text.indexOf('Nov. 8')>-1)end='2026-11-08';if(end)a.setAttribute('data-end',end);}if(end){a.hidden=end<today;if(a.nextElementSibling&&a.nextElementSibling.tagName==='BR')a.nextElementSibling.hidden=a.hidden;}});}var also=root.querySelector('.dge-also');if(also)also.hidden=!also.querySelector('a:not([hidden])');if(!root.querySelector('.dge-event:not([hidden])')&&!root.querySelector('.dge-also a:not([hidden])')&&!root.querySelector('.dge-empty')){var p=document.createElement('p');p.className='dge-empty';p.innerHTML='New event selections are being refreshed. <a href=\"https://www.daytonlive.org/events/\" target=\"_blank\" rel=\"noopener noreferrer\">See the current Dayton Live calendar \u2197</a>';root.appendChild(p);}}if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',refresh,{once:true});else refresh();window.addEventListener('pageshow',refresh);document.addEventListener('visibilitychange',function(){if(!document.hidden)refresh();});setInterval(refresh,60000);})();");

__dasRun("das-link-policy-20261029","\n(function(){\n'use strict';\nvar homes=window.DAS?DAS.paths():['/cottage-damore-miamisburg','/deer-bluff-landing-huber-heights','/koi-house-kettering','/meadow-run-retreat','/tandem-trails-retreat-xenia'];\nfunction path(p){return p.replace(/[/]$/,'')||'/';}\nfunction apply(a){\n if(!a||!a.matches('a[href]')||a.hasAttribute('download'))return;\n var u;try{u=new URL(a.getAttribute('href'),location.href);}catch(e){return;}\n if(!/^https?:$/.test(u.protocol))return;\n var internal=[location.hostname,'www.daytonareastays.com','daytonareastays.com'].indexOf(u.hostname)!==-1;\n var samePage=internal&&path(u.pathname)===path(location.pathname)&&u.search===location.search;\n var ownerrez=u.hostname==='ownerrez.com'||u.hostname.endsWith('.ownerrez.com');\n var propertyPage=homes.indexOf(path(location.pathname))!==-1;\n var newTab=!samePage&&!(ownerrez&&propertyPage)&&(!internal||homes.indexOf(path(u.pathname))!==-1);\n var target=newTab?'_blank':'_self';\n if(a.getAttribute('target')!==target)a.setAttribute('target',target);\n if(newTab&&!a.relList.contains('noopener'))a.relList.add('noopener');\n}\nfunction scan(root){if(root.nodeType!==1&&root.nodeType!==9)return;if(root.matches&&root.matches('a[href]'))apply(root);root.querySelectorAll('a[href]').forEach(apply);}\nfunction init(){scan(document);new MutationObserver(function(records){records.forEach(function(r){if(r.type==='attributes')apply(r.target);else r.addedNodes.forEach(scan);});}).observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeFilter:['href','target']});}\nif(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();\nfunction prepare(e){var el=e.target;apply(el&&el.closest?el.closest('a[href]'):null);}\ndocument.addEventListener('click',prepare,true);document.addEventListener('auxclick',prepare,true);\n})();\n");

__dasRun("das-koi-primary-photo-20261029","\n(function(){\n'use strict';\nvar photo='https://uc.orez.io/i/c55689c6135b49c89d3ea516d0ac19bb-Medium';\nvar cards='.dayton-property-card,.cmr-property-tile,.das-lodging-tile,.sp-stay-tile,.ds-card,.wk-stay-tile,.rd-stay-tile,.das-stay-tile,.mini-stay,.closing-home';\nfunction update(img){\n if(!img||img.tagName!=='IMG'||img.closest('.gallery-slide'))return;\n var card=img.closest(cards);if(!card)return;\n var koi=/koi/i.test(img.alt)||Array.from(card.querySelectorAll('a[href]')).some(function(a){try{return new URL(a.href,location.href).pathname.replace(/[/]$/,'')==='/koi-house-kettering';}catch(e){return false;}});\n if(!koi)return;\n img.setAttribute('data-das-optimized','1');\n img.removeAttribute('srcset');img.removeAttribute('data-srcset');\n if(img.getAttribute('src')!==photo)img.setAttribute('src',photo);\n ['data-src','data-image'].forEach(function(a){if(img.hasAttribute(a)&&img.getAttribute(a)!==photo)img.setAttribute(a,photo);});\n if(img.alt!=='Full Kitchen with Eat-in Counter at Koi House of Kettering')img.alt='Full Kitchen with Eat-in Counter at Koi House of Kettering';\n img.decoding='async';\n}\nfunction scan(root){if(root.nodeType!==1&&root.nodeType!==9)return;if(root.tagName==='IMG')update(root);root.querySelectorAll('img').forEach(update);}\nfunction init(){scan(document);new MutationObserver(function(records){records.forEach(function(r){if(r.type==='attributes')update(r.target);else r.addedNodes.forEach(scan);});}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:['src','srcset','data-src','data-srcset','data-image']});}\nif(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});else init();\nwindow.addEventListener('load',function(){scan(document);},{once:true});\n})();\n");
