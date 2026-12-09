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
    parking: "Free on-site parking",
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
