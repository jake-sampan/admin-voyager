/* Shared pieces. Each returns HTML; anything that came from the data or a form goes through esc(). */
const $ = (s, el = document) => el.querySelector(s);
const esc = v => String(v).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const icon = n => `<svg class="icon" aria-hidden="true"><use href="#i-${n}"/></svg>`;
const money = n => '$' + Math.round(n).toLocaleString('en-US');
const SHORT = { day: 'numeric', month: 'short' };
const date = (iso, opt = { ...SHORT, year: 'numeric' }) => new Date(iso).toLocaleDateString('en-US', { timeZone: 'UTC', ...opt });
const duration = b => { const n = daysBetween(b.depart, b.ret); return n ? `${n} night${n > 1 ? 's' : ''}` : '1 day'; };
const slug = s => s.toLowerCase().replace(/ /g, '-');

const badge = s => `<span class="badge s-${slug(s)}">${esc(s)}</span>`;
const payBadge = p => `<span class="pay ${slug(p)}" style="--p:${PAYMENTS[p] * 100}">${esc(p)}</span>`;
const pageHead = (title, text, action = '') => `<div class="page-head"><div><h1>${title}</h1><p>${text}</p></div>${action}</div>`;
const panel = (cls, title, sub, body, more = '') => `<section class="panel ${cls}"><header><div><h2>${title}</h2>${sub ? `<p>${sub}</p>` : ''}</div>${more}</header>${body}</section>`;
const stat = (label, value, note, href) => `<a class="stat" href="${href}"><dl><dt>${label}</dt><dd class="num">${value}</dd></dl><small>${note}</small></a>`;
const emptyState = (title, text, action = '') => `<div class="empty"><h2>${title}</h2><p>${text}</p>${action}</div>`;
const options = (list, chosen, any) => (any ? `<option value="">${any}</option>` : '') + list.map(o => `<option${o === chosen ? ' selected' : ''}>${esc(o)}</option>`).join('');
/* control is the input, select or textarea, with ATTRS where the shared attributes go */
let fieldCount = 0; // the filters and the booking form share names, so ids are numbered
const field = (name, label, control, cls = '') => {
  const id = `f${++fieldCount}`;
  return `<div class="field ${cls}"><label for="${id}">${label}</label>${control.replace('ATTRS', `id="${id}" name="${name}" aria-describedby="${id}-error"`)}<p class="error" id="${id}-error"></p></div>`;
};
function fieldError(el, text = '') {
  el.setAttribute('aria-invalid', !!text);
  $('.error', el.parentElement).textContent = text;
}
const dialogHead = (id, title) => `<div class="dlg-head"><h2 id="${id}-title">${title}</h2><button class="icon-btn" type="button" data-act="close" aria-label="Close">${icon('x')}</button></div>`;

const bookingTable = (list, actions) => `<table class="table"><thead><tr>${['Reference', 'Guest', 'Yacht and charter', 'Departure', 'Duration', 'Guests', 'Status', 'Payment'].map(h => `<th scope="col">${h}</th>`).join('')}${actions ? '<th scope="col">Edit</th>' : ''}</tr></thead><tbody>${list.map(b => `<tr>
<td><a class="num" href="#/bookings/${b.id}">${b.id}</a></td>
<td data-l="Guest">${esc(b.guest)}</td>
<td data-l="Yacht and charter">${esc(b.yacht)}<small>${esc(b.service)}</small></td>
<td data-l="Departure" class="num">${date(b.depart)}</td>
<td data-l="Duration">${duration(b)}</td>
<td data-l="Guests" class="num">${b.guests}</td>
<td data-l="Status">${badge(b.status)}</td>
<td data-l="Payment">${payBadge(b.payment)}</td>
${actions ? `<td><button class="icon-btn" data-act="edit" data-id="${b.id}" aria-label="Edit ${b.id}">${icon('edit')}</button></td>` : ''}</tr>`).join('')}</tbody></table>`;

/* twelve monthly columns, with the same numbers in a list underneath */
function monthChart(values, fmt) {
  const names = values.map((_, i) => date(`2026-${String(i + 1).padStart(2, '0')}-01`, { month: 'short' }));
  const max = Math.max(...values, 1), p = 10 ** Math.floor(Math.log10(max)), top = [2, 4, 6, 8, 10].find(k => k * p >= max) * p;
  return `<div class="chart"><div aria-hidden="true"><div class="bars">
${[1, .5].map(t => `<div class="tick" style="top:${(1 - t) * 100}%"><span>${fmt(top * t)}</span></div>`).join('')}
${values.map((v, i) => `<div class="col" style="--v:${v / top * 100}%" data-tip="${names[i]}: ${fmt(v)}"><i></i></div>`).join('')}
</div><div class="months">${names.map(n => `<span>${n[0]}</span>`).join('')}</div></div>
<details><summary>Show the numbers</summary><ul class="num">${values.map((v, i) => `<li><span>${names[i]}</span><b>${fmt(v)}</b></li>`).join('')}</ul></details></div>`;
}

let toastTimer;
function toast(text) {
  const t = $('#toast');
  // everything outside an open dialog is inert, so the message has to live in the dialog on top
  ([...document.querySelectorAll('dialog[open]')].pop() || document.body).append(t);
  t.innerHTML = `${esc(text)}<small>Demo only. Changes are not saved to a live system.</small>`;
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
