/* Dayton Area Guide — "What's Happening Nearby" events (one shared list).
   Used by the live Guide page (src/guide-events.js) and the warm Guide design (src/warm-page.js).
   Refreshed every 3 days by a Claude scheduled task (Tony approved Dec 2, 2026): it edits ONLY this file,
   runs build.py and commits. Each event: [start, end (YYYY-MM-DD), title, where, when, official URL].
   Keep events from major local venues/organizers, verified on the official site, ~4 weeks ahead.
   Past events hide themselves on the page, so stale rows are harmless but should be pruned. */
window.DAS_EVENTS = {
  updated: 'Dec. 7, 2026',
  verified: '2026-12-07',
  list: [
    ['2026-11-24', '2026-12-30', 'A Carillon Christmas', 'Carillon Historical Park · Dayton', 'Evenings from 5 p.m. · Closed Dec. 24–25', 'https://www.daytonhistory.org/'],
    ['2026-11-27', '2026-12-30', 'Legendary Lights of Clifton Mill', 'Historic Clifton Mill · Clifton', 'Nightly, 6–9 p.m. · Check the site for final dates', 'https://cliftonmill.com/christmas-lights'],
    ['2026-11-13', '2027-01-02', 'Deck the Diamond', 'Day Air Ballpark · Dayton', 'Nightly Dec. 8–Jan. 2 (not Christmas)', 'https://www.dragonsdeckthediamond.com/'],
    ['2026-11-21', '2027-01-03', 'Rike’s Holiday Windows', 'Dayton Live · Downtown Dayton', 'Through Jan. 3', 'https://www.daytonlive.org/events/rikes-holiday-windows-2026/'],
    ['2026-11-12', '2026-12-28', 'Santa Claus: The Musical / The Gift of Christmas', 'La Comedia Dinner Theatre · Springboro', 'Selected performances', 'https://www.lacomedia.com/'],
    ['2026-10-17', '2027-01-10', 'Wall Power! Spectacular Quilts', 'Dayton Art Institute · Dayton', 'Exhibition through Jan. 10', 'https://www.daytonartinstitute.org/'],
    ['2026-12-04', '2026-12-31', 'Iconic Starfighters: Rivals of the Silver Screen', 'National Museum of the U.S. Air Force · Dayton', 'Exhibit through Dec. 31', 'https://www.nationalmuseum.af.mil/upcoming/events'],
    ['2026-12-09', '2026-12-20', 'Reindeer Sessions', 'Human Race Theatre · The Loft Theatre, Dayton', 'Dec. 9–20 · Adult holiday comedy, PG-16', 'https://humanracetheatre.org/shows/reindeer-sessions/'],
    ['2026-12-11', '2026-12-20', 'The Nutcracker', 'Dayton Ballet & Dayton Philharmonic · Schuster Center', 'Dec. 11–13 and 18–20 · Sensory-friendly show Dec. 18', 'https://www.daytonlive.org/events/nutcracker/'],
    ['2026-12-12', '2026-12-12', 'Flyers Men’s Basketball vs. South Florida', 'UD Arena · Dayton', '7 p.m.', 'https://daytonflyers.com/sports/mens-basketball/schedule'],
    ['2026-12-13', '2026-12-13', 'Two Worlds: Above and Below the Sea', 'Victoria Theatre · Dayton', 'David Doubilet & Jennifer Hayes · 3 p.m.', 'https://www.daytonlive.org/events/david-doubilet-jennifer-hayes/'],
    ['2026-12-15', '2026-12-15', 'Flyers Men’s Basketball vs. UT Rio Grande Valley', 'UD Arena · Dayton', '7 p.m.', 'https://daytonflyers.com/sports/mens-basketball/schedule'],
    ['2026-12-16', '2026-12-16', 'Handel’s Messiah', 'Dayton Philharmonic · Schuster Center', 'One night only · 7:30 p.m.', 'https://www.daytonlive.org/events/handels-messiah/'],
    ['2026-12-16', '2026-12-16', 'Raiders Men’s Basketball vs. Stetson', 'Nutter Center · Fairborn', '7 p.m.', 'https://www.wright.edu/calendar/athletics'],
    ['2026-12-18', '2026-12-19', 'The Littlest Angel', 'Dayton Contemporary Dance Company · UD Boll Theatre', 'Dec. 18 & 19, 7 p.m.', 'https://www.daytonlive.org/events/the-littlest-angel/'],
    ['2026-12-19', '2026-12-19', 'O Christmas Tea: A British Comedy', 'Victoria Theatre · Dayton', '3 and 7:30 p.m.', 'https://www.daytonlive.org/events/o-christmas-tea/'],
    ['2026-12-19', '2026-12-19', 'Flyers Women’s Basketball vs. Purdue', 'UD Arena · Dayton', '1 p.m.', 'https://daytonflyers.com/sports/womens-basketball/schedule'],
    ['2026-12-23', '2026-12-23', 'Flyers Men’s Basketball vs. Southeastern Louisiana', 'UD Arena · Dayton', '7 p.m.', 'https://daytonflyers.com/sports/mens-basketball/schedule'],
    ['2026-12-30', '2026-12-30', 'Flyers Men’s Basketball vs. La Salle', 'UD Arena · Dayton', '7 p.m.', 'https://daytonflyers.com/sports/mens-basketball/schedule'],
    ['2027-01-03', '2027-01-03', 'Raiders Men’s Basketball vs. Purdue Fort Wayne', 'Nutter Center · Fairborn', '2 p.m.', 'https://www.wright.edu/calendar/athletics'],
    ['2027-01-06', '2027-01-06', 'Flyers Men’s Basketball vs. Loyola Chicago', 'UD Arena · Dayton', '7 p.m.', 'https://daytonflyers.com/sports/mens-basketball/schedule'],
    ['2027-01-13', '2027-01-13', 'Flyers Men’s Basketball vs. Richmond', 'UD Arena · Dayton', '7 p.m.', 'https://daytonflyers.com/sports/mens-basketball/schedule'],
    ['2027-01-14', '2027-01-14', 'Deconstructing the Music Live: Sgt. Pepper’s', 'PNC Arts Annex · Dayton', 'One night only · 7:30 p.m.', 'https://www.daytonlive.org/events/deconstructing-sgt-peppers/'],
    ['2027-01-14', '2027-01-17', 'Disney’s The Lion King Jr.', 'Muse Machine · Victoria Theatre, Dayton', 'Jan. 14–17', 'https://www.daytonlive.org/events/lion-king-jr/'],
    ['2027-01-16', '2027-01-16', 'Mahler’s First Symphony', 'Dayton Philharmonic · Schuster Center', 'One night only · 7:30 p.m.', 'https://www.daytonlive.org/events/mahler-bryan/']
  ]
};
