/* Sample data and the rules that work on it. Everything here is fictional. A WordPress API would replace the records. */
const TODAY = '2026-12-18'; // the demo's fixed "today", so the sample records always make sense together

const STATUSES = ['New Inquiry', 'Under Review', 'Quote Sent', 'Awaiting Deposit', 'Confirmed', 'In Progress', 'Completed', 'Cancelled'];
const PAYMENTS = { 'Unpaid': 0, 'Deposit Pending': 0, 'Partially Paid': .3, 'Paid': 1, 'Refunded': 0 }; // share of the total received
const YACHTS = { 'M/Y Azure': 12, 'M/Y Solstice': 10, 'M/Y Horizon': 8 }; // guest capacity
const SERVICES = ['Private Yacht Charter', 'Day Charter', 'Multi-Day Charter', 'Sunset Cruise', 'Special Occasion Charter'];
const DESTINATIONS = { // name -> photo in assets/
  'Seattle and Puget Sound': 'skyline-night.webp',
  'San Juan Islands': 'roche-harbor-dusk.webp',
  'Victoria and the Gulf Islands': 'victoria.webp',
  'Desolation Sound': 'toba-inlet.webp',
  'Southeast Alaska': 'dawes-glacier.webp',
};

const [SEA, SJI, VIC, DES, AK] = Object.keys(DESTINATIONS);
const [AZ, SO, HO] = Object.keys(YACHTS);
const [PRIVATE, DAY, MULTI, SUNSET, OCCASION] = SERVICES;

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
  email: guest.toLowerCase().replace(' ', '.') + '@example.com',
  phone: '(206) 555-01' + String([...guest].reduce((n, c) => n + c.charCodeAt(0), 0) % 100).padStart(2, '0'),
  notes: i === 13 ? [{ at: '2026-12-14', text: 'The galley has the allergy list. Confirm the anchorage with the captain.' }] : [],
  activity: [{ at: booked, text: 'Booking created' }],
}));

const INQUIRIES = [
  { id: 'INQ-2026-046', guest: 'Rosa Delgado', want: 'Sunset Cruise', received: '2026-12-18', status: 'New' },
  { id: 'INQ-2026-045', guest: 'Peter Vance', want: 'M/Y Solstice', received: '2026-12-17', status: 'New' },
  { id: 'INQ-2026-044', guest: 'Amara Osei', want: 'Special Occasion Charter', received: '2026-12-15', status: 'Contacted' },
  { id: 'INQ-2026-043', guest: 'Henrik Solberg', want: 'Multi-Day Charter', received: '2026-12-12', status: 'Qualified' },
];
const EVENTS = [
  { name: 'Holiday boat parade', date: '2026-12-19', place: 'Lake Union', status: 'Full' },
  { name: 'New Year’s Eve on the water', date: '2026-12-31', place: 'Elliott Bay', status: 'Open' },
  { name: 'Winter sunset series', date: '2027-01-23', place: 'Shilshole Bay', status: 'Open' },
];

function refFor(n) { return `VYG-${TODAY.slice(0, 4)}-${String(n).padStart(3, '0')}`; }
function nextRef(list) { return refFor(Math.max(0, ...list.map(b => +b.id.split('-')[2])) + 1); }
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
/* field name -> message; empty when the booking is fine */
function validateBooking(b) {
  const e = {};
  if (!b.guest.trim()) e.guest = 'Enter the guest’s name.';
  if (!/^\S+@\S+\.\S+$/.test(b.email)) e.email = 'Enter an email address, such as name@example.com.';
  if (!b.depart) e.depart = 'Choose a departure date.';
  if (!b.ret) e.ret = 'Choose a return date.';
  else if (b.depart && b.ret < b.depart) e.ret = 'The return date is before the departure date.';
  if (!Number.isInteger(b.guests) || b.guests < 1) e.guests = 'Enter a whole number, at least 1.';
  else if (b.guests > YACHTS[b.yacht]) e.guests = `${b.yacht} takes up to ${YACHTS[b.yacht]} guests.`;
  if (!(b.total >= 0)) e.total = 'Enter an estimate of 0 or more.';
  return e;
}

if (typeof module !== 'undefined') module.exports = { STATUSES, PAYMENTS, SERVICES, DESTINATIONS, BOOKINGS, nextRef, received, balance, upcoming, byMonth, filterBookings, validateBooking };
