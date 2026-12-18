/* Overview, Bookings, and the list of every page in sidebar order. */
const filters = { q: '', status: '', payment: '', yacht: '', from: '', to: '' };

const PAGES = {
  overview: { title: 'Overview', render: overviewPage },
  bookings: { title: 'Bookings', render: bookingsPage },
  calendar: { title: 'Calendar', render: calendarPage },
  inquiries: { title: 'Inquiries', render: inquiriesPage },
  guests: { title: 'Guests', render: guestsPage },
  yachts: { title: 'Yachts', render: () => collectionPage('yachts') },
  services: { title: 'Charter services', render: () => collectionPage('services') },
  destinations: { title: 'Destinations', render: () => collectionPage('destinations') },
  events: { title: 'Events', render: () => collectionPage('events') },
  form: { title: 'Booking form builder', render: builderPage },
  media: { title: 'Media library', render: mediaPage },
  reports: { title: 'Reports', render: reportsPage },
  settings: { title: 'Settings', render: settingsPage },
};

function overviewPage() {
  const next = upcoming(BOOKINGS), first = next[0];
  const count = s => BOOKINGS.filter(b => b.status === s).length;
  const inDays = b => { const n = daysBetween(TODAY, b.depart); return n ? `In ${n} day${n > 1 ? 's' : ''}` : 'Today'; };
  const link = (href, label) => `<a class="link" href="#/${href}">${label}</a>`;

  const charters = !first ? emptyState('No confirmed charters', 'Confirm a booking and it will appear here.') : `<div class="sail">
<a class="next" href="#/bookings/${first.id}"><img src="assets/${(DESTINATIONS.find(d => d.name === first.destination) || { image: 'pilothouse.jpg' }).image}" alt=""><span>${inDays(first)}, ${date(first.depart, SHORT)}</span><b>${esc(first.guest)}</b><span>${esc(first.yacht)}, ${esc(first.destination)}</span></a>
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
${panel('c4', 'Booking status', `${BOOKINGS.length} bookings`, hbars(STATUSES.map(s => [s, count(s)])))}
${panel('c6', 'Booking activity', 'Bookings made each month, 2026', monthChart(byMonth(BOOKINGS, () => 1), String))}
${panel('c6', 'Revenue', 'Sample payments received, by month booked, 2026', monthChart(byMonth(BOOKINGS, received), shortMoney))}
</div>
${panel('', 'Recent bookings', '', bookingTable([...BOOKINGS].reverse().slice(0, 5)), link('bookings', 'All bookings'))}
<div class="grid">
${panel('c4', 'Recent inquiries', '', rows(INQUIRIES.slice(0, 4).map(i => `<li><a href="#/inquiries/${i.id}"><span><b>${esc(i.guest)}</b><small>${esc(i.service)}, ${date(i.received, SHORT)}</small></span>${badge(i.status)}</a></li>`)), link('inquiries', 'Inquiries'))}
${panel('c4', 'Upcoming events', '', rows(EVENTS.filter(e => !isPast(e)).sort(COLLECTIONS.events.sort).slice(0, 4).map(e => row(e.name, `${esc(e.location)}, ${COLLECTIONS.events.label(e).toLowerCase()}`, `<span class="num">${date(e.date, SHORT)}</span>`))), link('events', 'Events'))}
${panel('c4', 'Quick actions', '', rows(['<button class="link" data-act="create">Create booking</button>', '<button class="link" data-act="item" data-key="yachts">Add yacht</button>', '<button class="link" data-act="item" data-key="destinations">Add destination</button>', link('form', 'Manage booking form')].map(a => `<li>${a}</li>`)))}
</div>`;
}

function bookingsPage() {
  return pageHead('Bookings', 'Every reservation, from first request to the end of the trip.', createButton) + `
<section class="panel"><form class="filters" id="filters">
${field('q', 'Search', `<input ATTRS type="search" placeholder="Guest or reference" value="${esc(filters.q)}" autocomplete="off">`)}
${field('status', 'Booking status', `<select ATTRS>${options(STATUSES, filters.status, 'Any status')}</select>`)}
${field('payment', 'Payment', `<select ATTRS>${options(Object.keys(PAYMENTS), filters.payment, 'Any payment')}</select>`)}
${field('yacht', 'Yacht', `<select ATTRS>${options(names(YACHTS), filters.yacht, 'Any yacht')}</select>`)}
${field('from', 'Departs from', `<input ATTRS type="date" value="${filters.from}">`)}
${field('to', 'Departs by', `<input ATTRS type="date" value="${filters.to}">`)}
</form><div id="results">${bookingResults()}</div></section>`;
}

function bookingResults() {
  const list = filterBookings(BOOKINGS, filters).reverse();
  return countLine(list.length, BOOKINGS.length, 'bookings', anyOn(filters)) +
    (list.length ? bookingTable(list, true) : emptyState('No bookings match', 'Try a different name, reference or date range.'));
}

function bookingDetail(b) {
  return dialogHead('drawer', b.id) + `
<div class="sec"><div class="page-head"><div><h2>${esc(b.guest)}</h2><p class="state">${badge(b.status)}${payBadge(b.payment)}</p></div><button class="btn outline" data-act="edit" data-id="${b.id}">${icon('edit')}Edit details</button></div>
${field('setstatus', 'Change status', `<select ATTRS data-id="${b.id}">${options(STATUSES, b.status)}</select>`)}</div>
<div class="sec"><h3>Charter</h3>${facts([['Yacht', b.yacht], ['Service', b.service], ['Departure', date(b.depart)], ['Return', date(b.ret)], ['Duration', duration(b)], ['Guests', b.guests], ['Destination', b.destination], ['Special requests', b.requests || 'None']])}</div>
<div class="sec"><h3>Contact</h3>${facts([['Email', b.email], ['Phone', b.phone || 'Not given']])}</div>
<div class="sec"><h3>Payment summary (sample figures)</h3><dl class="sums num"><div><dt>Price estimate</dt><dd>${money(b.total)}</dd></div><div><dt>Received</dt><dd>${money(received(b))}</dd></div><div><dt>Balance due</dt><dd>${money(balance(b))}</dd></div></dl></div>
${notesSection(b.id, b.notes, 'Internal notes')}
<div class="sec"><h3>Activity</h3><ol class="line">${[...b.activity].reverse().map(a => `<li>${esc(a.text)}<small>${date(a.at)}</small></li>`).join('')}</ol></div>`;
}

function bookingForm(b) {
  const input = (type, value, extra = '') => `<input ATTRS type="${type}" value="${esc(value)}" autocomplete="off" ${extra}>`;
  const select = (list, v) => `<select ATTRS>${options(list, v)}</select>`;
  return `<form id="booking" data-id="${b.id || ''}" data-inquiry="${b.inquiry || ''}" novalidate>${dialogHead('modal', b.id ? `Edit ${b.id}` : b.inquiry ? `Booking from ${b.inquiry}` : 'Create booking')}<div class="form">
${field('guest', 'Guest name', input('text', b.guest), 'wide')}
${field('email', 'Email', input('email', b.email))}
${field('phone', 'Phone (optional)', input('tel', b.phone))}
${field('yacht', 'Yacht', select(names(YACHTS), b.yacht))}
${field('service', 'Charter service', select(names(SERVICES), b.service))}
${field('depart', 'Departure date', input('date', b.depart))}
${field('ret', 'Return date', input('date', b.ret))}
${field('guests', 'Number of guests', input('number', b.guests, 'min="1"'))}
${field('destination', 'Destination', select(names(DESTINATIONS), b.destination))}
${field('total', 'Price estimate in USD (sample)', input('number', b.total, 'min="0"'))}
${field('payment', 'Payment status', select(Object.keys(PAYMENTS), b.payment))}
${field('requests', 'Special requests (optional)', `<textarea ATTRS>${esc(b.requests)}</textarea>`, 'wide')}
</div><div class="dlg-foot"><button class="btn outline" type="button" data-act="close">Cancel</button><button class="btn">${b.id ? 'Save changes' : 'Create booking'}</button></div></form>`;
}

const newBooking = () => ({ guest: '', email: '', phone: '', yacht: names(YACHTS)[0], service: names(SERVICES)[0], depart: '', ret: '', guests: 2, destination: names(DESTINATIONS)[0], total: 0, payment: 'Unpaid', requests: '' });
const openForm = b => openModal(bookingForm(b), '[name=guest]');
const findBooking = id => BOOKINGS.find(b => b.id === id);
const log = (b, text) => b.activity.push({ at: TODAY, text });

live.filters = el => { filters[el.name] = el.value; $('#results').innerHTML = bookingResults(); };
actions.create = () => openForm(newBooking());
actions.edit = el => openForm(findBooking(el.dataset.id));

changed.setstatus = async el => {
  const id = el.dataset.id, b = findBooking(id), r = b || INQUIRIES.find(i => i.id === id), status = el.value;
  if (status === 'Cancelled' && !await confirmDialog(`Cancel ${id}?`, `${esc(b.guest)}’s charter will be marked as cancelled. You can change the status again later.`, 'Cancel booking', 'Keep booking')) {
    el.value = b.status;
    return;
  }
  r.status = status;
  if (b) log(b, `Status changed to ${status}`);
  refresh('[name=setstatus]');
  toast(`${id} is now ${status}.`);
};

forms.note = f => {
  const box = f.elements.note, text = box.value.trim(), id = f.dataset.id, b = findBooking(id);
  if (!text) { fieldError(box, 'Write a note first.'); return box.focus(); }
  (b || INQUIRIES.find(i => i.id === id) || GUEST_INFO[id]).notes.push({ at: TODAY, text });
  if (b) log(b, 'Internal note added');
  refresh('#note textarea');
  toast('Note added.');
};

forms.booking = f => {
  const v = Object.fromEntries(new FormData(f));
  v.guests = Number(v.guests);
  v.total = v.total === '' ? NaN : Number(v.total);
  if (showErrors(f, validateBooking(v))) return;

  let b = findBooking(f.dataset.id);
  if (b) {
    Object.assign(b, v);
    log(b, 'Details edited');
    $('#modal').close();
    refresh();
    return toast(`${b.id} updated.`);
  }
  const inquiry = INQUIRIES.find(i => i.id === f.dataset.inquiry);
  b = { ...v, id: nextRef(BOOKINGS), status: inquiry ? 'Under Review' : 'New Inquiry', booked: TODAY, notes: [], activity: [] };
  log(b, inquiry ? `Created from ${inquiry.id}` : 'Booking created');
  BOOKINGS.push(b);
  if (inquiry) Object.assign(inquiry, { status: 'Converted', booking: b.id });
  $('#modal').close();
  history.pushState(null, '', `#/bookings/${b.id}`); // no hashchange event, so the drawer is open before the toast looks for it
  refresh();
  toast(`${b.id} created.`);
};
