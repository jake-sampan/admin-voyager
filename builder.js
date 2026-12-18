/* Booking form builder: the fields on offer, the form as it stands, and the settings of the chosen field. */
const FORM_FIELDS = {
  name: { label: 'Full name' },
  email: { label: 'Email address', type: 'email' },
  phone: { label: 'Phone number', type: 'tel' },
  yacht: { label: 'Preferred yacht', type: 'select', options: () => names(YACHTS) },
  service: { label: 'Charter service', type: 'select', options: () => names(SERVICES) },
  depart: { label: 'Preferred departure date', type: 'date' },
  ret: { label: 'Return date', type: 'date' },
  guests: { label: 'Number of guests', type: 'number', min: 1, whole: true },
  destination: { label: 'Preferred destination', type: 'select', options: () => names(DESTINATIONS) },
  requests: { label: 'Special requests', type: 'textarea' },
  terms: { label: 'I agree to the terms and conditions', type: 'check' },
};
const SHORTCODE = '[voyager_booking_form]';
const form = ['name', 'email', 'phone', 'yacht', 'depart', 'guests', 'requests', 'terms'].map(key => ({ key, label: FORM_FIELDS[key].label, required: !['phone', 'yacht', 'requests'].includes(key) }));
const builder = { chosen: 'name', state: 'Published' };
const labelOf = x => x.label.trim() || FORM_FIELDS[x.key].label;

function builderPage() {
  const x = form.find(f => f.key === builder.chosen), unused = Object.keys(FORM_FIELDS).filter(k => !form.some(f => f.key === k));
  return pageHead('Booking form builder', 'Set up the booking form for the public website.', `<div class="buttons"><button class="btn outline" data-act="form-preview">Preview</button><button class="btn outline" data-act="form-save" data-v="Draft saved">Save draft</button><button class="btn" data-act="form-save" data-v="Published">Publish</button></div>`) + `
<div class="builder">
${panel('', 'Add a field', '', unused.length ? `<ul class="palette">${unused.map(k => `<li><button class="btn outline" data-act="form-add" data-v="${k}">${icon('plus')}${FORM_FIELDS[k].label}</button></li>`).join('')}</ul>` : '<p>Every field is on the form.</p>')}
${panel('', 'Your form', 'Choose a field to change it', form.length ? `<ol class="canvas">${form.map(canvasField).join('')}</ol>` : emptyState('The form is empty', 'Add a field to start.'), `<span id="form-state">${badge(builder.state)}</span>`)}
${panel('', 'Field settings', '', x ? `<form id="field-settings">${renderField({ name: 'label', label: 'Label', required: true }, x.label)}${renderField({ name: 'required', label: 'Guests must fill this in', type: 'check' }, x.required)}<button class="btn outline delete" type="button" data-act="form-remove">Remove field</button></form>` : '<p>Choose a field on the form to change its label or make it required.</p>')}
</div>
${panel('', 'Put it on the website', '', `<div class="shortcode"><code>${SHORTCODE}</code><button class="btn outline" data-act="form-copy">Copy shortcode</button></div><p>Later, this shortcode will go into an Elementor page on the public website. In this demo it is only an example and does not show a live form.</p>`)}`;
}
function canvasField(x, i) {
  const type = FORM_FIELDS[x.key].type, label = esc(labelOf(x));
  return `<li${x.key === builder.chosen ? ' class="chosen"' : ''}><button class="choose" data-act="form-choose" data-v="${x.key}" aria-pressed="${x.key === builder.chosen}"><span>${label}${x.required ? ' <em>Required</em>' : ''}</span><i class="${type || 'text'}"></i></button>
<button class="icon-btn" data-act="form-move" data-v="${x.key}" data-by="-1" aria-label="Move ${label} up"${i ? '' : ' disabled'}>${icon('up')}</button><button class="icon-btn" data-act="form-move" data-v="${x.key}" data-by="1" aria-label="Move ${label} down"${i < form.length - 1 ? '' : ' disabled'}>${icon('down')}</button></li>`;
}
function formEdited(focus) { builder.state = 'Unpublished changes'; refresh(focus); }

actions['form-choose'] = el => { builder.chosen = el.dataset.v; refresh(`[data-act=form-choose][data-v=${el.dataset.v}]`); };
actions['form-add'] = el => {
  const key = el.dataset.v;
  form.push({ key, label: FORM_FIELDS[key].label, required: false });
  builder.chosen = key;
  formEdited('#field-settings [name=label]');
};
actions['form-move'] = el => {
  const key = el.dataset.v, by = +el.dataset.by, i = form.findIndex(x => x.key === key);
  form.splice(i + by, 0, ...form.splice(i, 1));
  const button = n => `[data-act=form-move][data-v=${key}][data-by="${n}"]:enabled`;
  formEdited(`${button(by)}`);
  if (!document.activeElement.matches(button(by))) $(button(-by)).focus(); // it reached the end, so the other arrow takes over
};
actions['form-remove'] = async () => {
  const x = form.find(f => f.key === builder.chosen);
  if (!await confirmDialog(`Remove ${esc(labelOf(x))}?`, 'You can add the field again, but its label goes back to the original.', 'Remove field', 'Keep field')) return;
  form.splice(form.indexOf(x), 1);
  builder.chosen = '';
  formEdited('[data-act=form-choose]');
};
live['field-settings'] = el => {
  const i = form.findIndex(f => f.key === builder.chosen), x = form[i];
  x[el.name] = el.type === 'checkbox' ? el.checked : el.value;
  if (el.name === 'label') fieldError(el, el.value.trim() ? '' : `Empty, so the form shows “${FORM_FIELDS[x.key].label}”.`);
  builder.state = 'Unpublished changes';
  $('#form-state').innerHTML = badge(builder.state);
  $('.canvas').children[i].outerHTML = canvasField(x, i); // only this field, so typing is not interrupted
};
forms['field-settings'] = () => {};

actions['form-save'] = el => {
  const publish = el.dataset.v === 'Published';
  if (publish && !form.length) return toast('Add at least one field before publishing.');
  builder.state = el.dataset.v;
  refresh(`[data-act=form-save][data-v="${el.dataset.v}"]`);
  toast(publish ? 'Form marked as published.' : 'Draft saved.');
};
actions['form-copy'] = () => navigator.clipboard.writeText(SHORTCODE).then(() => toast('Shortcode copied.'), () => toast('Your browser blocked copying. Select the shortcode and copy it instead.'));

const previewFields = () => form.map(x => ({ any: 'Choose one', ...FORM_FIELDS[x.key], name: x.key, label: labelOf(x), required: x.required, wide: true }));
actions['form-preview'] = () => openModal(`<form id="form-try" novalidate>${dialogHead('modal', 'Form preview')}<div class="form">${previewFields().map(d => renderField(d, d.type === 'number' ? 2 : '')).join('') || '<p class="wide">The form has no fields yet.</p>'}</div>
<div class="dlg-foot"><button class="btn outline" type="button" data-act="close">Close preview</button>${form.length ? '<button class="btn">Send request</button>' : ''}</div></form>`);
forms['form-try'] = f => {
  if (!readForm(f, previewFields())) return;
  $('#modal').close();
  toast('The form works. No request was sent.');
};
