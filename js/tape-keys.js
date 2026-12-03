// Tape-measure key bar: ' " and fractions as big buttons above the phone keyboard,
// so any keyboard app (even a number-only pad) can enter 2' 7 1/2".
import { getDisplayUnits } from './units.js?v=20261203e';

const KEYS = ["'", '"', '1/2', '1/4', '3/4', '1/8', '3/8', '5/8', '7/8', '␣'];
let bar = null, target = null;

function ensureBar() {
  if (bar) return bar;
  bar = document.createElement('div');
  bar.id = 'tape-keys';
  bar.setAttribute('role', 'toolbar');
  bar.setAttribute('aria-label', 'Tape measure keys');
  bar.setAttribute('data-i18n-skip', '');
  for (const k of KEYS) { // built with DOM calls: a raw " inside an attribute would break the markup
    const b = document.createElement('button');
    b.type = 'button'; b.dataset.k = k === '␣' ? ' ' : k; b.textContent = k;
    if (k === '␣') b.setAttribute('aria-label', 'Space');
    bar.appendChild(b);
  }
  // keep focus (and the keyboard) in the field while tapping keys
  bar.addEventListener('pointerdown', e => e.preventDefault());
  bar.addEventListener('mousedown', e => e.preventDefault());
  bar.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !target) return;
    const text = b.dataset.k, el = target;
    const s = el.selectionStart ?? el.value.length, en = el.selectionEnd ?? s;
    const lead = /^\d\/\d$/.test(text) && s > 0 && /\d$/.test(el.value.slice(0, s)) ? ' ' : ''; // 7 + 1/2 -> "7 1/2"
    el.setRangeText(lead + text, s, en, 'end');
    el.dispatchEvent(new Event('input', { bubbles: true }));
  });
  document.body.appendChild(bar);
  return bar;
}

function place() {
  if (!bar || !bar.classList.contains('show')) return;
  const vv = window.visualViewport;
  const bottom = vv ? Math.max(0, window.innerHeight - (vv.height + vv.offsetTop)) : 0;
  bar.style.bottom = bottom + 'px';
}

function show(el) { target = el; ensureBar().classList.add('show'); place(); }
function hide() { target = null; bar?.classList.remove('show'); }

function eligible(el) {
  return el instanceof HTMLInputElement && el.dataset.length === 'true' && ['imperial', 'ftin'].includes(getDisplayUnits());
}
document.addEventListener('focusin', e => { if (eligible(e.target)) show(e.target); });
document.addEventListener('focusout', e => { if (e.target === target) setTimeout(() => { if (document.activeElement !== target) hide(); }, 120); });
window.visualViewport?.addEventListener('resize', place);
window.visualViewport?.addEventListener('scroll', place);
