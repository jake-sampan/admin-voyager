/* One entry per page, in sidebar order. A page with render is built; one with planned says what the spec asks for. */
const filters = { q: '', status: '', payment: '', yacht: '', from: '', to: '' };
const createButton = `<button class="btn" data-act="create">${icon('plus')}Create booking</button>`;

const PAGES = {
  overview: { title: 'Overview', render: overviewPage },
  bookings: { title: 'Bookings', render: bookingsPage },
  calendar: { title: 'Calendar', planned: ['Month and week views with a Today shortcut', 'Charters shown on their dates, colored by status', 'Click a charter to open its booking'] },
  inquiries: { title: 'Inquiries', planned: ['Inquiry table with statuses from New to Closed', 'The original request, guest details and notes', 'Convert an inquiry into a booking'] },
  guests: { title: 'Guests', planned: ['Guest directory with contact details and total bookings', 'Booking history, notes and preferences', 'Documents and guest portal status'] },
  yachts: { title: 'Yachts', planned: ['Yacht cards with capacity, length, cabins and starting price', 'Edit form for specifications, amenities and pricing', 'Published or draft status'] },
  services: { title: 'Charter services', planned: ['Service list with duration, starting price and included features', 'Edit form with published or draft status'] },
  destinations: { title: 'Destinations', planned: ['Destination directory with photos and highlights', 'Map preview and suggested itinerary notes'] },
  events: { title: 'Events', planned: ['Upcoming and past events with capacity and availability', 'Links to the related yacht or charter service'] },
  form: { title: 'Booking form builder', planned: ['Add, reorder, edit and remove form fields', 'Form preview with a demo Save and Publish', 'The shortcode [voyager_booking_form]'] },
  media: { title: 'Media library', planned: ['Image grid with search and categories', 'Image preview with file details', 'Demo upload button'] },
  reports: { title: 'Reports', planned: ['Bookings and revenue by month', 'Most requested yachts and inquiry conversion', 'Date range filters and demo export buttons'] },
  settings: { title: 'Settings', planned: ['Business and contact details', 'Booking, currency and notification preferences', 'Staff accounts and guest portal preferences'] },
};

function plannedPage(page) {
  return pageHead(page.title, 'This page isn’t built yet.') +
    panel('', 'Planned for this page', '', `<ul class="planned">${page.planned.map(p => `<li>${p}</li>`).join('')}</ul>`);
}

function overviewPage() {
  const next = upcoming(BOOKINGS), first = next[0];
  const count = s => BOOKINGS.filter(b => b.status === s).length;
  const most = Math.max(...STATUSES.map(count));
  const inDays = b => { const n = daysBetween(TODAY, b.depart); return n ? `In ${n} day${n > 1 ? 's' : ''}` : 'Today'; };
  const link = (href, label) => `<a class="link" href="#/${href}">${label}</a>`;
  const rows = items => `<ul class="rows">${items.join('')}</ul>`;
  const row = (title, sub, end) => `<li class="row"><span><b>${esc(title)}</b><small>${sub}</small></span>${end}</li>`;

  const charters = !first ? emptyState('No confirmed charters', 'Confirm a booking and it will appear here.') : `<div class="sail">
<a class="next" href="#/bookings/${first.id}"><img src="assets/${DESTINATIONS[first.destination]}" alt=""><span>${inDays(first)}, ${date(first.depart, SHORT)}</span><b>${esc(first.guest)}</b><span>${esc(first.yacht)}, ${esc(first.destination)}</span></a>
${rows(next.slice(1, 5).map(b => `<li><a href="#/bookings/${b.id}"><span><b>${esc(b.guest)}</b><small>${esc(b.yacht)}, ${duration(b)}</small></span><span class="num">${date(b.depart, SHORT)}<small>${inDays(b)}</small></span></a></li>`))}</div>`;

  return pageHead('Overview', `${date(TODAY, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}. All records and figures are samples.`, createButton) + `
<div class="panel stats">
${stat('Total bookings', BOOKINGS.length, 'All statuses', '#/bookings')}
${stat('New inquiries', INQUIRIES.filter(i => i.status === 'New').length, 'Waiting for a reply', '#/inquiries')}
${stat('Confirmed charters', count('Confirmed'), 'Not yet departed', '#/bookings')}
${stat('Upcoming departures', next.filter(b => daysBetween(TODAY, b.depart) <= 30).length, 'In the next 30 days', '#/calendar')}
${stat('Revenue', money(BOOKINGS.reduce((n, b) => n + received(b), 0)), 'Received, sample figure', '#/reports')}
</div>
<div class="grid">
${panel('c8', 'Upcoming charters', 'Confirmed, soonest first', charters)}
${panel('c4', 'Booking status', `${BOOKINGS.length} bookings`, `<ul class="hbars num">${STATUSES.map(s => `<li><span>${s}</span><span><i style="--v:${count(s) / most * 100}%"></i></span><b>${count(s)}</b></li>`).join('')}</ul>`)}
${panel('c6', 'Booking activity', 'Bookings made each month, 2026', monthChart(byMonth(BOOKINGS, () => 1), String))}
${panel('c6', 'Revenue', 'Sample payments received, by month booked, 2026', monthChart(byMonth(BOOKINGS, received), n => n >= 1000 ? `$${+(n / 1000).toFixed(1)}k` : money(n)))}
</div>
${panel('', 'Recent bookings', '', bookingTable([...BOOKINGS].reverse().slice(0, 5)), link('bookings', 'All bookings'))}
<div class="grid">
${panel('c4', 'Recent inquiries', '', rows(INQUIRIES.map(i => row(i.guest, `${esc(i.want)}, ${date(i.received, SHORT)}`, badge(i.status)))), link('inquiries', 'Inquiries'))}
${panel('c4', 'Upcoming events', '', rows(EVENTS.map(e => row(e.name, `${esc(e.place)}, ${e.status.toLowerCase()}`, `<span class="num">${date(e.date, SHORT)}</span>`))), link('events', 'Events'))}
${panel('c4', 'Quick actions', '', rows(['<button class="link" data-act="create">Create booking</button>', link('yachts', 'Add yacht'), link('destinations', 'Add destination'), link('form', 'Manage booking form')].map(a => `<li>${a}</li>`)))}
</div>`;
}

function bookingsPage() {
  return pageHead('Bookings', 'Every reservation, from first request to the end of the trip.', createButton) + `
<section class="panel"><form class="filters" id="filters">
${field('q', 'Search', `<input ATTRS type="search" placeholder="Guest or reference" value="${esc(filters.q)}" autocomplete="off">`)}
${field('status', 'Booking status', `<select ATTRS>${options(STATUSES, filters.status, 'Any status')}</select>`)}
${field('payment', 'Payment', `<select ATTRS>${options(Object.keys(PAYMENTS), filters.payment, 'Any payment')}</select>`)}
${field('yacht', 'Yacht', `<select ATTRS>${options(Object.keys(YACHTS), filters.yacht, 'Any yacht')}</select>`)}
${field('from', 'Departs from', `<input ATTRS type="date" value="${filters.from}">`)}
${field('to', 'Departs by', `<input ATTRS type="date" value="${filters.to}">`)}
</form><div id="results">${bookingResults()}</div></section>`;
}

function bookingResults() {
  const list = filterBookings(BOOKINGS, filters).reverse();
  const clear = '<button class="link" type="button" data-act="clear">Clear filters</button>';
  if (!list.length) return emptyState('No bookings match', 'Try a different name, reference or date range.', clear);
  return `<div class="count"><span role="status">${list.length} of ${BOOKINGS.length} bookings</span>${Object.values(filters).some(Boolean) ? clear : ''}</div>` + bookingTable(list, true);
}

function bookingDetail(b) {
  const facts = pairs => `<dl class="facts">${pairs.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
  return dialogHead('drawer', b.id) + `
<div class="sec"><div class="page-head"><div><h2>${esc(b.guest)}</h2><p class="state">${badge(b.status)}${payBadge(b.payment)}</p></div><button class="btn outline" data-act="edit" data-id="${b.id}">${icon('edit')}Edit details</button></div>
${field('setstatus', 'Change status', `<select ATTRS data-id="${b.id}">${options(STATUSES, b.status)}</select>`)}</div>
<div class="sec"><h3>Charter</h3>${facts([['Yacht', b.yacht], ['Service', b.service], ['Departure', date(b.depart)], ['Return', date(b.ret)], ['Duration', duration(b)], ['Guests', b.guests], ['Destination', b.destination], ['Special requests', b.requests || 'None']])}</div>
<div class="sec"><h3>Contact</h3>${facts([['Email', b.email], ['Phone', b.phone || 'Not given']])}</div>
<div class="sec"><h3>Payment summary (sample figures)</h3><dl class="sums num"><div><dt>Price estimate</dt><dd>${money(b.total)}</dd></div><div><dt>Received</dt><dd>${money(received(b))}</dd></div><div><dt>Balance due</dt><dd>${money(balance(b))}</dd></div></dl></div>
<div class="sec"><h3>Internal notes</h3><ul class="notes">${b.notes.map(n => `<li>${esc(n.text)}<small>${date(n.at)}</small></li>`).join('')}</ul>
<form id="note" data-id="${b.id}">${field('note', 'Add a note', '<textarea ATTRS></textarea>')}<button class="btn outline">Add note</button></form></div>
<div class="sec"><h3>Activity</h3><ol class="line">${[...b.activity].reverse().map(a => `<li>${esc(a.text)}<small>${date(a.at)}</small></li>`).join('')}</ol></div>`;
}

function bookingForm(b) {
  const input = (type, value, extra = '') => `<input ATTRS type="${type}" value="${esc(value)}" autocomplete="off" ${extra}>`;
  const select = (list, v) => `<select ATTRS>${options(list, v)}</select>`;
  return `<form id="booking" data-id="${b.id || ''}" novalidate>${dialogHead('modal', b.id ? `Edit ${b.id}` : 'Create booking')}<div class="form">
${field('guest', 'Guest name', input('text', b.guest), 'wide')}
${field('email', 'Email', input('email', b.email))}
${field('phone', 'Phone (optional)', input('tel', b.phone))}
${field('yacht', 'Yacht', select(Object.keys(YACHTS), b.yacht))}
${field('service', 'Charter service', select(SERVICES, b.service))}
${field('depart', 'Departure date', input('date', b.depart))}
${field('ret', 'Return date', input('date', b.ret))}
${field('guests', 'Number of guests', input('number', b.guests, 'min="1"'))}
${field('destination', 'Destination', select(Object.keys(DESTINATIONS), b.destination))}
${field('total', 'Price estimate in USD (sample)', input('number', b.total, 'min="0"'))}
${field('payment', 'Payment status', select(Object.keys(PAYMENTS), b.payment))}
${field('requests', 'Special requests (optional)', `<textarea ATTRS>${esc(b.requests)}</textarea>`, 'wide')}
</div><div class="dlg-foot"><button class="btn outline" type="button" data-act="close">Cancel</button><button class="btn">${b.id ? 'Save changes' : 'Create booking'}</button></div></form>`;
}
