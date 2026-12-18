/* Media library, Reports and Settings. */

/* media */
const mediaFilter = { q: '', category: '' };
const uploadButton = '<button class="btn" data-act="upload">Upload image</button>';
function mediaPage() {
  return pageHead('Media library', 'Photos used across the yachts, services, destinations and events.', uploadButton) + `
<section class="panel"><form class="filters" id="media-filters">
${field('q', 'Search', `<input ATTRS type="search" placeholder="File name" value="${esc(mediaFilter.q)}" autocomplete="off">`)}
${field('category', 'Category', `<select ATTRS>${options([...new Set(MEDIA.map(m => m.category))], mediaFilter.category, 'Any category')}</select>`)}
</form><div id="results">${mediaResults()}</div></section>`;
}
const fileType = file => ({ jpg: 'JPEG', webp: 'WebP' })[file.split('.').pop()];
function mediaResults() {
  const list = MEDIA.filter(m => matches(mediaFilter.q, m.file) && (!mediaFilter.category || m.category === mediaFilter.category));
  return countLine(list.length, MEDIA.length, 'images', anyOn(mediaFilter)) + (list.length ? `<ul class="media">${list.map(m => `<li><button data-act="image" data-v="${m.file}"><img src="assets/${m.file}" alt="" loading="lazy"><span>${m.file}</span><small>${fileType(m.file)}, ${m.category}</small></button></li>`).join('')}</ul>`
    : emptyState('No images match', 'Try a different file name or category.'));
}
live['media-filters'] = el => { mediaFilter[el.name] = el.value; $('#results').innerHTML = mediaResults(); };
actions.upload = () => toast('Uploading is for show. No file is sent.');
actions.image = async el => {
  const m = MEDIA.find(x => x.file === el.dataset.v);
  const uses = Object.values(COLLECTIONS).flatMap(c => c.list.filter(r => r.image === m.file || r.gallery?.includes(m.file)).map(r => r.name));
  const details = size => facts([['Type', fileType(m.file)], ['Size', size], ['Category', m.category], ['Used by', uses.join(', ') || 'Nothing yet']]);
  openModal(`${dialogHead('modal', m.file)}<div class="image-preview"><img src="assets/${m.file}" alt="${m.file}"><div>${details('Loading')}</div></div>`);
  const img = $('.image-preview img');
  await img.decode().catch(() => {});
  if (img.isConnected) $('.image-preview div').innerHTML = details(`${img.naturalWidth} by ${img.naturalHeight} pixels`);
};

/* reports: everything is counted from the sample records, by the month a booking was made or an inquiry arrived */
const RANGES = { 'All of 2026': 0, 'Last 6 months': 6, 'Last 3 months': 9 }; // the first month shown
let range = 'All of 2026';
function reportsPage() {
  const from = RANGES[range], inRange = iso => iso.slice(0, 4) === TODAY.slice(0, 4) && +iso.slice(5, 7) > from;
  const list = BOOKINGS.filter(b => inRange(b.booked)), asked = INQUIRIES.filter(i => inRange(i.received));
  const count = (all, key, value) => all.filter(r => r[key] === value).length, ranked = pairs => pairs.sort((a, b) => b[1] - a[1]);
  const won = count(asked, 'status', 'Converted'), money0 = list.reduce((n, b) => n + received(b), 0);
  const exports = `<div class="buttons"><button class="btn outline" data-act="export" data-v="CSV">Export CSV</button><button class="btn outline" data-act="export" data-v="PDF">Export PDF</button></div>`;
  const activity = [...new Set(list.map(b => b.service))].map(s => {
    const mine = list.filter(b => b.service === s && b.status !== 'Cancelled');
    return [esc(s), mine.length, mine.reduce((n, b) => n + daysBetween(b.depart, b.ret), 0), mine.reduce((n, b) => n + b.guests, 0), mine.length ? money(mine.reduce((n, b) => n + b.total, 0) / mine.length) : 'None'];
  });
  return pageHead('Reports', 'Sample data. Every figure is counted from the demo records.', exports) + `
<div class="tools">${segment('range', Object.keys(RANGES), range, 'Date range')}<p>${list.length} bookings made, ${money(money0)} received</p></div>
<div class="grid">
${panel('c6', 'Bookings by month', 'Bookings made each month', monthChart(byMonth(BOOKINGS, () => 1), String, from))}
${panel('c6', 'Revenue by month', 'Sample payments received, by month booked', monthChart(byMonth(BOOKINGS, received), shortMoney, from))}
${panel('c4', 'Booking status', `${list.length} bookings`, hbars(STATUSES.map(s => [s, count(list, 'status', s)])))}
${panel('c4', 'Most requested yachts', 'Bookings and inquiries together', hbars(ranked([...new Set([...names(YACHTS), ...list.map(b => b.yacht)])].map(y => [y, count(list, 'yacht', y) + count(asked, 'yacht', y)]))))}
${panel('c4', 'Inquiry conversion', `${won} of ${asked.length} inquiries became bookings`, `<p class="figure num">${asked.length ? Math.round(won / asked.length * 100) : 0}%</p>${hbars([...INQUIRY_STATUSES.slice(0, 4), 'Converted', 'Closed'].map(s => [s, count(asked, 'status', s)]))}`)}
</div>
${panel('', 'Charter activity', 'Cancelled bookings are left out', dataTable(['Service', 'Bookings', 'Nights', 'Guests', 'Average value (sample)'], activity))}`;
}
actions.range = el => { range = el.dataset.v; refresh(`[data-act=range][data-v="${range}"]`); };
actions.export = el => toast(`${el.dataset.v} export is for show. No file is made.`);

/* settings */
const SETTINGS = {
  'Business': [
    { name: 'business', label: 'Business name', required: true, value: 'Voyager Superyacht' },
    { name: 'base', label: 'Home port', value: 'Lake Union, Seattle' },
    { name: 'about', label: 'Short description', type: 'textarea', wide: true, value: 'Private superyacht charters in the Pacific Northwest.' },
  ],
  'Contact': [
    { name: 'email', label: 'Email', type: 'email', required: true, value: 'charters@example.com' },
    { name: 'phone', label: 'Phone', type: 'tel', value: '(206) 555-0100' },
    { name: 'address', label: 'Address', type: 'textarea', wide: true, value: '100 Example Dock, Seattle, WA' },
  ],
  'Bookings': [
    { name: 'deposit', label: 'Deposit, percent', type: 'number', min: 0, max: 100, value: 30 },
    { name: 'notice', label: 'Shortest notice, days', type: 'number', whole: true, value: 7 },
    { name: 'hold', label: 'Hold a quoted date for, days', type: 'number', whole: true, value: 14 },
    { name: 'review', label: 'A person approves every booking', type: 'check', wide: true, value: true },
  ],
  'Currency and time': [
    { name: 'currency', label: 'Currency', type: 'select', options: ['US dollar (USD)', 'Canadian dollar (CAD)', 'Euro (EUR)'], value: 'US dollar (USD)' },
    { name: 'zone', label: 'Time zone', type: 'select', options: ['Pacific Time (Seattle)', 'Alaska Time (Juneau)'], value: 'Pacific Time (Seattle)' },
  ],
  'Notifications': [
    { name: 'onInquiry', label: 'Email staff about a new inquiry', type: 'check', wide: true, value: true },
    { name: 'onDeposit', label: 'Email staff when a deposit arrives', type: 'check', wide: true, value: true },
    { name: 'onDeparture', label: 'Remind staff three days before a departure', type: 'check', wide: true, value: false },
  ],
  'Staff': [],
  'Guest portal': [
    { name: 'portalOn', label: 'Guests can sign in to the portal', type: 'check', wide: true, value: true },
    { name: 'portalDocs', label: 'Guests can see their documents', type: 'check', wide: true, value: true },
    { name: 'welcome', label: 'Welcome message', type: 'textarea', wide: true, value: 'Welcome aboard. Your trip details are below.' },
  ],
  'Booking form': [
    { name: 'sendTo', label: 'Send requests to', type: 'email', required: true, value: 'charters@example.com' },
    { name: 'thanks', label: 'Message after sending', type: 'textarea', wide: true, value: 'Thank you. We will reply within one working day.' },
  ],
};
const ROLES = ['Administrator', 'Charter manager', 'Crew', 'View only'];
const STAFF = [
  { name: 'Demo Admin', email: 'admin@example.com', role: 'Charter manager' },
  { name: 'Casey Lund', email: 'casey.lund@example.com', role: 'Administrator' },
  { name: 'Robin Ellery', email: 'robin.ellery@example.com', role: 'Crew' },
];
let section = 'Business';
function settingsPage() {
  const staff = section === 'Staff';
  return pageHead('Settings', 'Changes here last until you refresh, and do not affect the other pages.') + `
<div class="settings"><div class="sections" role="group" aria-label="Settings sections">${Object.keys(SETTINGS).map(s => `<button data-act="section" data-v="${s}" aria-pressed="${s === section}">${s}</button>`).join('')}</div>
${staff ? panel('', 'Staff', 'Roles are for show and do not limit what anyone can do here', dataTable(['Name', 'Email', 'Role'], STAFF.map((p, i) => [`<b>${p.name}</b>`, p.email, `<select class="role" name="role" data-i="${i}" aria-label="Role for ${p.name}">${options(ROLES, p.role)}</select>`])))
    : panel('', section, '', `<form id="settings" novalidate><div class="form">${SETTINGS[section].map(d => renderField(d, d.value)).join('')}</div><button class="btn">Save changes</button></form>${section === 'Booking form' ? '<p><a class="link" href="#/form">Edit the form’s fields</a></p>' : ''}`)}</div>`;
}
actions.section = el => { section = el.dataset.v; refresh(`[data-act=section][data-v="${section}"]`); };
forms.settings = f => {
  const defs = SETTINGS[section], v = readForm(f, defs);
  if (!v) return;
  for (const d of defs) d.value = v[d.name];
  toast(`${section} settings saved.`);
};
changed.role = el => { STAFF[el.dataset.i].role = el.value; toast(`${STAFF[el.dataset.i].name} is now ${el.value}.`); };
