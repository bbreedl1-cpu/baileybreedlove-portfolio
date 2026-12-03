
const body = document.body;
const page = body.dataset.page;
const menuButton = document.querySelector('.menu-button');
const mobileMenu = document.querySelector('.mobile-menu');
const themeCheckboxes = document.querySelectorAll('.theme-checkbox');

if (menuButton && mobileMenu) {
  function setMenuOpen(isOpen) {
    mobileMenu.classList.toggle('open', isOpen);
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
    menuButton.textContent = isOpen ? '×' : '☰';
  }

  menuButton.addEventListener('click', () => {
    setMenuOpen(!mobileMenu.classList.contains('open'));
  });

  mobileMenu.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu.classList.contains('open')) {
      setMenuOpen(false);
      menuButton.focus();
    }
  });
}

if (localStorage.getItem('stagepass-theme') === 'dark') {
  body.classList.add('dark-mode');
}

function syncThemeControls() {
  const isDark = body.classList.contains('dark-mode');

  themeCheckboxes.forEach((checkbox) => {
    checkbox.checked = isDark;
  });

  document.querySelectorAll('.theme-label').forEach((label) => {
    label.textContent = isDark ? 'Light Mode' : 'Dark Mode';
  });
}

syncThemeControls();

themeCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener('change', () => {
    body.classList.toggle('dark-mode', checkbox.checked);
    localStorage.setItem('stagepass-theme', checkbox.checked ? 'dark' : 'light');
    syncThemeControls();
  });
});

const defaultTicketInfo = {
  ticketCount: '2 Tickets',
  ticketPrice: '$146.00',
  fees: '$22.00',
  totalPrice: '$168.00'
};

const eventCatalog = {
  'don-toliver': {
    ...defaultTicketInfo,
    name: 'Don Toliver',
    tour: 'Octane Tour',
    venue: 'Spectrum Center · Charlotte, NC',
    genre: 'Hip-Hop/Rap',
    type: 'concert',
    bio: 'Caleb Zackery "Don" Toliver, born June 12, 1994 is an American rapper, singer and songwriter. His debut mixtape, Donny Womack (2018), was released one day prior to fellow Houston rapper Travis Scotts album Astroworld, on which Toliver made a guest appearance. In the following week, he signed with Scotts record label, Cactus Jack Records, in a joint venture with Atlantic Records.',
    concerts: [
            { date: 'August 20th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Miami, FL - Watsco Center', name: 'Don Toliver: Octane' },
            { date: 'October 30th, 2026', day: 'Saturday', time: '8:00 PM', venue: 'Charlotte, NC - Spectrum Center', name: 'Don Toliver: Octane' },
            { date: 'September 3rd, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Chicago, IL - United Center', name: 'Don Toliver: Octane' },
            { date: 'September 10th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Atlanta, GA - State Farm Arena', name: 'Don Toliver: Octane' },
            { date: 'September 17th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Los Angeles, CA - Crypto.com Arena', name: 'Don Toliver: Octane' },
            { date: 'September 24th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'New York, NY - Madison Square Garden', name: 'Don Toliver: Octane' }       
        ],
    dateShort: 'Oct 30',
    dateShortUpper: 'OCT 30',
    dateFull: 'October 30, 2026',
    dateTime: '2026 · 8:00 PM',
    time: '8:00 PM',
    section: '112',
    row: 'J',
    seat: '8',
    image: 'https://i.scdn.co/image/ab6761610000e5ebeb63bf6379a9ea8453a30020',
    bannerImage: 'https://i.pinimg.com/736x/51/14/08/51140876116ccce357883864757c3538.jpg',
    fallback: 'assets/don-toliver.svg',
    ticketCode: 'STAGEPASS · DT-OCTANE-112-J-8'
  },
  'tame-impala': {
    ...defaultTicketInfo,
    name: 'Tame Impala',
    tour: 'DEADBEAT Tour',
    venue: 'Spectrum Center · Charlotte, NC',
    genre: 'Alternative/Pop',
    type: 'concert',
    bio: 'Tame Impala is the psychedelic music project of Australian singer and multi-instrumentalist Kevin Parker. In the recording studio, Parker writes, records, performs, and produces the projects music. As a touring act, Tame Impala consists of Parker (vocals, guitar, synthesiser), Dominic Simper (guitar, synthesiser), Jay Watson (synthesiser, vocals, guitar), Cam Avery (bass guitar, vocals, synthesiser), Julien Barbagallo (drums, vocals), and James Ireland (guitar, synthesiser). The group has a close affiliation with fellow Australian psychedelic rock band Pond, sharing members and collaborators, including Watson, Ireland, and formerly Nick Allbrook. Originally signed to Modular Recordings, Tame Impala signed in 2015 to Interscope Records in the United States and Fiction Records in the United Kingdom.',
          concerts: [
            { date: 'August 1st, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Charlotte, NC - Spectrum Center', name: 'Tame Impala: Deadbeat' },
            { date: 'August 8th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Atlanta, GA - State Farm Arena', name: 'Tame Impala: Deadbeat' },
            { date: 'August 15th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Tampa, FL - Amalie Arena', name: 'Tame Impala: Deadbeat' },
            { date: 'August 22nd, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Miami, FL - FTX Arena', name: 'Tame Impala: Deadbeat' },
            { date: 'August 29th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'New York, NY - Madison Square Garden', name: 'Tame Impala: Deadbeat' },
            { date: 'September 5th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Los Angeles, CA - Crypto.com Arena', name: 'Tame Impala: Deadbeat' }         
        ],
    dateShort: 'Aug 1',
    dateFull: 'August 1, 2026',
    dateTime: '2026 · 8:00 PM',
    time: '8:00 PM',
    section: '104',
    row: 'G',
    seat: '12',
    ticketCount: '2 Tickets',
    ticketPrice: '$146.00',
    fees: '$22.00',
    totalPrice: '$168.00',
    image: 'https://i.pinimg.com/736x/cc/30/64/cc3064a72ff13c91053eb7d9305b2a1c.jpg',
    bannerImage: 'https://radiantefm.s3.us-west-2.amazonaws.com/2022/10/tame-impala.jpg',
    fallback: 'assets/tame-impala.svg',
    ticketCode: 'STAGEPASS · TI-DEADBEAT-104-G-12'
  },
  'olivia-rodrigo': {
    ...defaultTicketInfo,
    name: 'Olivia Rodrigo',
    tour: 'GUTS Tour',
    venue: 'Spectrum Center · Charlotte, NC',
    genre: 'Pop',
    type: 'concert',
    bio: 'Olivia Isabel Rodrigo (born February 20, 2003) is an American singer-songwriter and actress. Rodrigo began her career as a child actress, appearing in commercials and the direct-to-video film An American Girl: Grace Stirs Up Success (2015). She rose to prominence with her leading roles in the Disney Channel series Bizaardvark (2016–2019) and the Disney+ series High School Musical: The Musical: The Series (2019–2022).',
    concerts: [
            { date: 'October 22nd, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Los Angeles, CA - Crypto.com Arena', name: 'Olivia Rodrigo: GUTS' },
            { date: 'October 29th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'New York, NY - Madison Square Garden', name: 'Olivia Rodrigo: GUTS' },
            { date: 'November 21st, 2026', day: 'Saturday', time: '7:30 PM', venue: 'Charlotte, NC - Spectrum Center', name: 'Olivia Rodrigo: GUTS' },
            { date: 'December 5th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Chicago, IL - United Center', name: 'Olivia Rodrigo: GUTS' },
            { date: 'December 12th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Atlanta, GA - State Farm Arena', name: 'Olivia Rodrigo: GUTS' },
            { date: 'December 19th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Miami, FL - FTX Arena', name: 'Olivia Rodrigo: GUTS' }
        
        ],
    dateShort: 'Nov 21',
    dateFull: 'November 21, 2026',
    dateTime: '2026 · 7:30 PM',
    time: '7:30 PM',
    section: '118',
    row: 'F',
    seat: '15',
    ticketCount: '2 Tickets',
    ticketPrice: '$146.00',
    fees: '$22.00',
    totalPrice: '$168.00',
    image: 'https://i.pinimg.com/736x/cd/0b/e6/cd0be687d320b6cf3ec57c5844506235.jpg',
    bannerImage: 'https://i.pinimg.com/736x/e0/32/e3/e032e3266b42edfac1944db7c9c01964.jpg',
    fallback: 'assets/olivia-rodrigo.svg',
    ticketCode: 'STAGEPASS · OR-GUTS-118-F-15'
  },
  'the-weeknd': {
    ...defaultTicketInfo,
    name: 'The Weeknd',
    tour: 'After Hours Til Dawn',
    venue: 'Spectrum Center · Charlotte, NC',
    genre: 'R&B/Pop',
    type: 'concert',
    bio: 'Abel Tesfaye (born Abel Makkonen Tesfaye, February 16, 1990), known professionally as the Weeknd, is a Canadian singer, songwriter, record producer, and actor.Regarded as an influential figure in popular music, he is known for his light-lyric tenor vocal range and falsetto, alternative R&B sound, and dark aesthetics, as well as the cinematic visuals and storytelling of his music videos. His accolades include 4 Grammy Awards, 20 Billboard Music Awards, 22 Juno Awards, 6 American Music Awards, 3 MTV Video Music Awards, and a Latin Grammy Award.',
    concerts: [
            { date: 'December 5th, 2026', day: 'Saturday', time: '8:00 PM', venue: 'Charlotte, NC - Spectrum Center', name: 'The Weeknd: After Hours Til Dawn' },
            { date: 'December 12th, 2026', day: 'Saturday', time: '8:00 PM', venue: 'Atlanta, GA - State Farm Arena', name: 'The Weeknd: After Hours Til Dawn' },
            { date: 'December 19th, 2026', day: 'Saturday', time: '8:00 PM', venue: 'Miami, FL - FTX Arena', name: 'The Weeknd: After Hours'},
            { date: 'December 26th, 2026', day: 'Saturday', time: '8:00 PM', venue: 'New York, NY - Madison Square Garden', name: 'The Weeknd: After Hours'},
            { date: 'January 2nd, 2027', day: 'Saturday', time: '8:00 PM', venue: 'Los Angeles, CA - Crypto.com Arena', name: 'The Weeknd: After Hours'},
            { date: 'January 9th, 2027', day: 'Saturday', time: '8:00 PM', venue: 'Chicago, IL - United Center', name: 'The Weeknd: After Hours'}          
          ],
    dateShort: 'Dec 5',
    dateFull: 'December 5, 2026',
    dateTime: '2026 · 8:00 PM',
    time: '8:00 PM',
    section: '106',
    row: 'H',
    seat: '9',
    image: 'https://www.republicrecords.com/cdn/shop/files/TheWeeknd-Edit.jpg?v=1746649811&width=2752',
    bannerImage: 'https://i.pinimg.com/736x/50/91/13/509113f69957b8db5a2def0dcb034515.jpg',
    fallback: 'assets/the-weeknd.svg',
    ticketCode: 'STAGEPASS · TW-AFTERHOURS-106-H-9'
  },
  'all-time-low': {
    ...defaultTicketInfo,
    name: 'All Time Low',
    tour: "Everyone's Talking!",
    venue: 'Spectrum Center · Charlotte, NC',
    genre: 'Pop Punk',
    type: 'concert',
    bio: 'All Time Low is an American rock band formed in Towson, Maryland, in 2003. Consisting of lead vocalist and rhythm guitarist Alex Gaskarth, lead guitarist Jack Barakat, bassist/backing vocalist Zack Merrick, and drummer Rian Dawson, the band took its name from lyrics in the song "Head on Collision" by New Found Glory. The band has consistently done year-long tours, headlined numerous tours, and has appeared at music festivals including Warped Tour, Reading and Leeds, and Soundwave.',
    concerts: [
            { date: 'October 1st, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Charlotte, NC - Spectrum Center', name: 'All Time Low: Everyone\'s Talking!' },
            { date: 'October 8th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Atlanta, GA - State Farm Arena', name: 'All Time Low: Everyone\'s Talking!' },
            { date: 'October 15th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Miami, FL - Wanda Metropolitano', name: 'All Time Low: Everyone\'s Talking!' },
            { date: 'October 22nd, 2026', day: 'Saturday', time: '7:00 PM', venue: 'New York, NY - Madison Square Garden', name: 'All Time Low: Everyone\'s Talking!' },
            { date: 'October 29th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Los Angeles, CA - Crypto.com Arena', name: 'All Time Low: Everyone\'s Talking!' },
            { date: 'November 5th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'Chicago, IL - United Center', name: 'All Time Low: Everyone\'s Talking!' }       
        ],
    dateShort: 'Oct 1',
    dateShortUpper: 'OCT 1',
    dateFull: 'October 1, 2026',
    dateTime: '2026 · 7:00 PM',
    time: '7:00 PM',
    section: '120',
    row: 'D',
    seat: '18',
    image: 'https://files.kerrang.com/production/images/All-Time-Low-pink-header-Jimmy-Fontaine.jpg?auto=compress&fit=max&w=3840',
    bannerImage: 'https://i.pinimg.com/736x/fb/0f/02/fb0f02536749a6e7f07440f8282a5252.jpg',
    fallback: 'assets/all-time-low.svg',
    ticketCode: 'STAGEPASS · ATL-TALKING-120-D-18'
  },

  'panthers-game': {
    ...defaultTicketInfo,
    name: 'Charlotte, NC - Bank of America Stadium',
    tour: 'NFL 2026 Season',
    genre: 'Football',
    type: 'sports',
    bio: 'The Carolina Panthers are a professional American football team based in Charlotte, North Carolina. They compete in the National Football League (NFL) as a member of the National Conference (NFC) South division.',
    concerts: [
      { date: 'October 1st, 2026', day: 'Saturday', time: '1:00 PM', venue: 'Carolina Panthers vs. New York Giants', name: 'Charlotte, NC - Bank of America Stadium' }, 
      { date: 'October 15th, 2026', day: 'Saturday', time: '1:00 PM', venue: 'Carolina Panthers vs. Dallas Cowboys', name: 'Charlotte, NC - Bank of America Stadium' },
      { date: 'October 29th, 2026', day: 'Saturday', time: '1:00 PM', venue: 'Carolina Panthers vs. Philadelphia Eagles', name: 'Charlotte, NC - Bank of America Stadium' },
      { date: 'November 12th, 2026', day: 'Saturday', time: '1:00 PM', venue: 'Carolina Panthers vs. Washington Commanders', name: 'Charlotte, NC - Bank of America Stadium' },
      { date: 'November 26th, 2026', day: 'Saturday', time: '1:00 PM', venue: 'Carolina Panthers vs. Tampa Bay Buccaneers', name: 'Charlotte, NC - Bank of America Stadium' },
      { date: 'December 10th, 2026', day: 'Saturday', time: '1:00 PM', venue: 'Carolina Panthers vs. New Orleans Saints', name: 'Charlotte, NC - Bank of America Stadium' }
    ],
    dateShort: 'Oct 1',
    dateShortUpper: 'OCT 1',
    dateFull: 'October 1, 2026',
    dateTime: '2026 · 1:00 PM',
    time: '1:00 PM',
    section: '100',
    row: 'A',
    seat: '5',
    image: 'https://i.pinimg.com/1200x/39/e2/d1/39e2d1511919a396049bd6943afacae1.jpg',
    bannerImage: 'https://i.pinimg.com/1200x/39/e2/d1/39e2d1511919a396049bd6943afacae1.jpg',
    fallback: 'assets/panthers.svg',
    ticketCode: 'STAGEPASS · PANTHERS-GAME-100-A-5'
  },

  'josh-johnson': {
    ...defaultTicketInfo,
    name: 'Josh Johnson Comedy Show',
    tour: 'Josh Johnson Live',
    genre: 'Comedy',
    type: 'comedy',
    bio: 'Josh Johnson is an American stand-up comedian, actor, and writer. He has appeared on various television shows and comedy specials, known for his sharp wit and observational humor.',
    concerts: [
      { date: 'November 5th, 2026', day: 'Saturday', time: '8:00 PM', venue: 'Charlotte, NC - Ovens Auditorium', name: 'Josh Johnson Live' },
      { date: 'November 12th, 2026', day: 'Saturday', time: '8:00 PM', venue: 'Miami, FL - Wanda Theatre', name: 'Josh Johnson Live' },
      { date: 'November 19th, 2026', day: 'Saturday', time: '8:00 PM', venue: 'New York, NY - Lincoln Center', name: 'Josh Johnson Live' },
      { date: 'November 26th, 2026', day: 'Saturday', time: '8:00 PM', venue: 'Los Angeles, CA - The Pantages Theatre', name: 'Josh Johnson Live' },
      { date: 'December 3rd, 2026', day: 'Saturday', time: '8:00 PM', venue: 'Chicago, IL - Goodman Theatre', name: 'Josh Johnson Live' },
      { date: 'December 10th, 2026', day: 'Saturday', time: '8:00 PM', venue: 'San Francisco, CA - War Memorial Opera House', name: 'Josh Johnson Live' }
    ],
    dateShort: 'Nov 5',
    dateShortUpper: 'NOV 5',
    dateFull: 'November 5, 2026',
    dateTime: '2026 · 8:00 PM',
    time: '8:00 PM',
    section: '100',
    row: 'A',
    seat: '5',
    image: 'https://i.pinimg.com/1200x/13/07/2a/13072a31331238ef05178cf96271c021.jpg',
    bannerImage: 'https://i.pinimg.com/1200x/13/07/2a/13072a31331238ef05178cf96271c021.jpg',
    fallback: 'assets/josh-johnson.svg',
    ticketCode: 'STAGEPASS · JOSH-JOHNSON-100-A-5'
  },

  'hamilton': {
    ...defaultTicketInfo,
    name: 'Hamilton Broadway Show',
    tour: 'Hamilton Live',
    genre: 'Theater',
    type: 'arts-theater',
    bio: 'Hamilton is a sung-and-rapped-through musical about the life of American Founding Father Alexander Hamilton, with music, lyrics, and book by Lin-Manuel Miranda. The show blends hip-hop, R&B, pop, and traditional show tunes to tell the story of Hamilton and the founding of the United States.',
    concerts: [
      { date: 'December 1st, 2026', day: 'Saturday', time: '7:00 PM', venue: 'New York, NY - Richard Rodgers Theatre', name: 'Hamilton Live' },
      { date: 'December 8th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'New York, NY - Richard Rodgers Theatre', name: 'Hamilton Live' },
      { date: 'December 15th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'New York, NY - Richard Rodgers Theatre', name: 'Hamilton Live' },
      { date: 'December 22nd, 2026', day: 'Saturday', time: '7:00 PM', venue: 'New York, NY - Richard Rodgers Theatre', name: 'Hamilton Live' },
      { date: 'December 29th, 2026', day: 'Saturday', time: '7:00 PM', venue: 'New York, NY - Richard Rodgers Theatre', name: 'Hamilton Live' },
      { date: 'January 5th, 2027', day: 'Saturday', time: '7:00 PM', venue: 'New York, NY - Richard Rodgers Theatre', name: 'Hamilton Live' }
    ],
    dateShort: 'Dec 1',
    dateShortUpper: 'DEC 1',
    dateFull: 'December 1, 2026',
    dateTime: '2026 · 7:00 PM',
    time: '7:00 PM',
    section: '100',
    row: 'A',
    seat: '5',
    image: 'https://i.pinimg.com/736x/1c/b7/e0/1cb7e0e5fee5c94b47d5b24c118dca37.jpg',
    bannerImage: 'https://i.pinimg.com/736x/1c/b7/e0/1cb7e0e5fee5c94b47d5b24c118dca37.jpg',
    fallback: 'assets/hamilton.svg',
    ticketCode: 'STAGEPASS · HAMILTON-100-A-5'
  }
};

const extrasCatalog = {
  parking: { name: 'Premium Parking', price: 49.99 },
  vip: { name: 'VIP Package', price: 99.99 },
  backstage: { name: 'Backstage Access', price: 129.00 }

};

const activeExtras = new Set();

function isKnownEvent(id) {
  return Object.hasOwn(eventCatalog, id);
}

const OWNED_TICKETS_KEY = 'stagepass-owned-tickets';
const RESALE_LISTINGS_KEY = 'stagepass-resale-listings';
const LAST_TICKET_KEY = 'stagepass-last-ticket-id';

function readStoredArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}

function writeStoredArray(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function readCurrentSelection(eventId) {
  try {
    const value = JSON.parse(sessionStorage.getItem('stagepass-selection') || 'null');
    return value && value.event === eventId ? value : null;
  } catch {
    return null;
  }
}

function concertDateSnapshot(show, fallbackEvent) {
  if (!show) {
    return {
      dateFull: fallbackEvent.dateFull,
      dateShort: fallbackEvent.dateShort,
      dateShortUpper: fallbackEvent.dateShort.toUpperCase(),
      time: fallbackEvent.time,
      venue: fallbackEvent.venue
    };
  }

  const cleanDate = show.date.replace(/(\d+)(st|nd|rd|th)/i, '$1');
  const date = new Date(`${cleanDate} 12:00:00`);
  const venueParts = show.venue.split(' - ');
  const venue = venueParts.length === 2 ? `${venueParts[1]} · ${venueParts[0]}` : show.venue;

  if (Number.isNaN(date.getTime())) {
    return { dateFull: show.date, dateShort: show.date, dateShortUpper: show.date.toUpperCase(), time: show.time, venue };
  }

  const short = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  return {
    dateFull: date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }),
    dateShort: short,
    dateShortUpper: short.toUpperCase(),
    time: show.time,
    venue
  };
}

function getOwnedTicketForEvent(eventId) {
  const tickets = readStoredArray(OWNED_TICKETS_KEY);
  const lastTicketId = localStorage.getItem(LAST_TICKET_KEY);
  return tickets.find((ticket) => ticket.id === lastTicketId && ticket.eventId === eventId)
    || [...tickets].reverse().find((ticket) => ticket.eventId === eventId)
    || null;
}

function updateOwnedTicket(ticketId, patch) {
  const tickets = readStoredArray(OWNED_TICKETS_KEY);
  const index = tickets.findIndex((ticket) => ticket.id === ticketId);
  if (index < 0) return null;
  tickets[index] = { ...tickets[index], ...patch, updatedAt: new Date().toISOString() };
  writeStoredArray(OWNED_TICKETS_KEY, tickets);
  return tickets[index];
}

function recordCompletedPurchase(eventId, event) {
  const selection = readCurrentSelection(eventId) || {
    event: eventId,
    section: event.section,
    row: event.row,
    seat: event.seat,
    count: 1,
    unitPrice: Number(String(event.ticketPrice).replace(/[^\d.]/g, '')) || 73,
    feePerTicket: 11,
    venueIndex: 0,
    resaleListingId: null
  };

  const venueIndex = Number.isInteger(Number(selection.venueIndex)) ? Number(selection.venueIndex) : 0;
  const show = event.concerts?.[venueIndex];
  const snapshot = concertDateSnapshot(show, event);
  const tickets = readStoredArray(OWNED_TICKETS_KEY);
  const resaleListings = readStoredArray(RESALE_LISTINGS_KEY);

  if (selection.resaleListingId) {
    const listingIndex = resaleListings.findIndex((listing) => listing.id === selection.resaleListingId && listing.status === 'active');
    if (listingIndex >= 0) {
      resaleListings[listingIndex] = { ...resaleListings[listingIndex], status: 'sold', soldAt: new Date().toISOString() };
      writeStoredArray(RESALE_LISTINGS_KEY, resaleListings);
      const sellerIndex = tickets.findIndex((ticket) => ticket.id === resaleListings[listingIndex].ticketId);
      if (sellerIndex >= 0) tickets[sellerIndex] = { ...tickets[sellerIndex], status: 'resale_sold', updatedAt: new Date().toISOString() };
    }
  }

  const activeExtrasNames = typeof activeExtras !== 'undefined'
    ? [...activeExtras].map(key => extrasCatalog[key]?.name).filter(Boolean)
    : [];

  const requestedCount = selection.resaleListingId ? 1 : Math.max(1, Number(selection.count) || 1);
  const baseSeatText = String(selection.seat ?? '').trim();
  const numericSeat = /^\d+$/.test(baseSeatText) ? Number(baseSeatText) : null;
  const trailingSeat = baseSeatText.match(/^(.*?)(\d+)$/);
  const seatSeed = [...`${eventId}-${selection.section}-${selection.row}-${baseSeatText}`]
    .reduce((sum, char) => sum + char.charCodeAt(0), 0);
  const fallbackSeatStart = (seatSeed % 16) + 4;

  const purchased = [];
  for (let index = 0; index < requestedCount; index += 1) {
    let seat;
    if (numericSeat !== null) {
      seat = String(numericSeat + index);
    } else if (trailingSeat) {
      seat = `${trailingSeat[1]}${Number(trailingSeat[2]) + index}`;
    } else {
      seat = String(fallbackSeatStart + index);
    }

    const id = `ticket-${Date.now()}-${index}-${Math.random().toString(36).slice(2, 7)}`;
    const ticket = {
      id,
      eventId,
      venueIndex,
      section: selection.section,
      row: selection.row,
      seat,
      count: 1,
      unitPrice: Number(selection.unitPrice) || 0,
      feePerTicket: Number(selection.feePerTicket) || 0,
      extras: [...activeExtrasNames],
      status: 'active',
      source: selection.resaleListingId ? 'fan_resale' : 'standard',
      resaleListingId: null,
      ...snapshot,
      purchasedAt: new Date().toISOString()
    };
    tickets.push(ticket);
    purchased.push(ticket);
  }

  writeStoredArray(OWNED_TICKETS_KEY, tickets);
  if (purchased.length) localStorage.setItem(LAST_TICKET_KEY, purchased[purchased.length - 1].id);
  return purchased[purchased.length - 1] || null;
}

function ensureLegacyOwnedTicket(eventId, event) {
  const existing = getOwnedTicketForEvent(eventId);
  if (existing || localStorage.getItem('stagepass-purchased-event') !== eventId) return existing;
  return recordCompletedPurchase(eventId, event);
}

const eventIdFromUrl = new URLSearchParams(window.location.search).get('event');
const selectedEventId = localStorage.getItem('stagepass-selected-event');
const purchasedEventId = localStorage.getItem('stagepass-purchased-event');

let currentEventId;
if (page === 'ticket') {
  currentEventId = isKnownEvent(purchasedEventId) ? purchasedEventId : null;
} else if (isKnownEvent(eventIdFromUrl)) {
  currentEventId = eventIdFromUrl;
} else if (isKnownEvent(selectedEventId)) {
  currentEventId = selectedEventId;
} else {
  currentEventId = 'tame-impala';
}

const currentEvent = currentEventId ? eventCatalog[currentEventId] : null;

if (page === 'ticket' && !currentEvent) {
  document.querySelector('#ticket-banner').hidden = true;
  document.querySelector('#ticket-viewer').hidden = true;
  document.querySelector('#ticket-empty').hidden = false;
  document.title = 'StagePass | My Ticket';
} else if ((page === 'checkout' || page === 'ticket') && currentEvent) {
  if (page === 'checkout') {
    localStorage.setItem('stagepass-selected-event', currentEventId);
  }

  const fieldValues = {
    name: currentEvent.name,
    tour: currentEvent.tour,
    venue: currentEvent.venue,
    dateShort: currentEvent.dateShort,
    dateShortUpper: currentEvent.dateShort.toUpperCase(),
    dateTime: currentEvent.dateTime,
    time: currentEvent.time,
    section: currentEvent.section,
    row: currentEvent.row,
    seat: currentEvent.seat,
    seatSummary: `Section ${currentEvent.section} · Row ${currentEvent.row}`,
    ticketCount: currentEvent.ticketCount,
    ticketPrice: currentEvent.ticketPrice,
    fees: currentEvent.fees,
    totalPrice: currentEvent.totalPrice,
    confirmationLabel: `${currentEvent.name} · ${currentEvent.tour}`,
    ticketEventLine: `${currentEvent.dateFull} · ${currentEvent.venue}`,
    ticketCode: currentEvent.ticketCode
  };

  Object.entries(fieldValues).forEach(([field, value]) => {
    document.querySelectorAll(`[data-event-field="${field}"]`).forEach((element) => {
      element.textContent = value;
    });
  });

  document.querySelectorAll('[data-event-image]').forEach((image) => {
    image.src = currentEvent.image;
    image.dataset.fallback = currentEvent.fallback;
    image.alt = `${currentEvent.name} concert artwork`;
  });

  document.title = `StagePass | ${page === 'checkout' ? 'Checkout' : 'Ticket'} - ${currentEvent.name}`;

  const ticketRecord = page === 'ticket' ? ensureLegacyOwnedTicket(currentEventId, currentEvent) : null;
  const selection = page === 'checkout' ? readCurrentSelection(currentEventId) : ticketRecord;

  if (page === 'ticket' && ticketRecord && ticketRecord.extras && ticketRecord.extras.length > 0) {
    const extrasRow = document.querySelector('#ticket-extras-row');
    const extrasList = document.querySelector('#ticket-extras-list');
    if (extrasRow && extrasList) {
      extrasList.innerHTML = ticketRecord.extras
      .map((extra) => `<span class="ticket-extra-badge">${extra}</span>`)
      .join('');
      extrasRow.hidden = false;
    }
  }

  if (selection) {
    const show = currentEvent.concerts?.[Number(selection.venueIndex) || 0];
    const snapshot = ticketRecord || concertDateSnapshot(show, currentEvent);
    const count = Number(selection.count) || 1;
    const unitPrice = Number(selection.unitPrice) || 0;
    const feePerTicket = Number(selection.feePerTicket) || 0;
    const detailValues = {
      section: selection.section,
      row: selection.row,
      seat: selection.seat,
      seatSummary: `Section ${selection.section} · Row ${selection.row} · Seat ${selection.seat}`,
      venue: snapshot.venue,
      dateShort: snapshot.dateShort,
      dateShortUpper: snapshot.dateShortUpper,
      time: snapshot.time,
      dateTime: `${(snapshot.dateFull.match(/\d{4}/) || ['2026'])[0]} · ${snapshot.time}`,
      ticketEventLine: `${snapshot.dateFull} · ${snapshot.venue}`,
      ...(page === 'checkout' ? {
        ticketCount: `${count} Ticket${count === 1 ? '' : 's'}`,
        ticketPrice: `$${(unitPrice * count).toFixed(2)}`,
        fees: `$${(feePerTicket * count).toFixed(2)}`,
        totalPrice: `$${((unitPrice + feePerTicket) * count).toFixed(2)}`
      } : {})
    };
    Object.entries(detailValues).forEach(([field, value]) => {
      document.querySelectorAll(`[data-event-field="${field}"]`).forEach((element) => { element.textContent = value; });
    });
  }
}

document.querySelectorAll('img[data-fallback]').forEach((image) => {
  function useFallback() {
    if (image.src.endsWith(image.dataset.fallback)) return;
    image.src = image.dataset.fallback;
  }

  image.addEventListener('error', useFallback);

  if (image.complete && image.naturalWidth === 0) useFallback();
});

document.querySelectorAll('.event-card[href*="concertinfo.html"], .event-card[href*="checkout.html"]').forEach((card) => {
  card.addEventListener('click', () => {
    const eventId = new URL(card.href, window.location.href).searchParams.get('event');
    if (isKnownEvent(eventId)) {
      localStorage.setItem('stagepass-selected-event', eventId);
    }
  });
});

const searchInput = document.querySelector('#event-search');
const searchWrap = document.querySelector('#event-search-wrap');
const suggestionBox = document.querySelector('#search-suggestions');
const eventCards = [...document.querySelectorAll('.event-card')];
const emptyResults = document.querySelector('#empty-results');
const categoryButtons = [...document.querySelectorAll('.category-pill')];
const filterToggle = document.querySelector('#category-filter-toggle');
const filterOptions = document.querySelector('#category-filter-options');
const filterWrap = document.querySelector('#category-filter-wrap');
if (filterOptions) filterOptions.hidden = true;
filterToggle?.addEventListener('click', () => {
  const opening = filterOptions.hidden;
  filterOptions.hidden = !opening;
  filterToggle.setAttribute('aria-expanded', String(opening));
});
document.addEventListener('click', (event) => {
  if (filterWrap && !filterWrap.contains(event.target)) {
    filterOptions.hidden = true;
    filterToggle.setAttribute('aria-expanded', 'false');
  }
});
filterWrap?.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    filterOptions.hidden = true;
    filterToggle.setAttribute('aria-expanded', 'false');
    filterToggle.focus();
  }
});
let selectedCategory = 'all';
let activeSuggestionIndex = -1;

const artistBank = Object.entries(eventCatalog).map(([id, event]) => ({ id, event }));

const tourBank = Object.entries(eventCatalog)
  .filter(([, event]) => event.tour)
  .map(([id, event]) => ({ id, event, label: event.tour }));

const venueBank = [];
Object.entries(eventCatalog).forEach(([id, event]) => {
  (event.concerts || []).forEach((show, venueIndex) => {
    const parts = show.venue.split(' - ');
    const city = parts.length > 1 ? parts[0].trim() : '';
    const venue = parts.length > 1 ? parts.slice(1).join(' - ').trim() : show.venue.trim();

    venueBank.push({ id, event, venueIndex, label: venue, city });
  });
});

function normalizeSearchText(value) {
  return String(value || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function matchesSearchPrefix(label, query) {
  const normalizedLabel = normalizeSearchText(label);
  const normalizedQuery = normalizeSearchText(query);
  if (!normalizedQuery) return false;

  return normalizedLabel.startsWith(normalizedQuery)
    || normalizedLabel.split(' ').some((word) => word.startsWith(normalizedQuery));
}

function closeSuggestions() {
  if (!suggestionBox || !searchInput) return;
  suggestionBox.hidden = true;
  suggestionBox.replaceChildren();
  searchInput.setAttribute('aria-expanded', 'false');
  searchInput.removeAttribute('aria-activedescendant');
  activeSuggestionIndex = -1;
}

function setActiveSuggestion(index) {
  if (!suggestionBox || !searchInput) return;
  const options = [...suggestionBox.querySelectorAll('.search-suggestion')];
  if (!options.length) return;

  activeSuggestionIndex = (index + options.length) % options.length;
  options.forEach((option, optionIndex) => {
    const active = optionIndex === activeSuggestionIndex;
    option.classList.toggle('active', active);
    option.setAttribute('aria-selected', String(active));
  });

  searchInput.setAttribute('aria-activedescendant', options[activeSuggestionIndex].id);
  options[activeSuggestionIndex].scrollIntoView({ block: 'nearest' });
}

function appendSearchGroup(heading, items, buildResult) {
  if (!suggestionBox || !items.length) return;

  const group = document.createElement('section');
  group.className = 'search-result-group';
  group.setAttribute('aria-label', heading);

  const title = document.createElement('div');
  title.className = 'search-result-heading';
  title.textContent = heading;
  group.append(title);

  items.forEach((item) => group.append(buildResult(item)));
  suggestionBox.append(group);
}

function buildArtistSuggestion({ id, event }) {
  const link = document.createElement('a');
  link.className = 'search-suggestion search-suggestion-artist';
  link.href = `concertinfo.html?event=${encodeURIComponent(id)}`;
  link.setAttribute('role', 'option');
  link.setAttribute('aria-selected', 'false');

  const art = document.createElement('img');
  art.className = 'search-suggestion-art';
  art.src = event.image || event.fallback;
  art.alt = '';
  if (event.fallback) {
    art.addEventListener('error', () => {
      if (art.src.endsWith(event.fallback)) return;
      art.src = event.fallback;
    }, { once: true });
  }

  const name = document.createElement('strong');
  name.className = 'search-suggestion-title';
  name.textContent = event.name;

  link.append(art, name);
  link.addEventListener('click', () => localStorage.setItem('stagepass-selected-event', id));
  return link;
}

function buildTourSuggestion({ id, event, label }) {
  const link = document.createElement('a');
  link.className = 'search-suggestion search-suggestion-text';
  link.href = `concertinfo.html?event=${encodeURIComponent(id)}&searchType=tour`;
  link.setAttribute('role', 'option');
  link.setAttribute('aria-selected', 'false');

  const copy = document.createElement('span');
  copy.className = 'search-suggestion-copy';
  const title = document.createElement('strong');
  title.className = 'search-suggestion-title';
  title.textContent = label;
  const meta = document.createElement('small');
  meta.textContent = event.name;
  copy.append(title, meta);
  link.append(copy);

  link.addEventListener('click', () => localStorage.setItem('stagepass-selected-event', id));
  return link;
}

function buildVenueSuggestion({ id, event, venueIndex, label, city }) {
  const link = document.createElement('a');
  link.className = 'search-suggestion search-suggestion-text';
  link.href = `concertinfo.html?event=${encodeURIComponent(id)}&venueIndex=${venueIndex}&searchType=venue#concert-dates`;
  link.setAttribute('role', 'option');
  link.setAttribute('aria-selected', 'false');

  const copy = document.createElement('span');
  copy.className = 'search-suggestion-copy';
  const title = document.createElement('strong');
  title.className = 'search-suggestion-title';
  title.textContent = label;
  const meta = document.createElement('small');
  meta.textContent = city ? `${city} · ${event.name}` : event.name;
  copy.append(title, meta);
  link.append(copy);

  link.addEventListener('click', () => localStorage.setItem('stagepass-selected-event', id));
  return link;
}

function renderSearchSuggestions(rawQuery) {
  if (!suggestionBox || !searchInput) return;

  const query = normalizeSearchText(rawQuery);
  suggestionBox.replaceChildren();
  activeSuggestionIndex = -1;

  if (!query) {
    closeSuggestions();
    return;
  }

  const artistMatches = artistBank
    .filter(({ event }) => matchesSearchPrefix(event.name, query))
    .sort((a, b) => a.event.name.localeCompare(b.event.name))
    .slice(0, 5);

  const tourMatches = tourBank
    .filter(({ label }) => matchesSearchPrefix(label, query))
    .sort((a, b) => a.label.localeCompare(b.label))
    .slice(0, 5);

  const venueMatches = venueBank
    .filter(({ label, city }) => matchesSearchPrefix(label, query) || matchesSearchPrefix(city, query))
    .sort((a, b) => a.label.localeCompare(b.label) || a.event.name.localeCompare(b.event.name))
    .slice(0, 6);

  if (!artistMatches.length && !tourMatches.length && !venueMatches.length) {
    const empty = document.createElement('div');
    empty.className = 'search-suggestion-empty';
    empty.setAttribute('role', 'status');
    empty.innerHTML = '<strong>No artists, tours, eventsor venues found</strong><span>Try another artist, tour, city, or venue.</span>';
    suggestionBox.append(empty);
  } else {
    appendSearchGroup('Artists, Teams, or Attractions', artistMatches, buildArtistSuggestion);
    appendSearchGroup('Tours', tourMatches, buildTourSuggestion);
    appendSearchGroup('Venues', venueMatches, buildVenueSuggestion);

    suggestionBox.querySelectorAll('.search-suggestion').forEach((link, index) => {
      link.id = `search-suggestion-${index}`;
    });
  }

  suggestionBox.hidden = false;
  searchInput.setAttribute('aria-expanded', 'true');
}

if (searchInput) {
  searchInput.addEventListener('input', () => renderSearchSuggestions(searchInput.value));

  searchInput.addEventListener('focus', () => {
    if (searchInput.value.trim()) renderSearchSuggestions(searchInput.value);
  });

  searchInput.addEventListener('keydown', (event) => {
    const options = suggestionBox ? [...suggestionBox.querySelectorAll('.search-suggestion')] : [];

    if (event.key === 'ArrowDown' && options.length) {
      event.preventDefault();
      setActiveSuggestion(activeSuggestionIndex + 1);
    } else if (event.key === 'ArrowUp' && options.length) {
      event.preventDefault();
      setActiveSuggestion(activeSuggestionIndex - 1);
    } else if (event.key === 'Enter' && activeSuggestionIndex >= 0 && options[activeSuggestionIndex]) {
      event.preventDefault();
      options[activeSuggestionIndex].click();
    } else if (event.key === 'Escape') {
      closeSuggestions();
    }
  });
}

document.addEventListener('click', (event) => {
  if (searchWrap && !searchWrap.contains(event.target)) closeSuggestions();
});

function filterEventsByCategory() {
  if (!eventCards.length) return;
  let visibleCount = 0;

  eventCards.forEach((card) => {
    const category = card.dataset.category;
    const show = selectedCategory === 'all' 
    ? category === 'music'
    : category === selectedCategory;
    card.hidden = !show;
    if (show) visibleCount += 1;
  });

  if (emptyResults) emptyResults.hidden = visibleCount !== 0;
}

categoryButtons.forEach((button) => {
  button.addEventListener('click', () => {
    categoryButtons.forEach((item) => {
      item.classList.remove('active');
      item.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('active');
    button.setAttribute('aria-pressed', 'true');
    selectedCategory = button.dataset.category;
    filterEventsByCategory();
    if (filterOptions) filterOptions.hidden = true;
    filterToggle?.setAttribute('aria-expanded', 'false');
    if (filterToggle) filterToggle.textContent = button.dataset.category === 'all' ? '☷ Filter' : `☷ ${button.textContent.trim()}`;
  });
});

document.querySelectorAll('.choice-button').forEach((button) => {
  button.addEventListener('click', () => {
    const group = button.dataset.choiceGroup;
    document.querySelectorAll(`[data-choice-group="${group}"]`).forEach((item) => {
      item.classList.remove('selected');
      item.setAttribute('aria-pressed', 'false');
    });
    button.classList.add('selected');
    button.setAttribute('aria-pressed', 'true');
  });
});

const timerDisplay = document.querySelector('#checkout-timer');
const addMinuteButton = document.querySelector('#add-minute');
let secondsRemaining = 9 * 60 + 32;
let timerInterval;

function drawTimer() {
  if (!timerDisplay) return;
  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

if (timerDisplay) {
  timerInterval = window.setInterval(() => {
    if (secondsRemaining > 0) {
      secondsRemaining -= 1;
      drawTimer();
    }
  }, 1000);
}

if (addMinuteButton) {
  addMinuteButton.addEventListener('click', () => {
    secondsRemaining += 60;
    drawTimer();
  });
}

const cardNumber = document.querySelector('#card-number');
if (cardNumber) {
  cardNumber.addEventListener('input', () => {
    const digits = cardNumber.value.replace(/\D/g, '');
    cardNumber.value = digits.replace(/(.{4})/g, '$1 ').trim();
  });
}

const cardExpiry = document.querySelector('#card-expiry');
if (cardExpiry) {
  cardExpiry.addEventListener('input', () => {
    const digits = cardExpiry.value.replace(/\D/g, '').slice(0, 4);
    cardExpiry.value = digits.length > 2 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
  });
}

const cardCvv = document.querySelector('#card-cvv');
if (cardCvv) {
  cardCvv.addEventListener('input', () => {
    cardCvv.value = cardCvv.value.replace(/\D/g, '').slice(0, 4);
  });
}

const deliveryPhone = document.querySelector('#delivery-phone');
deliveryPhone?.addEventListener('input', () => {
  const digits = deliveryPhone.value.replace(/\D/g, '').slice(0, 10);
  if (digits.length > 6) deliveryPhone.value = `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`;
  else if (digits.length > 3) deliveryPhone.value = `(${digits.slice(0, 3)}) ${digits.slice(3)}`;
  else if (digits.length) deliveryPhone.value = `(${digits}`;
  else deliveryPhone.value = '';
});
const deliveryEmail = document.querySelector('#delivery-email');
const checkoutFields = [deliveryPhone, deliveryEmail, cardNumber, cardExpiry, cardCvv].filter(Boolean);

function checkoutFieldError(input, message = '') {
  if (!input) return;
  const error = document.querySelector(`#${input.id}-error`);
  input.classList.toggle('is-invalid', Boolean(message));
  if (message) input.setAttribute('aria-invalid', 'true');
  else input.removeAttribute('aria-invalid');
  if (error) error.textContent = message;
}

function updateDeliveryContact() {
  const emailSelected = document.querySelector('[data-choice-group="delivery"].selected')?.textContent.trim() === 'Email';
  const phoneLabel = document.querySelector('#delivery-phone-label');
  const emailLabel = document.querySelector('#delivery-email-label');
  if (!deliveryPhone || !deliveryEmail) return;
  deliveryPhone.hidden = emailSelected;
  phoneLabel.hidden = emailSelected;
  document.querySelector('#delivery-phone-error').hidden = emailSelected;
  deliveryEmail.hidden = !emailSelected;
  emailLabel.hidden = !emailSelected;
  document.querySelector('#delivery-email-error').hidden = !emailSelected;
  checkoutFieldError(deliveryPhone);
  checkoutFieldError(deliveryEmail);
}

document.querySelectorAll('[data-choice-group="delivery"]').forEach(button => {
  button.addEventListener('click', updateDeliveryContact);
});
updateDeliveryContact();

function validateCheckoutField(input) {
  const value = input.value.trim();
  if (input === deliveryPhone) {
    const digits = value.replace(/\D/g, '');
    if (!value) return 'Enter a mobile phone number.';
    if (digits.length !== 10) return 'Enter a valid 10-digit US phone number.';
  } else if (input === deliveryEmail) {
    if (!value) return 'Enter an email address.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address (for example, name@example.com).';
  } else if (input === cardNumber) {
    const digits = value.replace(/\s/g, '');
    if (!/^\d+$/.test(digits)) return 'Enter any numeric card number for this demo.';
  } else if (input === cardExpiry) {
    if (!value) return 'Enter the expiration date.';
    const match = /^(\d{2})\/(\d{2})$/.exec(value);
    if (!match || +match[1] < 1 || +match[1] > 12) return 'Use a valid expiration date in MM/YY format.';
    const now = new Date();
    const expiryYear = 2000 + Number(match[2]);
    if (expiryYear < now.getFullYear() || (expiryYear === now.getFullYear() && +match[1] < now.getMonth() + 1)) return 'This card has expired.';
  } else if (input === cardCvv) {
    if (!value) return 'Enter your card security code.';
    if (!/^\d{3,4}$/.test(value)) return 'CVV must be 3 or 4 digits.';
  }
  return '';
}

checkoutFields.forEach(input => {
  input.addEventListener('blur', () => {
    if (!input.hidden && !input.closest('.payment-fields')?.hidden) checkoutFieldError(input, validateCheckoutField(input));
  });
  input.addEventListener('input', () => {
    if (input.classList.contains('is-invalid')) checkoutFieldError(input, validateCheckoutField(input));
  });
});

function validateCheckout() {
  const emailSelected = !deliveryEmail?.hidden;
  const inputs = [emailSelected ? deliveryEmail : deliveryPhone];
  const creditCardSelected = document.querySelector('[data-choice-group="payment"].selected')?.textContent.trim() === 'Credit Card';
  if (creditCardSelected) inputs.push(cardNumber, cardExpiry, cardCvv);
  let firstInvalid = null;
  inputs.filter(Boolean).forEach(input => {
    const error = validateCheckoutField(input);
    checkoutFieldError(input, error);
    if (error && !firstInvalid) firstInvalid = input;
  });
  if (firstInvalid) firstInvalid.focus();
  return !firstInvalid;
}

document.querySelectorAll('[data-choice-group="payment"]').forEach(button => {
  button.addEventListener('click', () => {
    const cardSelected = button.textContent.trim() === 'Credit Card';
    const fields = document.querySelector('.payment-fields');
    if (fields) fields.hidden = !cardSelected;
    [cardNumber, cardExpiry, cardCvv].forEach(input => checkoutFieldError(input));
  });
});

const checkoutShell = document.querySelector('#checkout-shell');
const processingState = document.querySelector('#processing-state');
const confirmationState = document.querySelector('#confirmation-state');
const confirmButton = document.querySelector('#confirm-purchase');
const progressBar = document.querySelector('#progress-bar');
const progressLabel = document.querySelector('#progress-label');
const purchaseProgress = document.querySelector('#purchase-progress');
const formMessage = document.querySelector('#form-message');

function showProgress(percent) {
  if (progressBar) progressBar.style.width = `${percent}%`;
  if (progressLabel) progressLabel.textContent = `${percent}%`;
  if (purchaseProgress) purchaseProgress.setAttribute('aria-valuenow', String(percent));
}

if (confirmButton) {
  confirmButton.addEventListener('click', () => {
    if (secondsRemaining <= 0) {
      formMessage.textContent = 'The ticket hold expired. Add one minute to continue the demo.';
      return;
    }

    if (!validateCheckout()) {
      formMessage.textContent = 'Please correct the highlighted fields before continuing.';
      return;
    }
    formMessage.textContent = '';
    window.clearInterval(timerInterval);

    checkoutShell.hidden = true;
    processingState.hidden = false;
    confirmationState.hidden = true;
    showProgress(25);

    [50, 75, 100].forEach((percent, index) => {
      window.setTimeout(() => {
        showProgress(percent);

        if (percent === 100) {
          window.setTimeout(() => {
            recordCompletedPurchase(currentEventId, currentEvent);
            localStorage.setItem('stagepass-purchased-event', currentEventId);
            processingState.hidden = true;
            confirmationState.hidden = false;
            confirmationState.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }, 450);
        }
      }, 650 * (index + 1));
    });
  });
}

if (page === 'checkout') {
  const extrasList = document.querySelector('#extras-summary-container');
  const extrasTotal = document.querySelector('[data-event-field="totalPrice"]');

  function getBaseTicketPrice() {
    const ticketPriceStr = document.querySelector('[data-event-field="ticketPrice"]')?.textContent || '$146.00';
    const feeStr = document.querySelector('[data-event-field="fees"]')?.textContent || '$14.00';
    const ticketPrice = parseFloat(ticketPriceStr.replace(/[^0-9.]/g, '')) || 146.00;
    const feePrice = parseFloat(feeStr.replace(/[^0-9.]/g, '')) || 22.00;
    return ticketPrice + feePrice;
  }

  function updateExtrasSummary() {
    if (!extrasList || !extrasTotal) return;
    extrasList.innerHTML = '';
    let total = 0;

    activeExtras.forEach((extraId) => {
      const extra = extrasCatalog[extraId];
      if (!extra) return;
      total += extra.price;

      const row = document.createElement('div');
      row.className = 'price-row';
      row.innerHTML = 
      `<span>${extra.name}</span>
      <span>$${extra.price.toFixed(2)}</span>`;
      extrasList.appendChild(row);
    });

    const grandTotal = getBaseTicketPrice() + total;
    extrasTotal.textContent = `$${grandTotal.toFixed(2)}`;
  }

  document.querySelectorAll('.experience-panel button').forEach((btn) => {
    let extraKey = null;
    if (btn.classList.contains('add-parking')) extraKey = 'parking';
    else if (btn.classList.contains('add-vip')) extraKey = 'vip';
    else if (btn.classList.contains('add-backstage')) extraKey = 'backstage';
    
    if (!extraKey) return;

    btn.addEventListener('click', () => {
      const isAdded = activeExtras.has(extraKey);
      if (isAdded) {
        activeExtras.delete(extraKey);
        btn.textContent = 'Add to Order';
        btn.classList.remove('added');
      } else {
        activeExtras.add(extraKey);
        btn.textContent = 'Remove';
        btn.classList.add('added');
      }
      updateExtrasSummary();
    });
  });
}

if (page === 'ticket' && currentEvent) {
  let ownedTicket = ensureLegacyOwnedTicket(currentEventId, currentEvent);
  const management = document.querySelector('#ticket-management');
  const actions = document.querySelector('#ticket-management-actions');
  const openResell = document.querySelector('#open-resell');
  const openRefund = document.querySelector('#open-refund');
  const resellForm = document.querySelector('#resell-form');
  const refundPanel = document.querySelector('#refund-panel');
  const closeResell = document.querySelector('#close-resell');
  const closeRefund = document.querySelector('#close-refund');
  const cancelResale = document.querySelector('#cancel-resale');
  const confirmRefund = document.querySelector('#confirm-refund');
  const managementState = document.querySelector('#management-state');
  const result = document.querySelector('#ticket-management-result');
  const ownershipBadge = document.querySelector('#ticket-ownership-badge');
  const ticketStatus = document.querySelector('#ticket-status');
  const barcodeArea = document.querySelector('#ticket-barcode-area');
  const barcodeDisabledMessage = document.querySelector('#barcode-disabled-message');
  const ticketCard = document.querySelector('.mobile-ticket-card');

  const priceInput = document.querySelector('#resell-price');
  const emailInput = document.querySelector('#resell-email');
  const codeInput = document.querySelector('#resell-code');
  const priceFeedback = document.querySelector('#resell-price-feedback');
  const emailFeedback = document.querySelector('#resell-email-feedback');
  const codeFeedback = document.querySelector('#resell-code-feedback');
  const sendCode = document.querySelector('#send-resell-code');
  const demoCodeMessage = document.querySelector('#verification-demo-code');
  const listTicketButton = document.querySelector('#list-ticket');
  let verificationCode = null;

  function showManagementResult(message, tone = 'info') {
    if (!result) return;
    result.hidden = false;
    result.dataset.tone = tone;
    result.textContent = message;
  }

  function setValidationState(input, feedback, state, message) {
    if (!input || !feedback) return;
    input.classList.toggle('is-valid', state === 'valid');
    input.classList.toggle('is-invalid', state === 'invalid');
    input.setAttribute('aria-invalid', state === 'invalid' ? 'true' : 'false');
    feedback.classList.toggle('success', state === 'valid');
    feedback.classList.toggle('error', state === 'invalid');
    feedback.textContent = message;
  }

  function validateResalePrice(showNeutral = false) {
    const raw = priceInput?.value.trim() || '';
    if (!raw && showNeutral) {
      setValidationState(priceInput, priceFeedback, 'neutral', 'Enter a price between $1 and $1,000.');
      return false;
    }
    const value = Number(raw);
    if (!raw || !Number.isFinite(value)) {
      setValidationState(priceInput, priceFeedback, 'invalid', 'Enter the price you want another fan to pay.');
      return false;
    }
    if (value < 1 || value > 1000) {
      setValidationState(priceInput, priceFeedback, 'invalid', 'Price must be between $1 and $1,000.');
      return false;
    }
    setValidationState(priceInput, priceFeedback, 'valid', '✓ Asking price looks good.');
    return true;
  }

  function validateResaleEmail(showNeutral = false) {
    const value = emailInput?.value.trim() || '';
    if (!value && showNeutral) {
      setValidationState(emailInput, emailFeedback, 'neutral', 'Use the email connected to your StagePass account.');
      return false;
    }
    if (!value) {
      setValidationState(emailInput, emailFeedback, 'invalid', 'Enter your email so we can verify the resale request.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      setValidationState(emailInput, emailFeedback, 'invalid', 'Enter a complete email address, like name@example.com.');
      return false;
    }
    setValidationState(emailInput, emailFeedback, 'valid', '✓ Email looks good.');
    return true;
  }

  function validateResaleCode(showNeutral = false) {
    const value = codeInput?.value.trim() || '';
    if (!verificationCode) {
      setValidationState(codeInput, codeFeedback, showNeutral ? 'neutral' : 'invalid', 'Send a verification code to your email first.');
      return false;
    }
    if (!value && showNeutral) {
      setValidationState(codeInput, codeFeedback, 'neutral', 'Enter the 6-digit code shown above for this prototype.');
      return false;
    }
    if (!/^\d{6}$/.test(value)) {
      setValidationState(codeInput, codeFeedback, 'invalid', 'Verification code must contain exactly 6 digits.');
      return false;
    }
    if (value !== verificationCode) {
      setValidationState(codeInput, codeFeedback, 'invalid', 'That code does not match. Check the 6 digits and try again.');
      return false;
    }
    setValidationState(codeInput, codeFeedback, 'valid', '✓ Email verified.');
    return true;
  }

  function updateListButton() {
    if (!listTicketButton) return;
    const priceValid = Number(priceInput?.value) >= 1 && Number(priceInput?.value) <= 1000;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailInput?.value.trim() || '');
    const codeValid = Boolean(verificationCode && codeInput?.value === verificationCode);
    listTicketButton.disabled = !(priceValid && emailValid && codeValid);
  }

  function renderTicketManagement() {
    ownedTicket = getOwnedTicketForEvent(currentEventId);
    if (!management || !ownedTicket) {
      if (management) management.hidden = true;
      return;
    }

    const status = ownedTicket.status || 'active';
    management.hidden = false;
    resellForm.hidden = true;
    refundPanel.hidden = true;
    cancelResale.hidden = true;
    actions.hidden = status !== 'active';
    if (result) result.hidden = true;
    ticketCard?.classList.remove('ticket-listed', 'ticket-refunded', 'ticket-transferred');

    let badge = 'Purchased';
    let statusLabel = 'Ready to scan';
    let stateLabel = 'Active';
    let barcodeMessage = '';

    if (status === 'listed_for_resale') {
      badge = 'Resale Listed';
      statusLabel = 'Listed for resale';
      stateLabel = 'For sale';
      barcodeMessage = 'Barcode temporarily disabled while this ticket is listed for resale.';
      cancelResale.hidden = false;
      ticketCard?.classList.add('ticket-listed');
    } else if (status === 'refunded') {
      badge = 'Refunded';
      statusLabel = 'Refunded';
      stateLabel = 'Refund complete';
      barcodeMessage = 'Barcode disabled — this ticket was refunded and is no longer valid.';
      ticketCard?.classList.add('ticket-refunded');
    } else if (status === 'resale_sold') {
      badge = 'Transferred';
      statusLabel = 'Resale sold';
      stateLabel = 'Transferred';
      barcodeMessage = 'Barcode disabled — this ticket was transferred to another fan.';
      ticketCard?.classList.add('ticket-transferred');
    }

    if (ownershipBadge) ownershipBadge.textContent = badge;
    if (ticketStatus) ticketStatus.textContent = statusLabel;
    if (managementState) managementState.textContent = stateLabel;
    if (barcodeArea) barcodeArea.classList.toggle('is-disabled', status !== 'active');
    if (barcodeDisabledMessage) {
      barcodeDisabledMessage.hidden = !barcodeMessage;
      barcodeDisabledMessage.textContent = barcodeMessage;
    }
  }

  openResell?.addEventListener('click', () => {
    if (!ownedTicket || ownedTicket.status !== 'active') return;
    refundPanel.hidden = true;
    resellForm.hidden = false;
    result.hidden = true;
    validateResalePrice(true);
    validateResaleEmail(true);
    validateResaleCode(true);
    priceInput?.focus();
  });

  closeResell?.addEventListener('click', () => { resellForm.hidden = true; });

  openRefund?.addEventListener('click', () => {
    if (!ownedTicket || ownedTicket.status !== 'active') {
      showManagementResult('Cancel the resale listing before requesting a refund.', 'error');
      return;
    }
    resellForm.hidden = true;
    refundPanel.hidden = false;
    result.hidden = true;
  });

  closeRefund?.addEventListener('click', () => { refundPanel.hidden = true; });

  priceInput?.addEventListener('input', () => { validateResalePrice(); updateListButton(); });
  priceInput?.addEventListener('blur', () => validateResalePrice());
  emailInput?.addEventListener('input', () => {
    validateResaleEmail();
    if (verificationCode) {
      verificationCode = null;
      codeInput.value = '';
      codeInput.disabled = true;
      demoCodeMessage.hidden = true;
      validateResaleCode(true);
    }
    updateListButton();
  });
  emailInput?.addEventListener('blur', () => validateResaleEmail());
  codeInput?.addEventListener('input', () => {
    codeInput.value = codeInput.value.replace(/\D/g, '').slice(0, 6);
    validateResaleCode();
    updateListButton();
  });
  codeInput?.addEventListener('blur', () => validateResaleCode());

  sendCode?.addEventListener('click', () => {
    if (!validateResaleEmail()) {
      emailInput?.focus();
      return;
    }
    verificationCode = String(Math.floor(100000 + Math.random() * 900000));
    codeInput.disabled = false;
    codeInput.value = '';
    demoCodeMessage.hidden = false;
    demoCodeMessage.textContent = `Prototype verification code: ${verificationCode}`;
    setValidationState(codeInput, codeFeedback, 'neutral', 'Enter the 6-digit code shown above for this prototype.');
    updateListButton();
    codeInput.focus();
  });

  resellForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    const valid = validateResalePrice() && validateResaleEmail() && validateResaleCode();
    updateListButton();
    if (!valid || !ownedTicket || ownedTicket.status !== 'active') return;

    const listings = readStoredArray(RESALE_LISTINGS_KEY);
    const listingId = `resale-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    listings.push({
      id: listingId,
      ticketId: ownedTicket.id,
      eventId: ownedTicket.eventId,
      venueIndex: ownedTicket.venueIndex,
      section: ownedTicket.section,
      row: ownedTicket.row,
      seat: ownedTicket.seat,
      count: ownedTicket.count,
      askingPrice: Number(priceInput.value),
      sellerEmail: emailInput.value.trim(),
      status: 'active',
      createdAt: new Date().toISOString()
    });
    writeStoredArray(RESALE_LISTINGS_KEY, listings);
    ownedTicket = updateOwnedTicket(ownedTicket.id, { status: 'listed_for_resale', resaleListingId: listingId });
    renderTicketManagement();
    showManagementResult('Ticket listed for Fan-to-Fan Resale. Your barcode is locked until the listing is canceled or sold.', 'success');
  });

  cancelResale?.addEventListener('click', () => {
    if (!ownedTicket || ownedTicket.status !== 'listed_for_resale') return;
    const listings = readStoredArray(RESALE_LISTINGS_KEY).map((listing) =>
      listing.id === ownedTicket.resaleListingId && listing.status === 'active'
        ? { ...listing, status: 'cancelled', cancelledAt: new Date().toISOString() }
        : listing
    );
    writeStoredArray(RESALE_LISTINGS_KEY, listings);
    ownedTicket = updateOwnedTicket(ownedTicket.id, { status: 'active', resaleListingId: null });
    renderTicketManagement();
    showManagementResult('Resale listing canceled. Your ticket is active and ready to scan again.', 'success');
  });

  confirmRefund?.addEventListener('click', () => {
    if (!ownedTicket || ownedTicket.status !== 'active') return;
    ownedTicket = updateOwnedTicket(ownedTicket.id, { status: 'refunded', refundedAt: new Date().toISOString(), resaleListingId: null });
    refundPanel.hidden = true;
    renderTicketManagement();
    showManagementResult('Refund confirmed. This ticket is no longer valid and has been returned to event inventory.', 'success');
  });

  renderTicketManagement();
}

if (body.dataset.page === 'concert-info') {
  localStorage.setItem('stagepass-selected-event', currentEventId);

    const artistNameEl = document.querySelector('.artist-name');
    const bioTitleEl = document.querySelector('.bio-left .title');
    const artistGenreEl = document.querySelector('.artist-genre');
    const artistBioEl = document.querySelector('.bio-left p');
    const artistImageEl = document.querySelector('.bio-right img');
    const bannerImageEl = document.querySelector('.artist-image');

    if (artistNameEl && currentEvent) artistNameEl.textContent = currentEvent.name;
    if (bioTitleEl && currentEvent) bioTitleEl.textContent = currentEvent.name;
    if (artistGenreEl && currentEvent) artistGenreEl.textContent = `Genre: ${currentEvent.genre || 'Alternative/Pop'}`;

    if(artistImageEl && currentEvent) {
        artistImageEl.src = currentEvent.image || 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Tame_Impala_2019.jpg/800px-Tame_Impala_2019.jpg';
        artistImageEl.alt = `${currentEvent.name} Image`;
    }

    if(bannerImageEl && currentEvent) {
        const selectedBanner = currentEvent.image || 'assets/tame-impala.svg';
        const optimizedBanner = selectedBanner.includes('republicrecords.com/cdn/shop/')
          ? selectedBanner.replace(/([?&])width=\d+/, '$1width=1200')
          : selectedBanner;
        bannerImageEl.src = optimizedBanner;
        bannerImageEl.alt = `${currentEvent.name} Banner Image`;
    }

    if(artistBioEl && currentEvent &&currentEvent.bio) {
    artistBioEl.textContent = currentEvent.bio;
  }

  const concertCardsContainer = document.querySelector('.concert-cards');
  if (concertCardsContainer && currentEvent.concerts) {
    concertCardsContainer.innerHTML = '';

    currentEvent.concerts.forEach((show, index) => {
      const concertItem = document.createElement('div');
      concertItem.className = 'concert-item';
      concertItem.innerHTML = `
        <div class="date-box" style="background: var(--badge-date-bg)">
            <span class="date">${show.date}</span>
        </div>
        <span class="day-time">
            <span class="day">${show.day}</span>
            <span class="time">${show.time}</span>
        </span>
        <h3 class="location-venue">${show.venue}</h3>
        <p class="concert-name">${show.name}</p> 
        <div class="action-button">
            <a href="selection.html?event=${currentEventId}&venueIndex=${index}" class="btn btn-primary" style="display:inline-block; text-align:center; text-decoration:none;">Get Tickets</a>
        </div>
      `;
      const searchParams = new URLSearchParams(window.location.search);
      const targetVenueIndex = Number(searchParams.get('venueIndex'));
      const cameFromVenueSearch = searchParams.get('searchType') === 'venue';
      if (cameFromVenueSearch && Number.isInteger(targetVenueIndex) && targetVenueIndex === index) {
        concertItem.classList.add('search-target');
        concertItem.setAttribute('aria-label', `Matching venue result: ${show.venue}`);
      }

      concertCardsContainer.appendChild(concertItem);
    });

    const searchParams = new URLSearchParams(window.location.search);
    if (searchParams.get('searchType') === 'venue') {
      window.requestAnimationFrame(() => {
        document.querySelector('.concert-item.search-target')?.scrollIntoView({
          behavior: 'smooth',
          block: 'center'
        });
      });
    }
  }
}

  if (body.dataset.page === 'selection') {
    localStorage.setItem('stagepass-selected-event', currentEventId);

    const selectionTitleEl = document.querySelector('.event-title');
    const venueEl = document.querySelector('.location-venue');
    const eventImageEL = document.querySelector('.event-image');
    const dayEl = document.querySelector('.day');
    const timeEl = document.querySelector('.time');
  
    const urlParams = new URLSearchParams(window.location.search);
    const venueIndexParam = urlParams.get('venueIndex');
    const venueIndex =  venueIndexParam !== null ? parseInt(venueIndexParam, 10) : 0; 

    const selectedConcert = (currentEvent.concerts && currentEvent.concerts[venueIndex])
      ? currentEvent.concerts[venueIndex]
      : {
        date: currentEvent.dateFull,
        day: 'Saturday',
        time: currentEvent.time,
        venue: currentEvent.venue,
        name: currentEvent.tour
      }; 

    if (selectionTitleEl && currentEvent) {
      selectionTitleEl.textContent = `${currentEvent.name}: ${currentEvent.tour}`;
    }

    if (venueEl) venueEl.textContent = selectedConcert.venue;
    if (dayEl) dayEl.textContent = selectedConcert.day;
    if (timeEl) timeEl.textContent = selectedConcert.time;

    document.querySelectorAll('[data-event-field="venue"]').forEach((element) => {
      element.textContent = selectedConcert.venue;
    });
    document.querySelectorAll('[data-event-field="dateFull"]').forEach((element) => {
      element.textContent = selectedConcert.date;
    });

    if (eventImageEL && currentEvent) {
      eventImageEL.src = currentEvent.image || 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3e/Tame_Impala_2019.jpg/800px-Tame_Impala_2019.jpg';
      eventImageEL.alt = `${currentEvent.name} concert artwork`;
    }

    document.title = `stagepass | Ticket Selection - ${currentEvent.name}`;

  };

