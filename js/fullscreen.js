// Full-screen 3D view: hides everything but the model, with one big exit button.
function init() {
  const host = document.getElementById('viewport-container');
  const app = document.getElementById('app');
  if (!host || !app || document.getElementById('fs-toggle')) return;
  const b = document.createElement('button');
  b.id = 'fs-toggle'; b.type = 'button';
  const label = () => {
    const my = window.CabinetI18n?.lang === 'my', on = app.classList.contains('is-fullscreen');
    b.innerHTML = `<i class="fa-solid ${on ? 'fa-compress' : 'fa-expand'}" aria-hidden="true"></i><span>${on ? (my ? 'ပြန်ထွက်' : 'Exit') : (my ? 'မျက်နှာပြင်အပြည့်' : 'Full')}</span>`;
    b.setAttribute('aria-pressed', String(on));
  };
  const set = on => {
    app.classList.toggle('is-fullscreen', on);
    document.documentElement.classList.toggle('has-fullscreen-view', on);
    try { if (on && document.documentElement.requestFullscreen && !document.fullscreenElement) document.documentElement.requestFullscreen().catch(() => {}); else if (!on && document.fullscreenElement) document.exitFullscreen().catch(() => {}); } catch {}
    const qs = document.getElementById('quick-size'); // open the size card in fullscreen, fold it again on exit; the user can still toggle it
    if (qs) { qs.classList.toggle('collapsed', !on); qs.querySelector('.qs-head')?.setAttribute('aria-expanded', String(on)); }
    label();
    window.dispatchEvent(new Event('resize')); // let the 3D canvas refit
  };
  b.addEventListener('click', () => set(!app.classList.contains('is-fullscreen')));
  document.addEventListener('fullscreenchange', () => { if (!document.fullscreenElement && app.classList.contains('is-fullscreen')) set(false); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && app.classList.contains('is-fullscreen')) set(false); });
  window.addEventListener('cabinet-language', label);
  label();
  host.appendChild(b);
}
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
