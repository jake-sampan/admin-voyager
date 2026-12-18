/* Sample data and the rules that work on it. Everything here is fictional. A WordPress API would replace the records. */
const TODAY = '2026-12-18'; // the demo's fixed "today", so the sample records always make sense together

const INQUIRY_STATUSES = ['New', 'Contacted', 'Qualified', 'Quote Sent', 'Closed']; // Converted is set by converting
const STATUSES = ['New Inquiry', 'Under Review', 'Quote Sent', 'Awaiting Deposit', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'];
const PAYMENTS = { 'Unpaid': 0, 'Deposit Pending': 0, 'Partially Paid': .3, 'Paid': 1, 'Refunded': 0 }; // share of the total received

const [AZ, SO, HO] = ['M/Y Azure', 'M/Y Solstice', 'M/Y Horizon'];
const [PRIVATE, DAY, MULTI, SUNSET, OCCASION] = ['Private Yacht Charter', 'Day Charter', 'Multi-Day Charter', 'Sunset Cruise', 'Special Occasion Charter'];
const [SEA, SJI, VIC, DES, AK] = ['Seattle and Puget Sound', 'San Juan Islands', 'Victoria and the Gulf Islands', 'Desolation Sound', 'Southeast Alaska'];

const MEDIA = Object.entries({
  'Yacht': 'sunset-yacht.webp pilothouse.jpg wedding-aerial.webp foredeck.jpg upper-deck.jpg deck-bar.jpg sunpad.jpg salon.jpg stateroom.jpg bow-morning.webp',
  'Destinations': 'skyline-night.webp bell-harbor.jpg bridge-sunset.webp roche-harbor-dusk.webp orcas.webp victoria.webp butchart-gardens.webp toba-inlet.webp chatterbox-falls.webp dawes-glacier.webp',
  'Events': 'parade-lights.webp independence-day.jpg couple-sunset.webp',
  'On board': 'dinner-plate.webp water-toys.webp',
}).flatMap(([category, files]) => files.split(' ').map(file => ({ file, category })));

const YACHTS = [
  { name: AZ, type: 'Motor yacht', capacity: 12, feet: 90, cabins: 4, price: 10500, status: 'Published', image: 'pilothouse.jpg', gallery: ['foredeck.jpg', 'salon.jpg', 'stateroom.jpg'], description: 'The largest of the three, with a covered upper deck for long lunches.', amenities: ['Upper deck bar', 'Two kayaks', 'Paddleboards', 'Chef’s galley'], availability: 'Alaska season runs June to August.' },
  { name: SO, type: 'Motor yacht', capacity: 10, feet: 82, cabins: 3, price: 9200, status: 'Published', image: 'sunset-yacht.webp', gallery: ['upper-deck.jpg', 'deck-bar.jpg'], description: 'A quiet long-distance cruiser, best for island trips of three nights or more.', amenities: ['Bow lounge', 'Heated deck', 'Fishing gear'], availability: 'In the yard for service during March.' },
  { name: HO, type: 'Express yacht', capacity: 8, feet: 64, cabins: 2, price: 6800, status: 'Published', image: 'wedding-aerial.webp', gallery: ['sunpad.jpg'], description: 'Fast and easy to berth, for day trips and sunset cruises.', amenities: ['Sun pads', 'Swim platform'], availability: '' },
];
const SERVICES = [
  { name: PRIVATE, duration: '2 to 5 nights', price: 9200, status: 'Published', image: 'bow-morning.webp', description: 'The whole yacht and crew, on a route planned with the guest.', features: ['Captain and crew', 'Route planning', 'Meals on board'] },
  { name: DAY, duration: '8 hours', price: 12500, status: 'Published', image: 'bridge-sunset.webp', description: 'Out after breakfast and home for dinner, through the Ballard Locks.', features: ['Captain and crew', 'Lunch', 'Water toys'] },
  { name: MULTI, duration: '4 to 10 nights', price: 48000, status: 'Published', image: 'toba-inlet.webp', description: 'Longer trips north, with a new anchorage most nights.', features: ['Captain and crew', 'All meals', 'Kayaks and paddleboards', 'Shore trips'] },
  { name: SUNSET, duration: '4 hours', price: 9800, status: 'Published', image: 'couple-sunset.webp', description: 'An evening on the Sound, timed around the sunset.', features: ['Captain and crew', 'Drinks and small plates'] },
  { name: OCCASION, duration: 'Flexible', price: 21000, status: 'Draft', image: 'dinner-plate.webp', description: 'Birthdays, anniversaries, proposals and company evenings.', features: ['Event planning', 'Custom menu', 'Flowers and music on request'] },
];
const DESTINATIONS = [
  { name: SEA, region: 'Washington', lat: 47.6, lon: -122.35, status: 'Published', image: 'skyline-night.webp', gallery: ['bell-harbor.jpg', 'bridge-sunset.webp'], description: 'City skyline, the Ballard Locks and quiet harbors an hour from the dock.', highlights: ['Lake Union', 'Ballard Locks', 'Elliott Bay'], itinerary: 'Works as a half day, a full day or a first night.' },
  { name: SJI, region: 'Washington', lat: 48.5, lon: -122.95, status: 'Published', image: 'roche-harbor-dusk.webp', gallery: ['orcas.webp'], description: 'Sheltered channels, small harbor towns and a good chance of whales.', highlights: ['Roche Harbor', 'Friday Harbor', 'Sucia Island'], itinerary: 'Three nights lets guests see two islands without rushing.' },
  { name: VIC, region: 'British Columbia', lat: 48.85, lon: -123.5, status: 'Published', image: 'victoria.webp', gallery: ['butchart-gardens.webp'], description: 'Gardens, markets and a harbor city. Passports needed.', highlights: ['Victoria Inner Harbour', 'Butchart Gardens', 'Salt Spring Island'], itinerary: 'Clear customs on the first afternoon, then head for the islands.' },
  { name: DES, region: 'British Columbia', lat: 50.15, lon: -124.7, status: 'Published', image: 'toba-inlet.webp', gallery: ['chatterbox-falls.webp'], description: 'Warm summer swimming below steep, snow-topped mountains.', highlights: ['Toba Inlet', 'Chatterbox Falls', 'Teakerne Arm'], itinerary: 'Allow a week from Seattle. Best from July to September.' },
  { name: AK, region: 'Alaska', lat: 57.8, lon: -134, status: 'Draft', image: 'dawes-glacier.webp', gallery: [], description: 'Glaciers, bears and long summer light.', highlights: ['Dawes Glacier', 'Tracy Arm', 'Pack Creek'], itinerary: 'Ten nights, with guests joining in Juneau.' },
];
const EVENTS = [
  { name: 'Holiday boat parade', type: 'Seasonal', date: '2026-12-19', time: '17:30', location: 'Lake Union', capacity: 12, status: 'Full', related: AZ, image: 'parade-lights.webp', description: 'Follow the lit-up fleet around the lake, with dinner on board.' },
  { name: 'New Year’s Eve on the water', type: 'Seasonal', date: '2026-12-31', time: '20:00', location: 'Elliott Bay', capacity: 10, status: 'Open', related: OCCASION, image: 'independence-day.jpg', description: 'Dinner at anchor and a front-row view of the fireworks.' },
  { name: 'Winter sunset series', type: 'Sunset experience', date: '2027-01-23', time: '15:45', location: 'Shilshole Bay', capacity: 8, status: 'Open', related: SUNSET, image: 'couple-sunset.webp', description: 'A short evening cruise with warm drinks and small plates.' },
  { name: 'Grace Kim anniversary dinner', type: 'Private celebration', date: '2026-09-26', time: '18:00', location: 'Lake Washington', capacity: 12, status: 'Full', related: OCCASION, image: 'dinner-plate.webp', description: 'A private dinner for twelve.' },
  { name: 'Independence Day fireworks', type: 'Seasonal', date: '2026-07-04', time: '19:00', location: 'Lake Union', capacity: 12, status: 'Full', related: AZ, image: 'independence-day.jpg', description: 'Anchored for the Lake Union show.' },
];

/* guest, yacht, service, destination, departure, return, guests, status, payment, total, booked on, requests */
const BOOKINGS = [
  ['Alex Morgan', AZ, MULTI, SJI, '2026-05-22', '2026-05-26', 6, 'Completed', 'Paid', 48000, '2026-01-14', 'Two kayaks on board, please.'],
  ['Priya Nair', SO, DAY, SEA, '2026-04-18', '2026-04-18', 10, 'Completed', 'Paid', 14500, '2026-01-27', 'Vegetarian lunch for the whole party.'],
  ['Daniel Carter', HO, SUNSET, SEA, '2026-06-06', '2026-06-06', 8, 'Completed', 'Paid', 9800, '2026-02-09', ''],
  ['Hannah Lindqvist', AZ, OCCASION, SEA, '2026-07-04', '2026-07-04', 12, 'Completed', 'Paid', 21000, '2026-02-20', 'A good spot for the Lake Union fireworks.'],
  ['Sophia Bennett', SO, MULTI, DES, '2026-07-18', '2026-07-25', 6, 'Completed', 'Paid', 92000, '2026-03-03', 'Time for a swim every afternoon.'],
  ['Marcus Oyelaran', AZ, MULTI, AK, '2026-08-08', '2026-08-18', 6, 'Completed', 'Paid', 138000, '2026-03-17', 'Glacier helicopter trip for four.'],
  ['Elena Ruiz', HO, DAY, SEA, '2026-07-11', '2026-07-11', 8, 'Cancelled', 'Refunded', 12500, '2026-04-02', ''],
  ['Alex Morgan', SO, SUNSET, SEA, '2026-08-21', '2026-08-21', 10, 'Completed', 'Paid', 10400, '2026-05-12', ''],
  ['Tom Whitaker', HO, MULTI, VIC, '2026-09-10', '2026-09-14', 6, 'Completed', 'Paid', 51000, '2026-05-29', 'Afternoon at Butchart Gardens.'],
  ['Grace Kim', AZ, OCCASION, SEA, '2026-09-26', '2026-09-26', 12, 'Completed', 'Paid', 23500, '2026-06-16', 'Anniversary dinner. The guest is bringing the cake.'],
  ['Daniel Carter', SO, PRIVATE, SJI, '2026-10-09', '2026-10-12', 4, 'Completed', 'Paid', 39000, '2026-07-22', ''],
  ['Olivia Grant', HO, DAY, SEA, '2026-10-17', '2026-10-17', 6, 'Cancelled', 'Unpaid', 12500, '2026-08-19', ''],
  ['Sophia Bennett', AZ, OCCASION, SEA, '2026-12-17', '2026-12-20', 6, 'In Progress', 'Paid', 46000, '2026-09-08', 'Follow the holiday boat parade on Saturday.'],
  ['James Thornton', SO, OCCASION, SJI, '2026-12-30', '2027-01-02', 6, 'Confirmed', 'Partially Paid', 44000, '2026-10-05', 'New Year’s Eve dinner at anchor. One guest has a shellfish allergy.'],
  ['Nadia Haddad', HO, SUNSET, SEA, '2026-12-27', '2026-12-27', 8, 'Confirmed', 'Paid', 11200, '2026-10-27', 'A proposal is planned, so please keep it quiet.'],
  ['Ben Castellano', AZ, DAY, SEA, '2027-02-13', '2027-02-13', 10, 'Confirmed', 'Partially Paid', 15800, '2026-11-10', 'Company outing. Needs an invoice.'],
  ['Alex Morgan', AZ, MULTI, VIC, '2027-05-14', '2027-05-18', 6, 'Awaiting Deposit', 'Deposit Pending', 52000, '2026-11-24', 'Same cabin layout as last May.'],
  ['Mei Tanaka', SO, PRIVATE, SJI, '2027-06-03', '2027-06-07', 5, 'Quote Sent', 'Unpaid', 47000, '2026-12-04', 'Whale watching is the priority.'],
  ['Lucas Ferreira', AZ, MULTI, AK, '2027-07-10', '2027-07-20', 6, 'Under Review', 'Unpaid', 142000, '2026-12-11', 'Flexible by a week either way.'],
  ['Isabel Moore', HO, DAY, SEA, '2027-04-24', '2027-04-24', 8, 'New Inquiry', 'Unpaid', 13900, '2026-12-16', 'Birthday lunch, two children on board.'],
].map(([guest, yacht, service, destination, depart, ret, guests, status, payment, total, booked, requests], i) => ({
  id: refFor(i + 1), guest, yacht, service, destination, depart, ret, guests, status, payment, total, booked, requests,
  ...contact(guest),
  notes: i === 13 ? [{ at: '2026-12-14', text: 'The galley has the allergy list. Confirm the anchorage with the captain.' }] : [],
  activity: [{ at: booked, text: 'Booking created' }],
}));

/* guest, yacht, service, preferred date, guests, received, status, message */
const INQUIRIES = [
  ['Rosa Delgado', HO, SUNSET, '2027-01-09', 6, '2026-12-18', 'New', 'We would love an evening on the water for my mother’s 70th birthday. Is January too cold to sit outside?'],
  ['Peter Vance', SO, PRIVATE, '2027-06-18', 8, '2026-12-17', 'New', 'Looking at three or four nights in the San Juans with another family. Two of the children are under ten.'],
  ['Amara Osei', AZ, OCCASION, '2027-05-29', 12, '2026-12-15', 'Contacted', 'Small wedding reception after a ceremony in Seattle. We would need space for a musician.'],
  ['Henrik Solberg', AZ, MULTI, '2027-07-24', 6, '2026-12-14', 'Qualified', 'Interested in Desolation Sound for about a week. We are experienced sailors and would like to kayak most days.'],
  ['Isabel Moore', HO, DAY, '2027-04-24', 8, '2026-12-11', 'Converted', 'A birthday lunch for eight, two of them children.'],
  ['Chloe Martin', SO, MULTI, '2027-08-07', 6, '2026-12-03', 'Quote Sent', 'Victoria and the Gulf Islands, five nights, flexible on dates in August.'],
  ['Robert Hale', HO, DAY, '2026-12-05', 14, '2026-11-20', 'Closed', 'Team day for fourteen people in early December.'],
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
  else if (yacht && b.guests > yacht.capacity) e.guests = `${b.yacht} takes up to ${yacht.capacity} guests.`;
  if (!(b.total >= 0)) e.total = 'Enter an estimate of 0 or more.';
  return e;
}

if (typeof module !== 'undefined') module.exports = { STATUSES, PAYMENTS, MEDIA, YACHTS, SERVICES, DESTINATIONS, EVENTS, BOOKINGS, INQUIRIES, names, nextRef, received, balance, upcoming, byMonth, filterBookings, guestList, weekBars, validateFields, validateBooking };
