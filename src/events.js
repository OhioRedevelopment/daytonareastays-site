/* Dayton Area Guide — "What's Happening Nearby" events (one shared list).
   Used by the live Guide page (src/guide-events.js) and the warm Guide design (src/warm-page.js).
   Refreshed every 3 days by a Claude scheduled task (Tony approved Dec 2, 2026): it edits ONLY this file,
   runs build.py and commits. Each event: [start, end (YYYY-MM-DD), title, where, when, official URL].
   Keep events from major local venues/organizers, verified on the official site, ~4 weeks ahead.
   Past events hide themselves on the page, so stale rows are harmless but should be pruned. */
window.DAS_EVENTS = {
  updated: 'Dec. 4, 2026',
  verified: '2026-12-04',
  list: [
    ['2026-11-24', '2026-12-30', 'A Carillon Christmas', 'Carillon Historical Park · Dayton', 'Evenings from 5 p.m. · Closed Dec. 24–25', 'https://www.daytonhistory.org/'],
    ['2026-11-27', '2026-12-30', 'Legendary Lights of Clifton Mill', 'Historic Clifton Mill · Clifton', 'Nightly, 6–9 p.m. · Check the site for final dates', 'https://cliftonmill.com/christmas-lights'],
    ['2026-11-13', '2027-01-02', 'Deck the Diamond', 'Day Air Ballpark · Dayton', 'Dec. 5–6, then nightly Dec. 8–Jan. 2 (not Christmas)', 'https://www.dragonsdeckthediamond.com/'],
    ['2026-11-21', '2027-01-03', 'Rike’s Holiday Windows', 'Dayton Live · Downtown Dayton', 'Through Jan. 3', 'https://www.daytonlive.org/events/rikes-holiday-windows-2026/'],
    ['2026-11-12', '2026-12-28', 'Santa Claus: The Musical / The Gift of Christmas', 'La Comedia Dinner Theatre · Springboro', 'Selected performances', 'https://www.lacomedia.com/'],
    ['2026-10-17', '2027-01-10', 'Wall Power! Spectacular Quilts', 'Dayton Art Institute · Dayton', 'Exhibition through Jan. 10', 'https://www.daytonartinstitute.org/'],
    ['2026-12-04', '2026-12-31', 'Iconic Starfighters: Rivals of the Silver Screen', 'National Museum of the U.S. Air Force · Dayton', 'Exhibit through Dec. 31 · 501st Legion costumed visit Dec. 5, 10 a.m.–3 p.m.', 'https://www.nationalmuseum.af.mil/upcoming/events'],
    ['2026-12-04', '2026-12-04', 'Dayton Holiday Festival Kickoff & Grande Illumination', 'Courthouse Square & Dayton Arcade · Downtown Dayton', '5–8 p.m. · Tree lighting 6:30 p.m. · Mostly free', 'https://downtowndayton.org/things-to-do/holiday-festival'],
    ['2026-12-04', '2026-12-04', 'Christmas With The Petersens', 'Victoria Theatre · Dayton', 'One night only', 'https://www.daytonlive.org/events/christmas-with-the-petersens/'],
    ['2026-12-04', '2026-12-06', 'A Christmas Story: The Musical', 'Schuster Center · Dayton', 'Dec. 4–6', 'https://www.daytonlive.org/events/christmas-story/'],
    ['2026-12-09', '2026-12-20', 'Reindeer Sessions', 'Human Race Theatre · The Loft Theatre, Dayton', 'Dec. 9–20 · Adult holiday comedy, PG-16', 'https://humanracetheatre.org/shows/reindeer-sessions/'],
    ['2026-12-11', '2026-12-20', 'The Nutcracker', 'Dayton Ballet & Dayton Philharmonic · Schuster Center', 'Dec. 11–13 and 18–20 · Sensory-friendly show Dec. 18', 'https://www.daytonlive.org/events/nutcracker/'],
    ['2026-12-12', '2026-12-12', 'Flyers Men’s Basketball vs. South Florida', 'UD Arena · Dayton', 'Tip time to be announced', 'https://daytonflyers.com/sports/mens-basketball/schedule'],
    ['2026-12-13', '2026-12-13', 'Two Worlds: Above and Below the Sea', 'Victoria Theatre · Dayton', 'David Doubilet & Jennifer Hayes · 3 p.m.', 'https://www.daytonlive.org/events/david-doubilet-jennifer-hayes/'],
    ['2026-12-13', '2026-12-13', 'Raiders Women’s Basketball vs. Wilmington', 'Nutter Center · Fairborn', '2 p.m.', 'https://www.wright.edu/calendar/athletics'],
    ['2026-12-15', '2026-12-15', 'Flyers Men’s Basketball vs. UT Rio Grande Valley', 'UD Arena · Dayton', 'Tip time to be announced', 'https://daytonflyers.com/sports/mens-basketball/schedule'],
    ['2026-12-16', '2026-12-16', 'Handel’s Messiah', 'Dayton Philharmonic · Schuster Center', 'One night only · 7:30 p.m.', 'https://www.daytonlive.org/events/handels-messiah/'],
    ['2026-12-16', '2026-12-16', 'Raiders Men’s Basketball vs. Stetson', 'Nutter Center · Fairborn', '7 p.m.', 'https://www.wright.edu/calendar/athletics'],
    ['2026-12-18', '2026-12-19', 'The Littlest Angel', 'Dayton Contemporary Dance Company · UD Boll Theatre', 'Dec. 18 & 19, 7 p.m.', 'https://www.daytonlive.org/events/the-littlest-angel/'],
    ['2026-12-19', '2026-12-19', 'O Christmas Tea: A British Comedy', 'Victoria Theatre · Dayton', '3 and 7:30 p.m.', 'https://www.daytonlive.org/events/o-christmas-tea/'],
    ['2026-12-23', '2026-12-23', 'Flyers Men’s Basketball vs. Southeastern Louisiana', 'UD Arena · Dayton', 'Tip time to be announced', 'https://daytonflyers.com/sports/mens-basketball/schedule'],
    ['2027-01-02', '2027-01-02', 'Raiders Women’s Basketball vs. Oakland', 'Nutter Center · Fairborn', '2 p.m.', 'https://www.wright.edu/calendar/athletics'],
    ['2027-01-03', '2027-01-03', 'Raiders Men’s Basketball vs. Purdue Fort Wayne', 'Nutter Center · Fairborn', '2 p.m.', 'https://www.wright.edu/calendar/athletics'],
    ['2027-01-06', '2027-01-06', 'Raiders Men’s Basketball vs. IU Indy', 'Nutter Center · Fairborn', '7 p.m.', 'https://www.wright.edu/calendar/athletics'],
    ['2027-01-07', '2027-01-07', 'Raiders Women’s Basketball vs. Green Bay', 'Nutter Center · Fairborn', '7 p.m.', 'https://www.wright.edu/calendar/athletics']
  ]
};
