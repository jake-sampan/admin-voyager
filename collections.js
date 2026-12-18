/* Yachts, charter services, destinations and events. Each is a list of records plus the fields that edit them,
   so one page, one form and one delete serve all four. ref names the fields elsewhere that hold a record's name.
   site is the public page that shows them, and fields marked staff are not shown there. */
const PUBLISHED = ['Published', 'Draft'];
const isPast = e => e.date < TODAY;
const tagList = list => `<ul class="tags">${list.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`;
const priceFrom = r => `<span>From <b>${money(r.price)}</b></span>`;

/* what the bookings say about a yacht today */
function yachtAvailability(name) {
  const mine = BOOKINGS.filter(b => b.yacht === name && ['Confirmed', 'In Progress'].includes(b.status)).sort((a, b) => a.depart.localeCompare(b.depart));
  const now = mine.find(b => b.depart <= TODAY && b.ret >= TODAY), next = mine.find(b => b.depart > TODAY);
  return now ? `On charter until ${date(now.ret, SHORT)}` : next ? `Free until ${date(next.depart, SHORT)}` : 'Free, nothing confirmed';
}

const COLLECTIONS = {
  yachts: {
    title: 'Yachts', one: 'yacht', list: YACHTS, ref: 'yacht', site: 'yacht.html', tabs: ['All', ...PUBLISHED], intro: 'The yachts guests can charter.',
    card: r => `<p>${esc(r.type)}. ${yachtAvailability(r.name)}.</p><dl class="specs">${[['Day guests', r.capacity], ['Overnight', r.sleeps], ['Length', `${r.feet} ft`], ['Cabins', r.cabins]].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')}</dl>`,
    foot: priceFrom,
    fields: [
      { name: 'name', label: 'Yacht name', required: true, wide: true },
      { name: 'headline', label: 'Headline', wide: true },
      { name: 'description', label: 'Description', type: 'textarea', wide: true },
      { name: 'status', label: 'Status', type: 'select', options: PUBLISHED },
      { name: 'feet', label: 'Length in feet', type: 'number', min: 1 },
      { name: 'capacity', label: 'Day guests', type: 'number', min: 1, whole: true },
      { name: 'sleeps', label: 'Overnight guests', type: 'number', whole: true },
      { name: 'cabins', label: 'Staterooms', type: 'number', whole: true },
      { name: 'amenities', label: 'Amenities, one per line', type: 'lines' },
      { name: 'image', label: 'Featured image (Voyager’s page shows her deck tour instead)', type: 'image', wide: true },
      { name: 'type', label: 'Type', type: 'select', options: ['Motor yacht', 'Express yacht', 'Sailing yacht', 'Catamaran'], staff: true },
      { name: 'price', label: 'Starting price in USD', type: 'number', staff: true },
      { name: 'availability', label: 'Availability notes', type: 'textarea', wide: true, staff: true },
      { name: 'gallery', label: 'Gallery', type: 'gallery', staff: true },
    ],
  },
  services: {
    title: 'Charter services', one: 'service', list: SERVICES, ref: 'service', site: 'experiences.html', tabs: ['All', ...PUBLISHED], wide: true, intro: 'The kinds of trip guests can choose.',
    card: r => `<p>${esc(r.description)}</p>${tagList(r.features)}`,
    foot: r => `<span>${esc(r.duration)}</span><span>Up to ${r.capacity} guests</span>${priceFrom(r)}`,
    fields: [
      { name: 'name', label: 'Title', required: true, wide: true },
      { name: 'description', label: 'Description', type: 'textarea', wide: true },
      { name: 'duration', label: 'Duration', type: 'select', options: ['Half day', 'Half day or full day', 'Full day', 'Several days or weeks'] },
      { name: 'capacity', label: 'Guests, up to', type: 'number', min: 1, whole: true },
      { name: 'status', label: 'Status', type: 'select', options: PUBLISHED, wide: true },
      { name: 'image', label: 'Image', type: 'image', wide: true },
      { name: 'price', label: 'Starting price in USD', type: 'number', staff: true },
      { name: 'features', label: 'Features, one per line', type: 'lines', staff: true },
    ],
  },
  destinations: {
    title: 'Destinations', one: 'destination', list: DESTINATIONS, ref: 'destination', site: 'destinations.html', tabs: ['All', ...PUBLISHED], intro: 'The places featured on the public website.',
    above: destinationMap,
    card: r => `<p>${esc(r.region)}</p><p>${esc(r.description)}</p>${tagList(r.highlights.map(h => h.split(':')[0]))}`,
    foot: () => '',
    fields: [
      { name: 'name', label: 'Destination name', required: true, wide: true },
      { name: 'short', label: 'Short name for the route line' },
      { name: 'region', label: 'Region, which groups the menu', required: true },
      { name: 'time', label: 'Time to allow', required: true },
      { name: 'status', label: 'Status', type: 'select', options: PUBLISHED },
      { name: 'description', label: 'Short description', type: 'textarea', wide: true },
      { name: 'highlights', label: 'Highlights, one per line, as Place: what to do there', type: 'lines', wide: true },
      { name: 'lat', label: 'Latitude, which sets the order', type: 'number', min: 46, max: 60 },
      { name: 'image', label: 'Featured image', type: 'image', wide: true },
      { name: 'lon', label: 'Longitude for the map preview', type: 'number', min: -138, max: -121, staff: true },
      { name: 'itinerary', label: 'Itinerary notes', type: 'textarea', staff: true },
      { name: 'gallery', label: 'Gallery', type: 'gallery', staff: true },
    ],
  },
  events: {
    title: 'Events', one: 'event', list: EVENTS, site: 'experiences.html#year', tabs: ['Upcoming', 'Past', 'All'], wide: true, intro: 'Seasonal cruises, private celebrations and evenings on the water.',
    sort: (a, b) => a.date.localeCompare(b.date),
    label: r => r.status === 'Draft' ? 'Draft' : isPast(r) ? 'Past' : r.spaces,
    card: r => `<p><b>${date(r.date, { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}, ${clock(r.time)}</b>, ${esc(r.location)}</p><p>${esc(r.description)}</p>`,
    foot: r => `<span>${esc(r.type)}</span><span>Up to ${r.capacity} guests</span>${r.related ? `<span>${esc(r.related)}</span>` : ''}`,
    fields: [
      { name: 'name', label: 'Event name', required: true, wide: true },
      { name: 'description', label: 'Description', type: 'textarea', wide: true },
      { name: 'when', label: 'When, as guests read it', required: true },
      { name: 'date', label: 'Planned date, which sets the order', type: 'date', required: true },
      { name: 'status', label: 'Status', type: 'select', options: PUBLISHED },
      { name: 'spaces', label: 'Availability', type: 'select', options: ['Open', 'Full', 'Cancelled'] },
      { name: 'image', label: 'Featured image (homepage)', type: 'image', wide: true },
      { name: 'type', label: 'Type', type: 'select', options: ['Seasonal', 'Sunset experience', 'Private celebration'], staff: true },
      { name: 'time', label: 'Start time', type: 'time', required: true, staff: true },
      { name: 'location', label: 'Location', required: true, staff: true },
      { name: 'capacity', label: 'Guest capacity', type: 'number', min: 1, whole: true, staff: true },
      { name: 'related', label: 'Related yacht or service', type: 'select', any: 'None', options: () => [...names(YACHTS), ...names(SERVICES)], wide: true, staff: true },
    ],
  },
};
const collectionView = {}; // each page's search and tab
for (const [key, c] of Object.entries(COLLECTIONS)) collectionView[key] = { q: '', tab: c.tabs[0] };

/* The public site is served from the same address, so it can read what is saved here and show it.
   shortcut: edits stay in this browser; a shared database is needed before other visitors can see them. */
const PUBLIC_SITE = '../voyager/', CONTENT = 'voyager-content';
function saveContent() {
  try {
    localStorage.setItem(CONTENT, JSON.stringify(Object.fromEntries(Object.entries(COLLECTIONS).map(([key, c]) => [key, c.list]))));
    return true;
  } catch { return false; } // private windows can refuse storage
}
const savedToast = (text, note) => toast(text, saveContent() ? note : 'This browser blocked saving, so the public site will not show it.');
try {
  const saved = JSON.parse(localStorage.getItem(CONTENT));
  if (saved) for (const [key, c] of Object.entries(COLLECTIONS)) {
    for (const r of saved[key]) { const was = c.list.find(x => x.id === r.id); if (was && was.name !== r.name) renameEverywhere(c, was.name, r.name); }
    c.list.splice(0, c.list.length, ...saved[key]);
  }
} catch { localStorage.removeItem(CONTENT); } // unreadable, so start from the original content
actions['content-reset'] = async () => {
  if (!await confirmDialog('Restore the original content?', 'Every change to yachts, services, destinations and events in this browser will be lost.', 'Restore original', 'Keep my changes')) return;
  localStorage.removeItem(CONTENT);
  location.reload();
};

function clock(t) { return new Date(`2026-01-01T${t}Z`).toLocaleTimeString('en-US', { timeZone: 'UTC', hour: 'numeric', minute: '2-digit' }); }

function collectionPage(key) {
  const c = COLLECTIONS[key];
  return pageHead(c.title, `${c.intro} <a class="link" href="${PUBLIC_SITE}${c.site}" target="_blank">See them on the public site</a>`, `<button class="btn" data-act="item" data-key="${key}">${icon('plus')}Add ${c.one}</button>`) + `
${c.above ? `<div id="above">${c.above()}</div>` : ''}
<form class="tools" id="collection" data-key="${key}">${field('q', 'Search', `<input ATTRS type="search" value="${esc(collectionView[key].q)}" autocomplete="off">`)}${segment('item-tab', c.tabs, collectionView[key].tab, 'Show')}</form>
<div id="results">${collectionResults(key)}</div>`;
}
function collectionResults(key) {
  const c = COLLECTIONS[key], { q, tab } = collectionView[key];
  const list = c.list.filter(r => matches(q, r.name, r.description) && (tab === 'All' || (key === 'events' ? isPast(r) === (tab === 'Past') : r.status === tab)));
  if (c.sort) list.sort(c.sort);
  if (!list.length) return `<div class="panel">${emptyState(`No ${c.title.toLowerCase()} here`, 'Try another search or tab, or add one.')}</div>`;
  return `<ul class="cards${c.wide ? ' wide' : ''}">${list.map(r => `<li class="panel card"><img src="assets/${r.image}" alt="" loading="lazy"><div>
<header><h2>${esc(r.name)}</h2>${badge(c.label ? c.label(r) : r.status)}</header>${c.card(r)}
<footer>${c.foot(r)}<button class="btn outline" data-act="item" data-key="${key}" data-id="${r.id}" aria-label="Edit ${esc(r.name)}">${icon('edit')}Edit</button></footer></div></li>`).join('')}</ul>`;
}
live.collection = el => {
  const key = el.form.dataset.key;
  collectionView[key].q = el.value;
  $('#results').innerHTML = collectionResults(key);
};
forms.collection = () => {}; // Enter in the search box
actions['item-tab'] = el => {
  collectionView[el.form.dataset.key].tab = el.dataset.v;
  refresh(`[data-act=item-tab][data-v="${el.dataset.v}"]`);
};

/* a chart in the style of the public site's route pages: latitude lines and a dot at each real position */
function destinationMap() {
  const x = d => (d.lon + 138) * 22 + 40, y = d => (60 - d.lat) * 30 + 20;
  const label = d => { // to the left when another dot sits close by on the right
    const left = DESTINATIONS.some(o => o !== d && o.lon > d.lon && Math.abs(o.lat - d.lat) < .8);
    return `<text x="${x(d) + (left ? -13 : 13)}" y="${y(d) + 5}" text-anchor="${left ? 'end' : 'start'}">${esc(d.short || d.name)}</text>`;
  };
  const route = [...DESTINATIONS].sort((a, b) => a.lat - b.lat);
  return `<section class="panel map"><div><h2>Map preview</h2><p>Each destination at its real position, south to north. An interactive map can replace this one later.</p></div>
<svg viewBox="0 0 700 420" role="img" aria-label="Chart of ${DESTINATIONS.length} destinations, from ${esc(route[0]?.name ?? 'none')} north to ${esc(route.at(-1)?.name ?? 'none')}">
${[48, 50, 52, 54, 56, 58].map(l => `<path class="lat" d="M40 ${(60 - l) * 30 + 20}H700"/><text class="deg" x="0" y="${(60 - l) * 30 + 24}">${l}°</text>`).join('')}
<path class="route" d="M${route.map(d => `${x(d)} ${y(d)}`).join('L') || '0 0'}"/>
${DESTINATIONS.map(d => `<circle class="${slug(d.status)}" cx="${x(d)}" cy="${y(d)}" r="6"/>${label(d)}`).join('')}</svg></section>`;
}

/* add or edit */
actions.item = el => {
  const { key, id } = el.dataset, c = COLLECTIONS[key], r = c.list.find(x => x.id === id);
  const fields = staff => c.fields.filter(d => !!d.staff === staff).map(d => renderField(d, r ? r[d.name] : d.type === 'number' ? d.min ?? 0 : d.options === PUBLISHED ? 'Draft' : '')).join('');
  openModal(`<form id="item" data-key="${key}" data-id="${id || ''}" novalidate>${dialogHead('modal', r ? `Edit ${esc(r.name)}` : `Add ${c.one}`)}
<div class="form"><h3 class="wide">On the public site</h3>${fields(false)}<h3 class="wide">For staff only</h3>${fields(true)}</div>
<div class="dlg-foot">${r ? `<button class="btn outline delete" type="button" data-act="item-delete" data-key="${key}" data-id="${id}">Delete</button>` : ''}<button class="btn outline" type="button" data-act="close">Cancel</button><button class="btn">${r ? 'Save changes' : `Add ${c.one}`}</button></div></form>`, '[name=name]');
};
forms.item = f => {
  const { key, id } = f.dataset, c = COLLECTIONS[key], r = c.list.find(x => x.id === id);
  const v = readForm(f, c.fields, v => c.list.some(x => x !== r && x.name.toLowerCase() === v.name.toLowerCase()) ? { name: `Another ${c.one} already has this name.` } : {});
  if (!v) return;
  if (r) {
    renameEverywhere(c, r.name, v.name);
    // the menu and homepage word some records their own way, so they need to know which fields staff have changed
    const edited = Object.keys(v).filter(k => String(v[k]) !== String(r[k]));
    Object.assign(r, v, { edited: [...new Set([...(r.edited || []), ...edited])] });
  } else { c.list.push({ ...v, id: `added-${Date.now().toString(36)}` }); Object.assign(collectionView[key], { q: '', tab: 'All' }); }
  $('#modal').close();
  if (location.hash !== `#/${key}`) history.pushState(null, '', `#/${key}`);
  refresh();
  savedToast(r ? `${v.name} updated.` : `${v.name} added.`, v.status === 'Draft' ? 'Saved as a draft, so the public site does not show it.' : 'Saved. The public site shows it in this browser only.');
};
/* bookings, inquiries and events hold names, so a new name has to reach them */
function renameEverywhere(c, from, to) {
  for (const r of [...BOOKINGS, ...INQUIRIES]) if (c.ref && r[c.ref] === from) r[c.ref] = to;
  for (const e of EVENTS) if (c.ref && e.related === from) e.related = to;
}
actions['item-delete'] = async el => {
  const { key, id } = el.dataset, c = COLLECTIONS[key], r = c.list.find(x => x.id === id);
  const used = c.ref ? BOOKINGS.filter(b => b[c.ref] === r.name).length : 0;
  if (!await confirmDialog(`Delete ${esc(r.name)}?`, `${used ? `${used} booking${used > 1 ? 's' : ''} will keep the name. ` : ''}It also leaves the public site in this browser. ${r.id.startsWith('added-') ? 'You cannot undo this.' : 'Restoring the original content from the help menu brings it back.'}`, `Delete ${c.one}`, `Keep ${c.one}`)) return;
  c.list.splice(c.list.indexOf(r), 1);
  $('#modal').close();
  refresh('[data-act=item]');
  savedToast(`${r.name} deleted.`, 'Removed from the public site in this browser only.');
};
