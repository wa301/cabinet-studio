// Beginner-friendly size controls on top of the 3D view: tap − / +, drag slider, or open calculator.
// It drives the real Width/Height/Depth fields, so everything else (parts, export) stays in sync.
import { formatLength, readLength, getDisplayUnits, parseLength } from './units.js?v=20261203b';
import { openCalculatorForInput } from './calculator-modal.js?v=20261203c';

const KEYS = [['width', 'Width'], ['height', 'Height'], ['depth', 'Depth']];
const RANGE = { width: [200, 2400], height: [200, 2400], depth: [200, 900] };
const STEP_MM = { metric: 10, cm: 10, imperial: 25.4, ftin: 25.4 };
const MIN_MM = 100, MAX_MM = 4000;

function field(key) { return document.querySelector(`#form-container [data-key="${key}"]`); }

function commit(input, mm) {
  mm = Math.min(MAX_MM, Math.max(MIN_MM, Math.round(mm * 100) / 100));
  input.value = formatLength(mm);
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

function build(host) {
  const card = document.createElement('div');
  card.id = 'quick-size';
  card.setAttribute('role', 'group');
  card.setAttribute('aria-label', 'Cabinet size');
  card.innerHTML = '<button type="button" class="qs-head" aria-expanded="true"><i class="fa-solid fa-ruler-combined" aria-hidden="true"></i><span>Size</span></button><div class="qs-body"></div>';
  const body = card.querySelector('.qs-body');
  for (const [key, label] of KEYS) {
    const row = document.createElement('div');
    row.className = 'qs-row';
    row.innerHTML = `<span class="qs-label">${label}</span>
      <button type="button" class="qs-btn" data-d="-1" aria-label="${label} smaller">−</button>
      <input class="qs-val" data-qs="${key}" type="text" inputmode="decimal" aria-label="${label}" autocomplete="off">
      <button type="button" class="qs-btn" data-d="1" aria-label="${label} larger">+</button>
      <button type="button" class="qs-calc-btn" data-qs-calc="${key}" aria-label="Calculator: ${label}" data-i18n-skip><i class="fa-solid fa-calculator" aria-hidden="true"></i></button>
      <input class="qs-range" data-qs-range="${key}" type="range" min="${RANGE[key][0]}" max="${RANGE[key][1]}" step="1" aria-label="${label} slider">`;
    body.appendChild(row);
  }
  card.querySelector('.qs-head').addEventListener('click', (e) => {
    const open = card.classList.toggle('collapsed') === false;
    e.currentTarget.setAttribute('aria-expanded', String(open));
  });
  card.addEventListener('click', (e) => {
    const calcBtn = e.target.closest('.qs-calc-btn');
    if (calcBtn) {
      const key = calcBtn.dataset.qsCalc;
      const input = field(key);
      if (input) openCalculatorForInput(input, KEYS.find(([k]) => k === key)?.[1] || key);
      return;
    }
    const btn = e.target.closest('.qs-btn');
    if (!btn) return;
    const key = btn.parentElement.querySelector('.qs-val').dataset.qs;
    const input = field(key);
    if (!input) return;
    const step = STEP_MM[getDisplayUnits()] || 10;
    commit(input, readLength(input) + Number(btn.dataset.d) * step);
  });
  let pending = null;
  card.addEventListener('input', (e) => {
    const r = e.target.closest('.qs-range');
    if (!r) return;
    const step = STEP_MM[getDisplayUnits()] || 10;
    const mm = Math.round(Number(r.value) / step) * step;
    const input = field(r.dataset.qsRange);
    if (!input) return;
    const box = card.querySelector(`.qs-val[data-qs="${r.dataset.qsRange}"]`);
    if (box) box.value = formatLength(mm);
    cancelAnimationFrame(pending);
    pending = requestAnimationFrame(() => commit(input, mm));
  });
  card.addEventListener('change', (e) => {
    if (e.target.closest('.qs-range')) return;
    const box = e.target.closest('.qs-val');
    if (!box) return;
    const input = field(box.dataset.qs);
    const mm = parseLength(box.value);
    if (input && Number.isFinite(mm) && mm > 0) commit(input, mm); else sync(card, true);
  });
  if (matchMedia('(max-width: 768px)').matches) {
    card.classList.add('collapsed');
    card.querySelector('.qs-head').setAttribute('aria-expanded', 'false');
  }
  host.appendChild(card);
  return card;
}

function sync(card, force) {
  for (const box of card.querySelectorAll('.qs-val')) {
    const input = field(box.dataset.qs);
    if (!input || (!force && document.activeElement === box)) continue;
    const mmVal = readLength(input);
    const text = formatLength(mmVal);
    if (box.value !== text) box.value = text;
    const r = box.parentElement.querySelector('.qs-range');
    if (r && document.activeElement !== r && Number(r.value) !== Math.round(mmVal)) r.value = Math.round(mmVal);
  }
}

function init() {
  const host = document.getElementById('viewport-container');
  if (!host || document.getElementById('quick-size')) return;
  const card = build(host);
  sync(card, true);
  setInterval(() => sync(card, false), 400);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
