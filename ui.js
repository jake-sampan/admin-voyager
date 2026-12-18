/* Shared pieces. Each returns HTML; anything that came from the data or a form goes through esc(). */
/* Pages add to these; app.js calls them: buttons by data-act, forms by id on submit and on typing, and single fields by name on change */
const actions = {}, forms = {}, live = {}, changed = {};

const $ = (s, el = document) => el.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const icon = n => `<svg class="icon" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const shortMoney = n => n >= 1000 ? `$${+(n / 1000).toFixed(1)}k` : money(n);
const SHORT = { day: 'numeric', month: 'short' };
const date = (iso, opt = { ...SHORT, year: 'numeric' }) => new Date(iso).toLocaleDateString('en-US', { timeZone: 'UTC', ...opt });
const duration = b => { const n = daysBetween(b.depart, b.ret); return n ? `${n} night${n > 1 ? 's' : ''}` : '1 day'; };
const slug = s => s.toLowerCase().replace(/ /g, '-');

const badge = s => `<span class="badge s-${slug(s)}">${esc(s)}</span>`;
const payBadge = p => `<span class="pay ${slug(p)}" style="--p:${PAYMENTS[p] * 100}">${esc(p)}</span>`;
const pageHead = (title, text, action = '') => `<div class="page-head"><div><h1>${title}</h1><p>${text}</p></div>${action}</div>`;
const panel = (cls, title, sub, body, more = '') => `<section class="panel ${cls}"><header><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${more}</header>${body}</section>`;
const createButton = `<button class="btn" data-act="create">${icon('plus')}Create booking</button>`;
const stat = (label, value, note, href) => `<a class="stat" href="${href}"><dl><dt>${label}</dt><dd class="num">${value}</dd></dl><small>${note}</small></a>`;
const emptyState = (title, text, action = '') => `<div class="empty"><h2>${title}</h2><p>${text}</p>${action}</div>`;
const options = (list, chosen, any) => (any ? `<option value="">${any}</option>` : '') +
  (chosen && !list.includes(chosen) ? [chosen, ...list] : list).map(o => `<option${o === chosen ? ' selected' : ''}>${esc(o)}</option>`).join('');
/* control is the input, select or textarea, with ATTRS where the shared attributes go */
let fieldCount = 0; // the filters and the booking form share names, so ids are numbered
const field = (name, label, control, cls = '') => {
  const id = `f${++fieldCount}`;
  return `<div class="field ${cls}"><label for="${id}">${label}</label>${control.replace('ATTRS', `id="${id}" name="${name}" aria-describedby="${id}-error"`)}<p class="error" id="${id}-error"></p></div>`;
};
function fieldError(el, text = '') {
  el.setAttribute('aria-invalid', !!text);
  $('.error', el.closest('.field')).textContent = text;
}
const dialogHead = (id, title) => `<div class="dlg-head"><h2 id="${id}-title">${title}</h2><button class="icon-btn" type="button" data-act="close" aria-label="Close">${icon('x')}</button></div>`;

const facts = pairs => `<dl class="facts">${pairs.map(([k, v]) => `<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>`;
const rows = items => `<ul class="rows">${items.join('')}</ul>`;
const row = (title, sub, end) => `<li class="row"><span><b>${esc(title)}</b><small>${sub}</small></span>${end}</li>`;
/* one choice from a few, as buttons */
const segment = (act, items, chosen, label) => `<div class="segment" role="group" aria-label="${label}">${items.map(i => `<button type="button" data-act="${act}" data-v="${esc(i)}" aria-pressed="${i === chosen}">${esc(i)}</button>`).join('')}</div>`;
const hbars = pairs => { const most = Math.max(1, ...pairs.map(p => p[1])); return `<ul class="hbars num">${pairs.map(([k, n]) => `<li><span>${esc(k)}</span><span><i style="--v:${n / most * 100}%"></i></span><b>${n}</b></li>`).join('')}</ul>`; };
const notesSection = (id, notes, title) => `<div class="sec"><h3>${title}</h3><ul class="notes">${notes.map(n => `<li>${esc(n.text)}<small>${date(n.at)}</small></li>`).join('')}</ul>
<form id="note" data-id="${esc(id)}">${field('note', 'Add a note', '<textarea ATTRS></textarea>')}<button class="btn outline">Add note</button></form></div>`;
const countLine = (n, total, what, on) => `<div class="count"><span role="status">${n} of ${total} ${what}</span>${on ? '<button class="link" type="button" data-act="clear">Clear filters</button>' : ''}</div>`;

/* heads name the columns; a head of '' has no label on a phone. Each row is a list of cells, already HTML */
const dataTable = (heads, list) => `<table class="table num"><thead><tr>${heads.map(h => `<th scope="col">${h}</th>`).join('')}</tr></thead><tbody>${list.map(cells => `<tr>${cells.map((c, i) => `<td${i && heads[i] !== 'Edit' ? ` data-l="${heads[i]}"` : ''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
const bookingTable = (list, edit) => dataTable(['Reference', 'Guest', 'Yacht and charter', 'Departure', 'Duration', 'Guests', 'Status', 'Payment', ...(edit ? ['Edit'] : [])], list.map(b => [
  `<a href="#/bookings/${b.id}">${b.id}</a>`, esc(b.guest), `${esc(b.yacht)}<small>${esc(b.service)}</small>`, date(b.depart), duration(b), b.guests, badge(b.status), payBadge(b.payment),
  ...(edit ? [`<button class="icon-btn" data-act="edit" data-id="${b.id}" aria-label="Edit ${b.id}">${icon('edit')}</button>`] : [])]));

/* Forms described by a list of fields: { name, label, type, options, required, min, max, whole, wide }.
   type is an input type, or select, textarea, lines (one item per line), check, image or gallery (from the media library) */
function renderField(d, v = '') {
  const cls = d.wide ? 'wide' : '', label = d.label + (d.required || d.type === 'number' || d.type === 'select' || d.type === 'image' || d.type === 'check' ? '' : ' (optional)');
  const list = typeof d.options === 'function' ? d.options() : d.options;
  if (d.type === 'check') return `<div class="field check ${cls}"><label><input type="checkbox" name="${d.name}"${v ? ' checked' : ''}><span>${esc(d.label)}</span></label><p class="error"></p></div>`;
  if (d.type === 'gallery') return `<fieldset class="field wide"><legend>${label}</legend><div class="thumbs">${MEDIA.map(m => `<label><input type="checkbox" name="${d.name}" value="${m.file}"${v.includes(m.file) ? ' checked' : ''}><img src="assets/${m.file}" alt="${m.file}" loading="lazy"></label>`).join('')}</div></fieldset>`;
  return field(d.name, esc(label),
    d.type === 'select' ? `<select ATTRS>${options(list, v, d.any)}</select>` :
    d.type === 'image' ? `<select ATTRS>${options(MEDIA.map(m => m.file), v)}</select><img class="picked" src="assets/${v || MEDIA[0].file}" alt="">` :
    d.type === 'textarea' || d.type === 'lines' ? `<textarea ATTRS>${esc(d.type === 'lines' ? [...v].join('\n') : v)}</textarea>` :
    `<input ATTRS type="${d.type || 'text'}" value="${esc(v)}" autocomplete="off"${d.type === 'number' ? ' step="any"' : ''}>`, cls);
}
changed.image = el => { $('.picked', el.parentElement).src = 'assets/' + el.value; };
/* the form's values, or nothing after showing what is wrong. extra(values) may return more errors */
function readForm(f, defs, extra) {
  const v = {};
  for (const d of defs) {
    const el = f.elements[d.name];
    v[d.name] = d.type === 'gallery' ? new FormData(f).getAll(d.name) : d.type === 'check' ? el.checked : d.type === 'number' ? (el.value === '' ? NaN : Number(el.value)) :
      d.type === 'lines' ? el.value.split('\n').map(x => x.trim()).filter(Boolean) : el.value.trim();
  }
  return showErrors(f, { ...validateFields(defs, v), ...extra?.(v) }) ? undefined : v;
}
function showErrors(f, errors) {
  for (const el of f.elements) if (el.name && el.closest('.field')?.querySelector('.error')) fieldError(el, errors[el.name]);
  const bad = $('[aria-invalid=true]', f);
  bad?.focus();
  return !!bad;
}

/* a column for each month of the demo year, starting at month number from, with the same numbers in a list underneath */
function monthChart(values, fmt, from = 0) {
  values = values.slice(from);
  const names = values.map((_, i) => date(`2026-${String(from + i + 1).padStart(2, '0')}-01`, { month: 'short' }));
  const max = Math.max(...values, 1), p = 10 ** Math.floor(Math.log10(max)), top = [2, 4, 6, 8, 10].find(k => k * p >= max) * p;
  return `<div class="chart" style="--n:${values.length}"><div aria-hidden="true"><div class="bars">
${[1, .5].map(t => `<div class="tick" style="top:${(1 - t) * 100}%"><span>${fmt(top * t)}</span></div>`).join('')}
${values.map((v, i) => `<div class="col" style="--v:${v / top * 100}%" data-tip="${names[i]}: ${fmt(v)}"><i></i></div>`).join('')}
</div><div class="months">${names.map(n => `<span>${n[0]}</span>`).join('')}</div></div>
<details><summary>Show the numbers</summary><ul class="num">${values.map((v, i) => `<li><span>${names[i]}</span><b>${fmt(v)}</b></li>`).join('')}</ul></details></div>`;
}

function openModal(html, focus) {
  const m = $('#modal');
  document.body.append($('#toast')); // it may be inside the dialog whose contents are about to be replaced
  m.innerHTML = html;
  if (!m.open) m.showModal();
  if (focus) $(focus, m).focus();
}

let toastTimer;
function toast(text, note = 'Demo only. Changes are not saved to a live system.') {
  const t = $('#toast');
  // everything outside an open dialog is inert, so the message has to live in the dialog on top
  ([...document.querySelectorAll('dialog[open]')].pop() || document.body).append(t);
  t.innerHTML = `${esc(text)}<small>${note}</small>`;
  t.showPopover();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.matches(':popover-open') && t.hidePopover(), 4500);
}

function confirmDialog(title, text, yes, no) {
  const d = $('#confirm');
  d.returnValue = '';
  d.innerHTML = `<h2 id="confirm-title">${title}</h2><p>${text}</p><form method="dialog"><button class="btn outline" value="">${no}</button><button class="btn danger" value="yes">${yes}</button></form>`;
  d.showModal();
  return new Promise(done => d.addEventListener('close', () => done(d.returnValue === 'yes'), { once: true }));
}
