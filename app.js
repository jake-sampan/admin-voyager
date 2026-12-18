/* Routing (#/page and #/bookings/REFERENCE) and everything that answers a click, a change or a form. */
const drawer = $('#drawer'), modal = $('#modal'), narrow = matchMedia('(max-width:1100px)');
const findBooking = id => BOOKINGS.find(b => b.id === id);
const route = () => location.hash.slice(2).split('/');
let shown;

$('#nav').innerHTML = `<ul>${Object.entries(PAGES).map(([k, p]) => `<li><a href="#/${k}">${icon(k)}${p.title}</a></li>`).join('')}</ul>`;
$('#bell-list').innerHTML = INQUIRIES.filter(i => i.status === 'New').map(i => `<li>New inquiry from ${esc(i.guest)}</li>`).join('');

function render() {
  const [name, id] = route(), key = Object.hasOwn(PAGES, name) ? name : 'overview', page = PAGES[key];
  const booking = key === 'bookings' && findBooking(id);
  $('#main').innerHTML = page.render ? page.render() : plannedPage(page);
  $('#crumb').textContent = page.title;
  document.title = `${page.title} | Voyager admin`;
  for (const a of document.querySelectorAll('#nav a')) a.hash === `#/${key}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  if (booking) {
    document.body.append($('#toast')); // it may be inside the drawer, whose contents are about to be replaced
    drawer.innerHTML = bookingDetail(booking);
    if (!drawer.open) drawer.showModal();
  } else if (drawer.open) drawer.close();
  if (shown && shown !== key) { scrollTo(0, 0); if (!booking) $('#main').focus({ preventScroll: true }); }
  shown = key;
}

function nav(open) {
  if (document.body.classList.contains('nav-open') === open) return;
  document.body.classList.toggle('nav-open', open);
  $('#app').inert = open;
  $('#burger').setAttribute('aria-expanded', open);
  if (open) $('#side [data-act=nav-close]').focus(); else if (narrow.matches) $('#burger').focus();
}

const log = (b, text) => b.activity.push({ at: TODAY, text });
const clearFilters = () => { for (const k in filters) filters[k] = ''; };

function openForm(b) {
  document.body.append($('#toast'));
  modal.innerHTML = bookingForm(b);
  modal.showModal();
  $('[name=guest]', modal).focus();
}

const actions = {
  'nav-open': () => nav(true),
  'nav-close': () => nav(false),
  'sign-out': () => toast('Sign out is for show.'),
  close: el => el.closest('dialog').close(),
  clear: () => { clearFilters(); render(); $('#filters [name=q]').focus(); },
  create: () => openForm({ guest: '', email: '', phone: '', yacht: AZ, service: PRIVATE, depart: '', ret: '', guests: 2, destination: SEA, total: 0, payment: 'Unpaid', requests: '' }),
  edit: el => openForm(findBooking(el.dataset.id)),
};
document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el) actions[el.dataset.act](el);
  else if (e.target === drawer && e.clientX < drawer.getBoundingClientRect().left) drawer.close(); // the backdrop
});

document.addEventListener('input', e => {
  if (e.target.form?.id !== 'filters') return;
  filters[e.target.name] = e.target.value;
  $('#results').innerHTML = bookingResults();
});

document.addEventListener('change', async e => {
  if (e.target.name !== 'setstatus') return;
  const b = findBooking(e.target.dataset.id), status = e.target.value;
  if (status === 'Cancelled' && !await confirmDialog(`Cancel ${b.id}?`, `${esc(b.guest)}’s charter will be marked as cancelled. You can change the status again later.`, 'Cancel booking', 'Keep booking')) {
    e.target.value = b.status;
    return;
  }
  b.status = status;
  log(b, `Status changed to ${status}`);
  render();
  $('[name=setstatus]').focus();
  toast(`${b.id} is now ${status}.`);
});

document.addEventListener('submit', e => {
  const f = e.target;
  if (f.method === 'dialog') return;
  e.preventDefault();
  if (f.id === 'search') {
    clearFilters();
    filters.q = f.q.value;
    f.reset();
    if (location.hash === '#/bookings') render(); else location.hash = '#/bookings';
  }
  if (f.id === 'note') addNote(f);
  if (f.id === 'booking') saveBooking(f);
});

function addNote(f) {
  const box = f.elements.note, text = box.value.trim(), b = findBooking(f.dataset.id);
  if (!text) {
    fieldError(box, 'Write a note first.');
    return box.focus();
  }
  b.notes.push({ at: TODAY, text });
  log(b, 'Internal note added');
  render();
  $('#note textarea').focus();
  toast('Note added.');
}

function saveBooking(f) {
  const v = Object.fromEntries(new FormData(f));
  v.guests = Number(v.guests);
  v.total = v.total === '' ? NaN : Number(v.total);
  const errors = validateBooking(v);
  for (const el of f.elements) if (el.name) fieldError(el, errors[el.name]);
  if (Object.keys(errors).length) return $('[aria-invalid=true]', f).focus();

  let b = findBooking(f.dataset.id);
  if (b) {
    Object.assign(b, v);
    log(b, 'Details edited');
    modal.close();
    render();
    return toast(`${b.id} updated.`);
  }
  b = { ...v, id: nextRef(BOOKINGS), status: 'New Inquiry', booked: TODAY, notes: [], activity: [] };
  log(b, 'Booking created');
  BOOKINGS.push(b);
  modal.close();
  history.pushState(null, '', `#/bookings/${b.id}`); // no hashchange event, so the drawer is open before the toast looks for it
  render();
  toast(`${b.id} created.`);
}

drawer.addEventListener('close', () => { if (route()[1]) location.hash = '#/bookings'; });
addEventListener('hashchange', () => {
  for (const p of document.querySelectorAll('.pop:popover-open')) p.hidePopover();
  nav(false);
  render();
});
addEventListener('keydown', e => { if (e.key === 'Escape') nav(false); });
narrow.addEventListener('change', () => nav(false));
render();
