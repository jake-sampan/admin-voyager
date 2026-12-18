// node data.test.js
const assert = require('node:assert'), d = require('./data.js');
for (const b of d.BOOKINGS) {
  assert.deepEqual(d.validateBooking(b), {}, b.id);
  assert(d.STATUSES.includes(b.status) && b.payment in d.PAYMENTS && d.names(d.SERVICES).includes(b.service) && d.names(d.DESTINATIONS).includes(b.destination), b.id);
}
const ok = d.BOOKINGS[0], sum = a => a.reduce((x, y) => x + y, 0);
assert(d.validateBooking({ ...ok, ret: '2026-01-01' }).ret);
assert(d.validateBooking({ ...ok, guests: 13 }).guests);
assert(d.validateBooking({ ...ok, total: NaN }).total);
assert.equal(d.filterBookings(d.BOOKINGS, { q: 'alex' }).length, 3);
assert.equal(d.filterBookings(d.BOOKINGS, { q: 'VYG-2026-003' }).length, 1);
assert.equal(d.filterBookings(d.BOOKINGS, { from: '2026-12-27', to: '2026-12-30' }).length, 2);
assert.equal(d.nextRef(d.BOOKINGS), 'VYG-2026-021');
assert.equal(d.upcoming(d.BOOKINGS)[0].guest, 'Nadia Haddad');
assert.equal(d.balance(d.BOOKINGS[13]), 30800);
assert.equal(d.balance(d.BOOKINGS[6]), 0);
assert.equal(sum(d.byMonth(d.BOOKINGS, () => 1)), d.BOOKINGS.length);
assert.equal(sum(d.byMonth(d.BOOKINGS, d.received)), sum(d.BOOKINGS.map(d.received)));

for (const r of [...d.YACHTS, ...d.SERVICES, ...d.DESTINATIONS, ...d.EVENTS]) for (const f of [r.image, ...(r.gallery || [])]) assert(d.MEDIA.some(m => m.file === f), f);
for (const m of d.MEDIA) assert(require('node:fs').existsSync(`${__dirname}/assets/${m.file}`), m.file);
for (const i of d.INQUIRIES) if (i.booking) assert.equal(d.BOOKINGS.find(b => b.id === i.booking).guest, i.guest);

const alex = d.guestList(d.BOOKINGS).find(g => g.name === 'Alex Morgan');
assert.deepEqual([alex.bookings.length, alex.last.id, alex.next.id], [3, 'VYG-2026-008', 'VYG-2026-017']);

// the week of Sunday Dec 27: two charters overlap on no day until Dec 30, and one runs past Saturday Jan 2
const trip = (depart, ret) => ({ depart, ret }), bars = d.weekBars([trip('2026-12-28', '2026-12-30'), trip('2026-12-30', '2027-01-05'), trip('2026-12-20', '2026-12-27'), trip('2027-01-03', '2027-01-04')], '2026-12-27');
assert.deepEqual(bars.map(b => [b.from, b.to, b.lane, b.starts, b.ends]), [[0, 0, 0, false, true], [1, 3, 0, true, true], [3, 6, 1, true, false]]);

const defs = [{ name: 'n', type: 'number', min: 1, whole: true }, { name: 't', required: true }, { name: 'm', type: 'email' }];
assert.deepEqual(d.validateFields(defs, { n: 2, t: 'a', m: '' }), {});
assert.deepEqual(Object.keys(d.validateFields(defs, { n: 1.5, t: '', m: 'x' })), ['n', 't', 'm']);
console.log('ok');
