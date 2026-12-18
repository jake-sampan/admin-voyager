/* Calendar: the month and the week share one drawing; a week is a month with a single, roomier row. */
const cal = { view: 'Month', at: TODAY, status: '', yacht: '' };
const weekStart = iso => addDays(iso, -new Date(iso).getUTCDay());
const monthStart = iso => iso.slice(0, 8) + '01';
const nextMonth = iso => monthStart(addDays(monthStart(iso), 31));

function calendarPage() {
  return pageHead('Calendar', 'Every charter by date. Cancelled bookings show only when you choose that status.', createButton) + `
<section class="panel"><form class="filters" id="calendar-filters">
${field('yacht', 'Yacht', `<select ATTRS>${options(names(YACHTS), cal.yacht, 'Any yacht')}</select>`)}
${field('status', 'Booking status', `<select ATTRS>${options(STATUSES, cal.status, 'Any status')}</select>`)}
</form><div id="results">${calendarResults()}</div></section>`;
}

function calendarResults() {
  const month = cal.view === 'Month';
  const from = month ? monthStart(cal.at) : weekStart(cal.at), to = month ? addDays(nextMonth(cal.at), -1) : addDays(from, 6);
  const list = BOOKINGS.filter(b => (cal.status ? b.status === cal.status : b.status !== 'Cancelled') && (!cal.yacht || b.yacht === cal.yacht));
  const shownHere = list.filter(b => b.depart <= to && b.ret >= from).sort((a, b) => a.depart.localeCompare(b.depart));
  const weeks = [];
  for (let w = weekStart(from); w <= to; w = addDays(w, 7)) weeks.push(w);

  const bar = ({ b, from, to, lane, starts, ends }) => `<a class="bar s-${slug(b.status)}${starts ? ' starts' : ''}${ends ? ' ends' : ''}" style="grid-column:${from + 1}/${to + 2};grid-row:${lane + 2}" href="#/calendar/${b.id}" title="${esc(b.guest)}, ${esc(b.yacht)}, ${b.status}" aria-label="${esc(b.guest)}, ${esc(b.yacht)}, ${date(b.depart)}, ${duration(b)}, ${b.status}"><span>${esc(b.guest)}</span>${month ? '' : `<small>${esc(b.yacht)}</small><small>${b.status}</small>`}</a>`;
  const week = start => {
    const bars = weekBars(list, start), lanes = Math.max(2, ...bars.map(b => b.lane + 1));
    const days = [...Array(7)].map((_, i) => addDays(start, i));
    return `<div class="week" style="--lanes:${lanes}">${days.map((d, i) => `<div class="day${month && d.slice(0, 7) !== from.slice(0, 7) ? ' out' : ''}${d === TODAY ? ' today' : ''}" style="grid-column:${i + 1}"><time datetime="${d}">${+d.slice(8)}</time></div>`).join('')}${bars.map(bar).join('')}</div>`;
  };

  return `<div class="cal-head"><h2 role="status">${month ? date(from, { month: 'long', year: 'numeric' }) : `${date(from, SHORT)} to ${date(to)}`}</h2>
<div><button class="icon-btn" data-act="cal-move" data-v="-1" aria-label="Previous ${cal.view.toLowerCase()}">${icon('left')}</button><button class="btn outline" data-act="cal-today">Today</button><button class="icon-btn" data-act="cal-move" data-v="1" aria-label="Next ${cal.view.toLowerCase()}">${icon('right')}</button></div>
${segment('cal-view', ['Month', 'Week'], cal.view, 'Calendar view')}</div>
<div class="cal ${cal.view.toLowerCase()}"><div class="dow" aria-hidden="true">${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(d => `<span>${d}</span>`).join('')}</div>${weeks.map(week).join('')}</div>
<ul class="legend" aria-label="Status colors">${STATUSES.filter(s => shownHere.some(b => b.status === s)).map(s => `<li>${badge(s)}</li>`).join('')}</ul>
${shownHere.length ? `<div class="agenda">${rows(shownHere.map(b => `<li><a href="#/calendar/${b.id}"><span><b>${esc(b.guest)}</b><small>${date(b.depart, SHORT)}, ${duration(b)}, ${esc(b.yacht)}</small></span>${badge(b.status)}</a></li>`))}</div>` : `<p class="none">No charters in this ${cal.view.toLowerCase()}.</p>`}`;
}

/* redraws the calendar and keeps the keyboard on the button that was pressed */
function calendarGo(change, button) {
  Object.assign(cal, change);
  $('#results').innerHTML = calendarResults();
  $(button).focus();
}
actions['cal-view'] = el => calendarGo({ view: el.dataset.v }, `[data-act=cal-view][data-v=${el.dataset.v}]`);
actions['cal-today'] = () => calendarGo({ at: TODAY }, '[data-act=cal-today]');
actions['cal-move'] = el => {
  const n = +el.dataset.v, first = monthStart(cal.at);
  calendarGo({ at: cal.view === 'Week' ? addDays(cal.at, 7 * n) : n > 0 ? nextMonth(first) : monthStart(addDays(first, -1)) }, `[data-act=cal-move][data-v="${n}"]`);
};
live['calendar-filters'] = el => { cal[el.name] = el.value; $('#results').innerHTML = calendarResults(); };
