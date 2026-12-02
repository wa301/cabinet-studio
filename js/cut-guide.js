// "Cut guide": a plain, step-by-step cutting list for beginners.
// Whole millimetres only (no fractions), grouped by identical parts, with tick boxes.
const T = {
  en: {
    btn: 'Cut guide', title: 'Cut guide', close: 'Close', total: n => `${n} pieces to cut`,
    unitsNote: 'This guide always uses millimetres (mm). 10 mm = 1 cm.',
    switchBtn: 'Switch app to mm', switched: 'App is now in mm.',
    tipTitle: 'How to read your tape and square',
    tips: ['Use the millimetre (mm) side: the small lines are 1 mm each, the long lines are 10 mm = 1 cm.',
      'Check once: your steel square or tape should show 100 on the mm scale at 10 cm.',
      'No fractions needed in mm. For reference: 1/4 in = 6 mm, 1/2 in = 12 mm, 3/4 in = 19 mm, 1 in = 25 mm.'],
    qty: 'Make', long: 'Long side', short: 'Short side', thick: 'Thickness',
    steps: (l, s) => [`Measure ${l} mm along the board edge and mark it.`, 'Use the square to draw a straight line across.', `Measure ${s} mm from the other edge, mark, and draw the second line.`, 'Cut on the waste side of the line.'],
    done: 'Cut ✓', edge: 'Glue edge banding on:', holes: n => `${n} holes to drill (see Parts drawing)`,
    sides: { top: 'top', bottom: 'bottom', left: 'left', right: 'right' },
  },
  my: {
    btn: 'ဖြတ်နည်း', title: 'ဖြတ်နည်း လမ်းညွှန်', close: 'ပိတ်', total: n => `ဖြတ်ရမယ့် အပိုင်း ${n} ခု`,
    unitsNote: 'ဒီလမ်းညွှန်က မီလီမီတာ (mm) ပဲ သုံးပါတယ်။ 10 mm = 1 စင်တီမီတာ (cm)။',
    switchBtn: 'app ကို mm ပြောင်းမယ်', switched: 'app က mm ဖြစ်သွားပါပြီ။',
    tipTitle: 'ပေကြိုး/ထောင့်မှန် ဘယ်လိုဖတ်မလဲ',
    tips: ['mm ဘက်ကို သုံးပါ။ အကွက်ငယ်တစ်ခုက ၁ mm၊ အရှည်မျဉ်းတစ်ခုက ၁၀ mm = ၁ စင်တီမီတာ။',
      'တစ်ခါစစ်ပါ - ၁၀ စင်တီမီတာမှာ mm စကေးက 100 ပြရပါမယ်။',
      'mm မှာ အပိုင်းကိန်း (1/2၊ 3/4) မလိုပါဘူး။ ကိုက်ညီမှု - ၁/၄ လက်မ = ၆ mm၊ ၁/၂ လက်မ = ၁၂ mm၊ ၃/၄ လက်မ = ၁၉ mm၊ ၁ လက်မ = ၂၅ mm။'],
    qty: 'ဖြတ်ရန်', long: 'ရှည်တဲ့ဘက်', short: 'တိုတဲ့ဘက်', thick: 'အထူ',
    steps: (l, s) => [`ပျဉ်ပြားအနားကနေ ${l} mm တိုင်းပြီး အမှတ်ခြစ်ပါ။`, 'ထောင့်မှန်နဲ့ မျဉ်းဖြောင့်ဆွဲပါ။', `တခြားအနားကနေ ${s} mm တိုင်းပြီး မျဉ်းဒုတိယ ဆွဲပါ။`, 'မျဉ်းရဲ့ အပိုဘက်မှာ ဖြတ်ပါ။'],
    done: 'ဖြတ်ပြီး ✓', edge: 'အနားကပ်စေ့ ကပ်ရန်:', holes: n => `တွင်း ${n} ခု ဖောက်ရန် (Parts ပုံမှာကြည့်ပါ)`,
    sides: { top: 'အပေါ်', bottom: 'အောက်', left: 'ဘယ်', right: 'ညာ' },
  },
};
const tr = () => T[window.CabinetI18n?.lang === 'my' ? 'my' : 'en'];
const done = new Set();

function group(panels) {
  const map = new Map();
  for (const p of panels) {
    const a = Math.round(p.cutWidth), b = Math.round(p.cutHeight), t = Math.round(p.cutThickness * 2) / 2;
    const name = String(p.name || '').replace(/\s*\d+$/, '');
    const eb = Object.entries(p.edgeBanding || {}).filter(([, v]) => v).map(([k]) => k).sort().join(',');
    const key = [name, Math.max(a, b), Math.min(a, b), t, eb, (p.holes || []).length].join('|');
    if (!map.has(key)) map.set(key, { name, long: Math.max(a, b), short: Math.min(a, b), t, eb: eb ? eb.split(',') : [], holes: (p.holes || []).length, qty: 0, key });
    map.get(key).qty++;
  }
  return [...map.values()];
}

function open() {
  const L = tr(), panels = window.__cabinetPanels || [];
  const groups = group(panels);
  const ov = document.createElement('div');
  ov.id = 'cut-guide'; ov.setAttribute('role', 'dialog'); ov.setAttribute('aria-modal', 'true'); ov.setAttribute('aria-label', L.title);
  ov.setAttribute('data-i18n-skip', '');
  const mode = (() => { try { return localStorage.getItem('cabinet-studio-units'); } catch { return null; } })();
  const needSwitch = mode && mode !== 'metric';
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  ov.innerHTML = `<div class="cg-card">
    <div class="cg-head"><h2>${L.title}</h2><button type="button" class="cg-close">${L.close}</button></div>
    <div class="cg-body">
      <p class="cg-note">${L.unitsNote}</p>
      ${needSwitch ? `<button type="button" class="cg-switch">${L.switchBtn}</button>` : ''}
      <details class="cg-tips"><summary>${L.tipTitle}</summary><ul>${L.tips.map(t => `<li>${t}</li>`).join('')}</ul></details>
      <p class="cg-total">${L.total(panels.length)}</p>
      ${groups.map(g => `<section class="cg-part${done.has(g.key) ? ' is-done' : ''}" data-key="${esc(g.key)}">
        <div class="cg-part-head"><h3>${esc(g.name)}</h3><span class="cg-qty">${L.qty} ×${g.qty}</span></div>
        <div class="cg-size"><div><small>${L.long}</small><b>${g.long} mm</b><em>${(g.long / 10).toFixed(1)} cm</em></div>
          <div><small>${L.short}</small><b>${g.short} mm</b><em>${(g.short / 10).toFixed(1)} cm</em></div>
          <div><small>${L.thick}</small><b>${g.t} mm</b></div></div>
        <ol>${L.steps(g.long, g.short).map(s => `<li>${s}</li>`).join('')}</ol>
        ${g.eb.length ? `<p class="cg-extra">${L.edge} ${g.eb.map(s => L.sides[s] || s).join(' / ')}</p>` : ''}
        ${g.holes ? `<p class="cg-extra">${L.holes(g.holes)}</p>` : ''}
        <label class="cg-check"><input type="checkbox" ${done.has(g.key) ? 'checked' : ''}> ${L.done}</label>
      </section>`).join('')}
    </div></div>`;
  document.body.appendChild(ov);
  const close = () => { ov.remove(); document.removeEventListener('keydown', onKey); };
  const onKey = e => { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', onKey);
  ov.querySelector('.cg-close').addEventListener('click', close);
  ov.querySelector('.cg-close').focus();
  ov.addEventListener('change', e => {
    const sec = e.target.closest('.cg-part'); if (!sec) return;
    sec.classList.toggle('is-done', e.target.checked);
    e.target.checked ? done.add(sec.dataset.key) : done.delete(sec.dataset.key);
  });
  const sw = ov.querySelector('.cg-switch');
  if (sw) sw.addEventListener('click', () => {
    const sel = document.getElementById('units-select');
    if (sel) { sel.value = 'metric'; sel.dispatchEvent(new Event('change', { bubbles: true })); }
    sw.textContent = L.switched; sw.disabled = true;
  });
}

function mount() {
  const head = document.querySelector('#panel-info .panel-info-head');
  if (!head || head.querySelector('.cg-open')) return;
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'cg-open';
  b.innerHTML = '<i class="fa-solid fa-scissors" aria-hidden="true"></i> <span></span>';
  const label = () => { b.querySelector('span').textContent = tr().btn; };
  label(); window.addEventListener('cabinet-language', label);
  b.addEventListener('click', open);
  head.appendChild(b);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount); else mount();
