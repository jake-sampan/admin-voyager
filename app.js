/* Routing (#/page, or #/page/ID to open a record in the drawer) and the handlers every page shares. */
const drawer = $('#drawer'), narrow = matchMedia('(max-width:1100px)');
const route = () => { try { return decodeURIComponent(location.hash.slice(2)).split('/'); } catch { return []; } }; // a mistyped address
let shownPage, shownId;

$('#nav').innerHTML = `<ul>${Object.entries(PAGES).map(([k, p]) => `<li><a href="#/${k}">${icon(k)}${p.title}</a></li>`).join('')}</ul>`;

/* a booking opens over any page; inquiries and guests over their own */
function drawerFor(page, id) {
  const booking = findBooking(id), inquiry = page === 'inquiries' && INQUIRIES.find(i => i.id === id), guest = page === 'guests' && guestList(BOOKINGS).find(g => g.id === id);
  return booking ? bookingDetail(booking) : inquiry ? inquiryDetail(inquiry) : guest ? guestDetail(guest) : '';
}

function render() {
  const [name, id] = route(), key = Object.hasOwn(PAGES, name) ? name : 'overview', page = PAGES[key];
  const detail = id ? drawerFor(key, id) : '';
  $('#main').innerHTML = page.render();
  $('#crumb').textContent = page.title;
  document.title = `${page.title} | Voyager admin`;
  for (const a of document.querySelectorAll('#nav a')) a.hash === `#/${key}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
  const news = INQUIRIES.filter(i => i.status === 'New');
  $('#bell-list').innerHTML = news.map(i => `<li>New inquiry from ${esc(i.guest)}</li>`).join('') || '<li>Nothing new</li>';
  $('.unread').hidden = !news.length;
  $('[popovertarget=m-bell]').setAttribute('aria-label', `Notifications, ${news.length} unread`);

  if (detail) {
    document.body.append($('#toast')); // it may be inside the drawer, whose contents are about to be replaced
    drawer.innerHTML = detail;
    if (!drawer.open) drawer.showModal();
    if (shownId !== id) drawer.scrollTop = 0;
  } else if (drawer.open) drawer.close();

  if (shownPage && shownPage !== key) { scrollTo(0, 0); if (!detail) $('#main').focus({ preventScroll: true }); }
  else if (shownId && !detail) [...document.querySelectorAll('#main a')].find(a => a.hash.endsWith('/' + encodeURIComponent(shownId)))?.focus({ preventScroll: true }); // back to the row that opened the drawer
  shownPage = key;
  shownId = detail && id;
}
/* redraw after a change, then put the keyboard back where it was */
function refresh(focus) { render(); if (focus) $(focus)?.focus({ preventScroll: true }); }

function nav(open) {
  if (document.body.classList.contains('nav-open') === open) return;
  document.body.classList.toggle('nav-open', open);
  $('#app').inert = open;
  $('#burger').setAttribute('aria-expanded', open);
  if (open) $('#side [data-act=nav-close]').focus(); else if (narrow.matches) $('#burger').focus();
}

Object.assign(actions, {
  'nav-open': () => nav(true),
  'nav-close': () => nav(false),
  'sign-out': () => toast('Sign out is for show.'),
  close: el => el.closest('dialog').close(),
  clear: () => { for (const f of [filters, inquiryFilter, guestFilter, mediaFilter]) for (const k in f) f[k] = ''; refresh('.filters input'); },
});
forms.search = f => {
  for (const k in filters) filters[k] = '';
  filters.q = f.q.value;
  f.reset();
  if (location.hash === '#/bookings') render(); else location.hash = '#/bookings';
};

document.addEventListener('click', e => {
  const el = e.target.closest('[data-act]');
  if (el) actions[el.dataset.act](el);
  else if (e.target === drawer && e.clientX < drawer.getBoundingClientRect().left) drawer.close(); // the backdrop
});
document.addEventListener('input', e => live[e.target.form?.id]?.(e.target));
document.addEventListener('change', e => changed[e.target.name]?.(e.target));
document.addEventListener('submit', e => {
  if (e.target.getAttribute('method') === 'dialog') return;
  e.preventDefault();
  forms[e.target.id]?.(e.target);
});

drawer.addEventListener('close', () => { const [page, id] = route(); if (id) location.hash = `#/${page}`; });
addEventListener('hashchange', () => {
  for (const p of document.querySelectorAll('.pop:popover-open')) p.hidePopover();
  if ($('#modal').open) $('#modal').close();
  nav(false);
  render();
});
addEventListener('keydown', e => { if (e.key === 'Escape') nav(false); });
narrow.addEventListener('change', () => nav(false));
render();
