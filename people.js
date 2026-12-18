/* Inquiries and Guests: two directories, each with a drawer. */
const inquiryFilter = { q: '', status: '' }, guestFilter = { q: '', type: '' };
const anyOn = f => Object.values(f).some(Boolean);
const matches = (q, ...texts) => texts.some(t => t.toLowerCase().includes(q.trim().toLowerCase()));

function inquiriesPage() {
  return pageHead('Inquiries', 'Requests that have not become bookings yet.') + `
<section class="panel"><form class="filters" id="inquiry-filters">
${field('q', 'Search', `<input ATTRS type="search" placeholder="Name, email or ID" value="${esc(inquiryFilter.q)}" autocomplete="off">`)}
${field('status', 'Status', `<select ATTRS>${options([...INQUIRY_STATUSES.slice(0, 4), 'Converted', 'Closed'], inquiryFilter.status, 'Any status')}</select>`)}
</form><div id="results">${inquiryResults()}</div></section>`;
}
function inquiryResults() {
  const list = INQUIRIES.filter(i => matches(inquiryFilter.q, i.guest, i.email, i.id) && (!inquiryFilter.status || i.status === inquiryFilter.status));
  return countLine(list.length, INQUIRIES.length, 'inquiries', anyOn(inquiryFilter)) + (list.length ? dataTable(['Inquiry', 'Guest', 'Request', 'Preferred date', 'Guests', 'Received', 'Status'], list.map(i => [
    `<a href="#/inquiries/${i.id}">${i.id}</a>`, `${esc(i.guest)}<small>${esc(i.email)}</small>`, `${esc(i.yacht)}<small>${esc(i.service)}</small>`, date(i.date), i.guests, date(i.received, SHORT), badge(i.status)]))
    : emptyState('No inquiries match', 'Try a different name or status.'));
}

function inquiryDetail(i) {
  return dialogHead('drawer', i.id) + `
<div class="sec"><div class="page-head"><div><h2>${esc(i.guest)}</h2><p class="state">${badge(i.status)}Received ${date(i.received)}</p></div>
${i.booking ? `<a class="btn outline" href="#/bookings/${i.booking}">Open ${i.booking}</a>` : `<button class="btn" data-act="convert" data-id="${i.id}">Convert to booking</button>`}</div>
${i.booking ? '' : field('setstatus', 'Change status', `<select ATTRS data-id="${i.id}">${options(INQUIRY_STATUSES, i.status)}</select>`)}</div>
<div class="sec"><h3>Original request</h3><blockquote>${esc(i.message)}</blockquote>${facts([['Yacht', i.yacht], ['Service', i.service], ['Preferred date', date(i.date)], ['Guests', i.guests]])}</div>
<div class="sec"><h3>Contact</h3>${facts([['Email', i.email], ['Phone', i.phone]])}</div>
${notesSection(i.id, i.notes, 'Notes')}`;
}

/* opens the booking form filled in from the request; saving it marks the inquiry as converted */
actions.convert = el => {
  const i = INQUIRIES.find(x => x.id === el.dataset.id);
  openForm({ ...newBooking(), guest: i.guest, email: i.email, phone: i.phone, yacht: i.yacht, service: i.service, depart: i.date, guests: i.guests, requests: i.message, inquiry: i.id });
};

live['inquiry-filters'] = el => { inquiryFilter[el.name] = el.value; $('#results').innerHTML = inquiryResults(); };
live['guest-filters'] = el => { guestFilter[el.name] = el.value; $('#results').innerHTML = guestResults(); };

function guestsPage() {
  return pageHead('Guests', 'Everyone who has booked. A new guest appears here with their first booking.') + `
<section class="panel"><form class="filters" id="guest-filters">
${field('q', 'Search', `<input ATTRS type="search" placeholder="Name or email" value="${esc(guestFilter.q)}" autocomplete="off">`)}
${field('type', 'Guest type', `<select ATTRS>${options(['VIP', 'Returning', 'First-time'], guestFilter.type, 'Any type')}</select>`)}
</form><div id="results">${guestResults()}</div></section>`;
}
const guestLink = g => `#/guests/${encodeURIComponent(g.id)}`;
function guestResults() {
  const all = guestList(BOOKINGS), list = all.filter(g => matches(guestFilter.q, g.name, g.email) && (!guestFilter.type || g.type === guestFilter.type));
  return countLine(list.length, all.length, 'guests', anyOn(guestFilter)) + (list.length ? dataTable(['Guest', 'Email', 'Phone', 'Bookings', 'Last charter', 'Type', 'Portal'], list.map(g => [
    `<a href="${esc(guestLink(g))}">${esc(g.name)}</a>`, esc(g.email), esc(g.phone) || 'Not given', g.bookings.length, g.last ? date(g.last.depart) : 'None yet', badge(g.type), esc(g.info.portal)]))
    : emptyState('No guests match', 'Try a different name or guest type.'));
}

function guestDetail(g) {
  const trips = list => rows(list.map(b => `<li><a href="#/bookings/${b.id}"><span><b>${b.id}</b><small>${esc(b.yacht)}, ${date(b.depart)}</small></span>${badge(b.status)}</a></li>`));
  return dialogHead('drawer', 'Guest') + `
<div class="sec"><div class="page-head"><div><h2>${esc(g.name)}</h2><p class="state">${badge(g.type)}</p></div></div>${facts([['Email', g.email], ['Phone', g.phone || 'Not given']])}</div>
<div class="sec"><h3>Upcoming reservation</h3>${g.next ? trips([g.next]) : '<p>Nothing booked.</p>'}</div>
<div class="sec"><h3>Booking history</h3>${trips(g.bookings)}</div>
${notesSection(g.id, g.info.notes, 'Notes and preferences')}
<div class="sec"><h3>Documents</h3><p>Passports, waivers and signed contracts will be kept here. Nothing can be uploaded in this demo.</p></div>
<div class="sec"><h3>Guest portal</h3>${field('portal', 'Access', `<select ATTRS data-id="${esc(g.id)}">${options(PORTAL, g.info.portal)}</select>`)}</div>`;
}
changed.portal = el => {
  GUEST_INFO[el.dataset.id].portal = el.value;
  refresh('[name=portal]');
  toast(`Portal access set to ${el.value}. No invitation is sent.`);
};
