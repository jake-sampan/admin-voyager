/* The records and the rules that work on them. Yachts, services, destinations and events are the public site's own content;
   guests, bookings, inquiries and their figures are fictional. A WordPress API would replace them all. */
const TODAY = '2026-12-18'; // the demo's fixed "today", so the sample records always make sense together

const INQUIRY_STATUSES = ['New', 'Contacted', 'Qualified', 'Quote Sent', 'Closed']; // Converted is set by converting
const STATUSES = ['New Inquiry', 'Under Review', 'Quote Sent', 'Awaiting Deposit', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'];
const PAYMENTS = { 'Unpaid': 0, 'Deposit Pending': 0, 'Partially Paid': .3, 'Paid': 1, 'Refunded': 0 }; // share of the total received

const VOYAGER = 'Voyager';
const [SUNSET, BRUNCH, PARTY, LAKE, WEDDING, SOUND, NORTH] = ['Sunset cruise', 'Champagne brunch', 'Party at the dock', 'Lake Washington tour', 'Weddings and engagements', 'Seattle and Puget Sound', 'The San Juans to Alaska'];
const [SEA, SJI, VIC, DES, AK] = ['Seattle and Puget Sound', 'San Juan Islands', 'Victoria, Vancouver and the Gulf Islands', 'Desolation Sound', 'Southeast Alaska'];

const MEDIA = Object.entries({
  'Yacht': 'sunset-yacht.webp pilothouse.jpg wedding-aerial.webp foredeck.jpg upper-deck.jpg deck-bar.jpg sunpad.jpg salon.jpg stateroom.jpg bow-morning.webp hero-poster.jpg guests-on-deck.jpg',
  'Destinations': 'skyline-night.webp bell-harbor.jpg bridge-sunset.webp roche-harbor-dusk.webp orcas.webp victoria.webp butchart-gardens.webp toba-inlet.webp chatterbox-falls.webp dawes-glacier.webp wake.jpg west-vancouver-island.jpg bc-sunrise.jpg misty-fjord-ak.jpg lake-washington.webp',
  'Events': 'parade-lights.webp independence-day.jpg couple-sunset.webp seafair.jpg husky-stadium.webp marina-aerial.webp',
  'On board': 'dinner-plate.webp water-toys.webp',
}).flatMap(([category, files]) => files.split(' ').map(file => ({ file, category })));

/* What the public site already says, word for word. An id matches the place on the public page that shows the record,
   and page is its own page there. A highlight is "Place: what to do there". Edits are saved by collections.js. */
const YACHTS = [
  { id: 'voyager', name: VOYAGER, headline: 'Ninety feet, all yours', type: 'Motor yacht', capacity: 12, sleeps: 6, feet: 90, cabins: 3, price: 9000, status: 'Published', image: 'sunset-yacht.webp', gallery: ['foredeck.jpg', 'salon.jpg', 'stateroom.jpg'], description: 'Voyager was the first of Ocean Alexander’s 90R Revolution series. You charter the whole yacht, with her captain and crew.', amenities: ['Wi-Fi', 'Sonos throughout', 'streaming TV', 'water toys'], availability: '' },
];
const SERVICES = [
  { id: 'sunset-cruise', page: 'sunset-cruise', name: SUNSET, duration: 'Half day', capacity: 12, price: 9000, status: 'Published', image: 'hero-poster.jpg', description: 'Through the Montlake Cut and along Lake Washington, back on Lake Union as the skyline turns gold.', features: ['Montlake Cut', 'Lake Washington', 'Lake Union at sunset'] },
  { id: 'champagne-brunch', page: 'champagne-brunch', name: BRUNCH, duration: 'Half day', capacity: 12, price: 9000, status: 'Published', image: 'salon.jpg', description: 'Pastries, omelets made to order and a spritz in hand while Seattle’s waterfront homes go by.', features: ['Pastries', 'Omelets made to order', 'Spritz'] },
  { id: 'dinner-extravaganza', page: 'dinner-extravaganza', name: 'Dinner extravaganza', duration: 'Half day', capacity: 6, price: 9000, status: 'Published', image: 'deck-bar.jpg', description: 'A menu of several courses from an award-winning chef, with wines to match and the city lit up outside.', features: ['Several courses', 'Matched wines'] },
  { id: 'spa-on-the-seas', page: 'spa-on-the-seas', name: 'Spa on the seas', duration: 'Half day or full day', capacity: 12, price: 9000, status: 'Published', image: 'sunpad.jpg', description: 'Couples massages, facials and body treatments, with therapists on board and nowhere to be.', features: ['Couples massages', 'Facials', 'Body treatments'] },
  { id: 'party-at-the-dock', page: 'party-at-the-dock', name: PARTY, duration: 'Half day or full day', capacity: 12, price: 9000, status: 'Published', image: 'guests-on-deck.jpg', description: 'Lake Union as your venue, with seaplanes landing behind you. Guests come and go as they like.', features: ['Lake Union dock', 'Guests come and go'] },
  { id: 'lake-washington-tour', page: 'lake-washington-tour', name: LAKE, duration: 'Half day or full day', capacity: 12, price: 9000, status: 'Published', image: 'lake-washington.webp', description: 'Landmark homes, floating bridges and a swim at Andrews Bay, with the crew telling the stories.', features: ['Landmark homes', 'Floating bridges', 'Swim at Andrews Bay'] },
  { id: 'weddings-engagements', page: 'weddings-engagements', name: WEDDING, duration: 'Full day', capacity: 6, price: 14000, status: 'Published', image: 'bc-sunrise.jpg', description: 'A proposal in a quiet cove, vows on the bow, or a honeymoon that simply keeps going.', features: ['Proposals', 'Vows on the bow', 'Honeymoons'] },
  { id: 'seattle-puget-sound', page: 'seattle-puget-sound', name: SOUND, duration: 'Several days or weeks', capacity: 6, price: 17000, status: 'Published', image: 'bell-harbor.jpg', description: 'Out through the Ballard Locks to harbor towns, orcas and views of the Olympic Mountains.', features: ['Ballard Locks', 'Harbor towns', 'Orcas'] },
  { id: 'san-juans-to-alaska', page: 'san-juans-to-alaska', name: NORTH, duration: 'Several days or weeks', capacity: 6, price: 17000, status: 'Published', image: 'misty-fjord-ak.jpg', description: 'Kayaks, glaciers, seaplane tours and wine tastings, on a route drawn up around you.', features: ['Kayaks', 'Glaciers', 'Seaplane tours', 'Wine tastings'] },
];
const DESTINATIONS = [
  { id: 'seattle', page: 'seattle-puget-sound', name: SEA, short: 'Seattle', region: 'Washington', lat: 47.6, lon: -122.35, status: 'Published', time: 'Half a day to two weeks', image: 'bell-harbor.jpg', gallery: [], description: 'Cast off from Lake Union, drop twenty feet through the Ballard Locks, and the Sound opens in front of you. The skyline stays in view for an evening, or falls away behind you for a week of small harbors.', highlights: ['Ballard Locks: Ride a working landmark from fresh water to salt, beside the salmon ladder.', 'Lake Washington: Waterfront estates, the long floating bridge and Husky Stadium, then Lake Union at sunset.', 'Bainbridge Island: Forest walks at the Bloedel Reserve and the shops and cafes of Winslow.', 'Port Townsend: Victorian streets, galleries and the trails of Fort Worden.', 'Gig Harbor and Poulsbo: Two small harbor towns, one maritime and one proudly Norwegian.'], itinerary: 'Works as a half day, a full day or a first night.' },
  { id: 'sanjuan', page: 'san-juan-islands', name: SJI, short: 'San Juans', region: 'Washington', lat: 48.5, lon: -122.95, status: 'Published', time: 'A long weekend or more', image: 'wake.jpg', gallery: [], description: 'Green islands, quiet coves and orcas in the channels between them. Days here are for kayaks and trails, and evenings for a marina dinner or the chef’s table on board.', highlights: ['Roche Harbor: A historic resort with restaurants, a spa, kayaking and nature trails.', 'Friday Harbor: Boutiques, waterfront dining and the San Juan Islands Museum of Art.', 'Orcas Island: The village of Eastsound, and the view from the top of Mount Constitution.', 'Sucia Island: A marine park reached only by water.'], itinerary: 'Three nights lets guests see two islands without rushing.' },
  { id: 'victoria', page: 'british-columbia', name: VIC, short: 'Victoria', region: 'British Columbia', lat: 48.85, lon: -123.5, status: 'Published', time: 'Several days', image: 'west-vancouver-island.jpg', gallery: [], description: 'Cross into British Columbia for two harbor cities with a chain of unhurried islands between them. Beyond, the west coast of Vancouver Island faces the open Pacific.', highlights: ['Victoria: The Inner Harbour, the Empress and the Royal BC Museum, all a short walk from the dock.', 'The Butchart Gardens: Fifty-five acres of gardens on Brentwood Bay.', 'Salt Spring Island: Artisans and the farmers’ market at Ganges.', 'Vancouver: Stanley Park, Granville Island Market and the lights of Gastown.', 'Tofino: Rainforest, surf and Pacific Rim National Park Reserve.'], itinerary: 'Clear customs on the first afternoon, then head for the islands.' },
  { id: 'desolation', page: 'desolation-sound', name: DES, short: 'Desolation Sound', region: 'British Columbia', lat: 50.15, lon: -124.7, status: 'Published', time: 'A week or more', image: 'bc-sunrise.jpg', gallery: [], description: 'Fjords cut by glaciers, with water warm enough for a swim in summer. Few roads reach this far, so most of what you see here is seen only from a boat.', highlights: ['Princess Louisa Inlet: Chatterbox Falls drops 120 feet at the head of a granite fjord.', 'Toba Inlet: Waterfalls, pale glacier-fed water and grizzly bears fishing for salmon.', 'Bute Inlet: Granite walls, old-growth forest and icefields above.', 'Dent Island Lodge: Dinner, a hot tub and jet boats through the tidal rapids.'], itinerary: 'Best from July to September.' },
  { id: 'alaska', page: 'southeast-alaska', name: AK, short: 'Alaska', region: 'Alaska', lat: 55.6, lon: -131.6, status: 'Published', time: 'Two weeks or more', image: 'misty-fjord-ak.jpg', gallery: [], description: 'The far end of the Inside Passage. Glaciers meet the sea, humpbacks feed in the channels, and the crew knows where to anchor when the light is still up at ten.', highlights: ['Misty Fjords: Sheer walls rising out of still water.', 'Glacier Bay: Watch the ice from the bow, at a safe distance.', 'Pack Creek: Brown bears in the wild on Admiralty Island.'], itinerary: 'Guests can join part way, in Ketchikan.' },
];
const EVENTS = [
  { id: 'opening', name: 'Opening Day', when: 'May', status: 'Published', spaces: 'Open', type: 'Seasonal', date: '2027-05-01', time: '10:00', location: 'Montlake Cut', capacity: 12, related: LAKE, image: 'marina-aerial.webp', description: 'Boating season begins with a parade of decorated boats and the Windermere Cup rowing races.' },
  { id: 'july4', name: 'Independence Day', when: 'July 4', status: 'Published', spaces: 'Open', type: 'Seasonal', date: '2027-07-04', time: '19:00', location: 'Lake Union', capacity: 12, related: PARTY, image: 'independence-day.jpg', description: 'Fireworks over Lake Union, with dinner and drinks on deck.' },
  { id: 'seafair', page: 'seafair', name: 'Seafair', when: 'August', status: 'Published', spaces: 'Open', type: 'Seasonal', date: '2027-08-01', time: '10:00', location: 'Lake Washington', capacity: 12, related: LAKE, image: 'seafair.jpg', description: 'Jets overhead and hydroplanes on Lake Washington, seen from the Seafair log boom.' },
  { id: 'game', name: 'Game days', when: 'Autumn', status: 'Published', spaces: 'Open', type: 'Seasonal', date: '2027-09-11', time: '12:00', location: 'Husky Stadium', capacity: 12, related: LAKE, image: 'husky-stadium.webp', description: 'Cruise to Husky Stadium, or start a Seahawks game on the water near Lumen Field.' },
  { id: 'holiday', page: 'holiday-cruises', name: 'Holiday boat parades', when: 'December', status: 'Published', spaces: 'Open', type: 'Seasonal', date: '2026-12-19', time: '17:30', location: 'Lake Union', capacity: 12, related: SUNSET, image: 'parade-lights.webp', description: 'Boats strung with lights, carols across the water and something warm to drink.' },
  { id: 'newyear', page: 'holiday-cruises', name: 'New Year’s Eve', when: 'December 31', status: 'Published', spaces: 'Open', type: 'Seasonal', date: '2026-12-31', time: '20:00', location: 'Elliott Bay', capacity: 12, related: SUNSET, image: 'skyline-night.webp', description: 'Dinner, music and the midnight fireworks from the best seat in the city.' },
];

/* guest, yacht, service, destination, departure, return, guests, status, payment, total, booked on, requests */
const BOOKINGS = [
  ['Alex Morgan', VOYAGER, NORTH, SJI, '2026-05-22', '2026-05-26', 6, 'Completed', 'Paid', 48000, '2026-01-14', 'Two kayaks on board, please.'],
  ['Priya Nair', VOYAGER, LAKE, SEA, '2026-04-18', '2026-04-18', 10, 'Completed', 'Paid', 14500, '2026-01-27', 'Vegetarian lunch for the whole party.'],
  ['Daniel Carter', VOYAGER, SUNSET, SEA, '2026-06-06', '2026-06-06', 8, 'Completed', 'Paid', 9800, '2026-02-09', ''],
  ['Hannah Lindqvist', VOYAGER, PARTY, SEA, '2026-07-04', '2026-07-04', 12, 'Completed', 'Paid', 21000, '2026-02-20', 'A good spot for the Lake Union fireworks.'],
  ['Sophia Bennett', VOYAGER, NORTH, DES, '2026-07-18', '2026-07-25', 6, 'Completed', 'Paid', 92000, '2026-03-03', 'Time for a swim every afternoon.'],
  ['Marcus Oyelaran', VOYAGER, NORTH, AK, '2026-08-08', '2026-08-18', 6, 'Completed', 'Paid', 138000, '2026-03-17', 'Glacier helicopter trip for four.'],
  ['Elena Ruiz', VOYAGER, LAKE, SEA, '2026-07-11', '2026-07-11', 8, 'Cancelled', 'Refunded', 12500, '2026-04-02', ''],
  ['Alex Morgan', VOYAGER, SUNSET, SEA, '2026-08-21', '2026-08-21', 10, 'Completed', 'Paid', 10400, '2026-05-12', ''],
  ['Tom Whitaker', VOYAGER, NORTH, VIC, '2026-09-10', '2026-09-14', 6, 'Completed', 'Paid', 51000, '2026-05-29', 'Afternoon at Butchart Gardens.'],
  ['Grace Kim', VOYAGER, PARTY, SEA, '2026-09-26', '2026-09-26', 12, 'Completed', 'Paid', 23500, '2026-06-16', 'Anniversary dinner. The guest is bringing the cake.'],
  ['Daniel Carter', VOYAGER, NORTH, SJI, '2026-10-09', '2026-10-12', 4, 'Completed', 'Paid', 39000, '2026-07-22', ''],
  ['Olivia Grant', VOYAGER, LAKE, SEA, '2026-10-17', '2026-10-17', 6, 'Cancelled', 'Unpaid', 12500, '2026-08-19', ''],
  ['Sophia Bennett', VOYAGER, SOUND, SEA, '2026-12-17', '2026-12-20', 6, 'In Progress', 'Paid', 46000, '2026-09-08', 'Follow the holiday boat parade on Saturday.'],
  ['James Thornton', VOYAGER, NORTH, SJI, '2026-12-30', '2027-01-02', 6, 'Confirmed', 'Partially Paid', 44000, '2026-10-05', 'New Year’s Eve dinner at anchor. One guest has a shellfish allergy.'],
  ['Nadia Haddad', VOYAGER, SUNSET, SEA, '2026-12-27', '2026-12-27', 8, 'Confirmed', 'Paid', 11200, '2026-10-27', 'A proposal is planned, so please keep it quiet.'],
  ['Ben Castellano', VOYAGER, LAKE, SEA, '2027-02-13', '2027-02-13', 10, 'Confirmed', 'Partially Paid', 15800, '2026-11-10', 'Company outing. Needs an invoice.'],
  ['Alex Morgan', VOYAGER, NORTH, VIC, '2027-05-14', '2027-05-18', 6, 'Awaiting Deposit', 'Deposit Pending', 52000, '2026-11-24', 'Same cabin layout as last May.'],
  ['Mei Tanaka', VOYAGER, NORTH, SJI, '2027-06-03', '2027-06-07', 5, 'Quote Sent', 'Unpaid', 47000, '2026-12-04', 'Whale watching is the priority.'],
  ['Lucas Ferreira', VOYAGER, NORTH, AK, '2027-07-10', '2027-07-20', 6, 'Under Review', 'Unpaid', 142000, '2026-12-11', 'Flexible by a week either way.'],
  ['Isabel Moore', VOYAGER, BRUNCH, SEA, '2027-04-24', '2027-04-24', 8, 'New Inquiry', 'Unpaid', 13900, '2026-12-16', 'Birthday lunch, two children on board.'],
].map(([guest, yacht, service, destination, depart, ret, guests, status, payment, total, booked, requests], i) => ({
  id: refFor(i + 1), guest, yacht, service, destination, depart, ret, guests, status, payment, total, booked, requests,
  ...contact(guest),
  notes: i === 13 ? [{ at: '2026-12-14', text: 'The galley has the allergy list. Confirm the anchorage with the captain.' }] : [],
  activity: [{ at: booked, text: 'Booking created' }],
}));

/* guest, yacht, service, preferred date, guests, received, status, message */
const INQUIRIES = [
  ['Rosa Delgado', VOYAGER, SUNSET, '2027-01-09', 6, '2026-12-18', 'New', 'We would love an evening on the water for my mother’s 70th birthday. Is January too cold to sit outside?'],
  ['Peter Vance', VOYAGER, NORTH, '2027-06-18', 6, '2026-12-17', 'New', 'Looking at three or four nights in the San Juans with another family. Two of the children are under ten.'],
  ['Amara Osei', VOYAGER, WEDDING, '2027-05-29', 6, '2026-12-15', 'Contacted', 'Small wedding reception after a ceremony in Seattle. We would need space for a musician.'],
  ['Henrik Solberg', VOYAGER, NORTH, '2027-07-24', 6, '2026-12-14', 'Qualified', 'Interested in Desolation Sound for about a week. We are experienced sailors and would like to kayak most days.'],
  ['Isabel Moore', VOYAGER, BRUNCH, '2027-04-24', 8, '2026-12-11', 'Converted', 'A birthday lunch for eight, two of them children.'],
  ['Chloe Martin', VOYAGER, NORTH, '2027-08-07', 6, '2026-12-03', 'Quote Sent', 'Victoria and the Gulf Islands, five nights, flexible on dates in August.'],
  ['Robert Hale', VOYAGER, LAKE, '2026-12-05', 14, '2026-11-20', 'Closed', 'Team day for fourteen people in early December.'],
].map(([guest, yacht, service, date, guests, received, status, message], i) => ({
  id: 'INQ-2026-0' + (46 - i), guest, yacht, service, date, guests, received, status, message, ...contact(guest),
  booking: status === 'Converted' ? 'VYG-2026-020' : '', notes: [],
}));

/* what staff add about a guest, by email; the rest of the directory comes from the bookings */
const GUEST_INFO = {
  'alex.morgan@example.com': { portal: 'Active', vip: true, notes: [{ at: '2026-05-27', text: 'Prefers the forward cabin. Early riser, coffee at 6.' }] },
  'sophia.bennett@example.com': { portal: 'Active', vip: true, notes: [{ at: '2026-07-26', text: 'Swims every day. No pork.' }] },
  'daniel.carter@example.com': { portal: 'Invited', notes: [] },
  'james.thornton@example.com': { portal: 'Invited', notes: [{ at: '2026-10-06', text: 'One guest in the party has a shellfish allergy.' }] },
};
const PORTAL = ['Not Invited', 'Invited', 'Active'];

function contact(guest) {
  return {
    email: guest.toLowerCase().replace(' ', '.') + '@example.com',
    phone: '(206) 555-01' + String([...guest].reduce((n, c) => n + c.charCodeAt(0), 0) % 100).padStart(2, '0'),
  };
}
function refFor(n) { return `VYG-${TODAY.slice(0, 4)}-${String(n).padStart(3, '0')}`; }
function nextRef(list) { return refFor(Math.max(0, ...list.map(b => +b.id.split('-')[2])) + 1); }
const names = list => list.map(r => r.name);
function addDays(iso, n) { return new Date(Date.parse(iso) + n * 864e5).toISOString().slice(0, 10); }
function daysBetween(a, b) { return Math.round((Date.parse(b) - Date.parse(a)) / 864e5); }
function received(b) { return Math.round(b.total * PAYMENTS[b.payment]); }
function balance(b) { return b.status === 'Cancelled' || b.payment === 'Refunded' ? 0 : b.total - received(b); }
function upcoming(list) { return list.filter(b => b.status === 'Confirmed' && b.depart >= TODAY).sort((a, b) => a.depart.localeCompare(b.depart)); }
/* twelve totals, January to December of the demo year, by the month each charter was booked */
function byMonth(list, value) {
  const out = Array(12).fill(0);
  for (const b of list) if (b.booked.slice(0, 4) === TODAY.slice(0, 4)) out[+b.booked.slice(5, 7) - 1] += value(b);
  return out;
}
function filterBookings(list, f) {
  const q = (f.q || '').trim().toLowerCase();
  return list.filter(b =>
    (!q || b.guest.toLowerCase().includes(q) || b.id.toLowerCase().includes(q)) &&
    (!f.status || b.status === f.status) && (!f.payment || b.payment === f.payment) && (!f.yacht || b.yacht === f.yacht) &&
    (!f.from || b.depart >= f.from) && (!f.to || b.depart <= f.to));
}
/* one record per guest email, newest details first */
function guestList(list) {
  const byEmail = new Map();
  for (const b of list) byEmail.set(b.email.toLowerCase(), [b, ...(byEmail.get(b.email.toLowerCase()) || [])]);
  return [...byEmail].map(([id, bookings]) => {
    const info = GUEST_INFO[id] ??= { portal: 'Not Invited', notes: [] };
    const going = bookings.filter(b => b.status !== 'Cancelled').sort((a, b) => a.depart.localeCompare(b.depart));
    return {
      id, info, bookings, name: bookings[0].guest, email: bookings[0].email, phone: bookings[0].phone,
      type: info.vip ? 'VIP' : bookings.length > 1 ? 'Returning' : 'First-time',
      last: going.filter(b => b.status === 'Completed').pop(), next: going.find(b => b.status !== 'Completed' && b.ret >= TODAY),
    };
  }).sort((a, b) => a.name.localeCompare(b.name));
}
/* the bookings that touch the week starting on a date, each with its columns (0 to 6) and a lane of its own */
function weekBars(list, start) {
  const end = addDays(start, 6), lanes = [];
  return list.filter(b => b.depart <= end && b.ret >= start).sort((a, b) => a.depart.localeCompare(b.depart)).map(b => {
    const from = Math.max(0, daysBetween(start, b.depart)), to = Math.min(6, daysBetween(start, b.ret));
    let lane = lanes.findIndex(last => last < from);
    if (lane < 0) lane = lanes.length;
    lanes[lane] = to;
    return { b, from, to, lane, starts: b.depart >= start, ends: b.ret <= end };
  });
}
/* the same idea as validateBooking, for forms described by a list of fields */
function validateFields(defs, v) {
  const e = {};
  for (const d of defs) {
    const x = v[d.name];
    if (d.type === 'number') {
      if (!(x >= (d.min ?? 0) && x <= (d.max ?? Infinity))) e[d.name] = d.max == null ? `Enter a number, at least ${d.min ?? 0}.` : `Enter a number from ${d.min} to ${d.max}.`;
      else if (d.whole && !Number.isInteger(x)) e[d.name] = 'Enter a whole number.';
    } else if (d.required && !x) e[d.name] = d.type === 'check' ? 'Tick this box to continue.' : 'This field is required.';
    else if (d.type === 'email' && x && !/^\S+@\S+\.\S+$/.test(x)) e[d.name] = 'Enter an email address, such as name@example.com.';
  }
  return e;
}
/* field name -> message; empty when the booking is fine */
function validateBooking(b) {
  const e = {};
  if (!b.guest.trim()) e.guest = 'Enter the guest’s name.';
  if (!/^\S+@\S+\.\S+$/.test(b.email)) e.email = 'Enter an email address, such as name@example.com.';
  if (!b.depart) e.depart = 'Choose a departure date.';
  if (!b.ret) e.ret = 'Choose a return date.';
  else if (b.depart && b.ret < b.depart) e.ret = 'The return date is before the departure date.';
  const yacht = YACHTS.find(y => y.name === b.yacht);
  if (!b.yacht) e.yacht = 'Add a yacht first.';
  if (!Number.isInteger(b.guests) || b.guests < 1) e.guests = 'Enter a whole number, at least 1.';
  else if (yacht && b.ret > b.depart && b.guests > yacht.sleeps) e.guests = `${b.yacht} sleeps up to ${yacht.sleeps} guests overnight.`;
  else if (yacht && b.guests > yacht.capacity) e.guests = `${b.yacht} takes up to ${yacht.capacity} guests.`;
  if (!(b.total >= 0)) e.total = 'Enter an estimate of 0 or more.';
  return e;
}

if (typeof module !== 'undefined') module.exports = { STATUSES, PAYMENTS, MEDIA, YACHTS, SERVICES, DESTINATIONS, EVENTS, BOOKINGS, INQUIRIES, names, nextRef, received, balance, upcoming, byMonth, filterBookings, guestList, weekBars, validateFields, validateBooking };
