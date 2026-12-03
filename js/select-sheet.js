// Dark, big-row picker that replaces the phone's white native drop-down lists.
// Works on the real <select>, so the rest of the app is unaffected.
const HELP = {
  en: { pull: 'Pull handles: "centres" means the distance between the two screw holes behind the handle. If you do not know it, pick the first option and keep what you have.', close: 'Close' },
  my: { pull: 'လက်ကိုင် - "အပေါက်အကွာ (centres)" ဆိုတာ လက်ကိုင်နောက်က ဝက်အူနှစ်ပေါက်ကြား အကွာပါ။ မသိရင် ပထမဆုံး ရွေးချယ်စရာကို ရွေးပြီး ရှိပြီးသားအတိုင်း ထားပါ။', close: 'ပိတ်' },
};
const lang = () => (window.CabinetI18n?.lang === 'my' ? 'my' : 'en');
const tr = s => (window.CabinetI18n ? window.CabinetI18n.t(s) : s);
let sheet = null;

function labelFor(sel) {
  const id = sel.id && document.querySelector(`label[for="${sel.id}"]`);
  const field = sel.closest('.field');
  return (id?.textContent || field?.querySelector('label')?.textContent || sel.getAttribute('aria-label') || '').trim();
}

function close() { sheet?.remove(); sheet = null; document.removeEventListener('keydown', onKey, true); }
function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); close(); } }

function open(sel) {
  close();
  const L = HELP[lang()];
  const options = [...sel.options];
  const hasPull = options.some(o => /^Pull\b/.test(o.dataset.orig || o.textContent));
  sheet = document.createElement('div');
  sheet.id = 'select-sheet';
  sheet.setAttribute('role', 'dialog'); sheet.setAttribute('aria-modal', 'true'); sheet.setAttribute('data-i18n-skip', '');
  const title = tr(labelFor(sel));
  sheet.innerHTML = `<div class="ss-card"><div class="ss-head"><b></b><button type="button" class="ss-close"></button></div>
    ${hasPull ? '<p class="ss-help"></p>' : ''}<div class="ss-list" role="listbox"></div></div>`;
  sheet.querySelector('.ss-head b').textContent = title;
  sheet.querySelector('.ss-close').textContent = L.close;
  if (hasPull) sheet.querySelector('.ss-help').textContent = L.pull;
  const list = sheet.querySelector('.ss-list');
  options.forEach(o => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'ss-row'; b.disabled = o.disabled;
    b.setAttribute('role', 'option'); b.setAttribute('aria-selected', String(o.selected));
    b.innerHTML = '<span class="ss-dot" aria-hidden="true"></span><span class="ss-txt"></span>';
    b.querySelector('.ss-txt').textContent = o.textContent.trim();
    b.addEventListener('click', () => {
      sel.value = o.value;
      sel.dispatchEvent(new Event('input', { bubbles: true }));
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      close();
    });
    list.appendChild(b);
  });
  sheet.addEventListener('click', e => { if (e.target === sheet || e.target.closest('.ss-close')) close(); });
  document.body.appendChild(sheet);
  document.addEventListener('keydown', onKey, true);
  list.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: 'center' });
  sheet.querySelector('.ss-close').focus({ preventScroll: true });
}

function eligible(el) {
  return el instanceof HTMLSelectElement && !el.multiple && !el.disabled && el.closest('#app') && !el.closest('#select-sheet') && !el.hasAttribute('data-native-select');
}
let touch = null;
document.addEventListener('touchstart', e => { const s = e.target.closest?.('select'); touch = s && eligible(s) ? { s, x: e.touches[0].clientX, y: e.touches[0].clientY, moved: false } : null; }, { passive: true });
document.addEventListener('touchmove', e => { if (touch && (Math.abs(e.touches[0].clientX - touch.x) > 8 || Math.abs(e.touches[0].clientY - touch.y) > 8)) touch.moved = true; }, { passive: true });
document.addEventListener('touchend', e => {
  if (!touch) return;
  const t = touch; touch = null;
  if (t.moved) return;                       // it was a scroll, leave it alone
  e.preventDefault();                        // no native picker, no synthetic click
  open(t.s);
}, { passive: false });
document.addEventListener('mousedown', e => { const s = e.target.closest?.('select'); if (s && eligible(s)) { e.preventDefault(); open(s); } });
document.addEventListener('keydown', e => { const s = e.target; if ((e.key === 'Enter' || e.key === ' ') && s instanceof HTMLSelectElement && eligible(s)) { e.preventDefault(); open(s); } });
