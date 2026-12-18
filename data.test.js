// node data.test.js
const assert = require('node:assert'), d = require('./data.js');
for (const b of d.BOOKINGS) {
  assert.deepEqual(d.validateBooking(b), {}, b.id);
  assert(d.STATUSES.includes(b.status) && b.payment in d.PAYMENTS && d.SERVICES.includes(b.service) && b.destination in d.DESTINATIONS, b.id);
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
console.log('ok');
