// Full-screen 3D view: hides everything but the model, with one clean toggle inside the HUD row.
function init() {
  const host = document.getElementById('viewport-container');
  const hud = document.querySelector('.viewport-hud-top-right') || host;
  const app = document.getElementById('app');
  if (!host || !hud || !app || document.getElementById('fs-toggle')) return;
  const b = document.createElement('button');
  b.id = 'fs-toggle';
  b.type = 'button';
  b.setAttribute('data-i18n-skip', '');

  const label = () => {
    const my = window.CabinetI18n?.lang === 'my';
    const on = app.classList.contains('is-fullscreen');
    const text = on ? (my ? 'ပြန်ထွက်' : 'Exit') : (my ? 'အပြည့်' : 'Full');
    b.innerHTML = `<i class="fa-solid ${on ? 'fa-compress' : 'fa-expand'}" aria-hidden="true"></i><span>${text}</span>`;
    b.setAttribute('aria-pressed', String(on));
    b.setAttribute('aria-label', my ? (on ? 'မျက်နှာပြင်အပြည့် ပိတ်ရန်' : 'မျက်နှာပြင်အပြည့် ကြည့်ရန်') : (on ? 'Exit fullscreen' : 'Fullscreen 3D view'));
  };

  const set = (on) => {
    app.classList.toggle('is-fullscreen', on);
    document.documentElement.classList.toggle('has-fullscreen-view', on);
    try {
      if (on && document.documentElement.requestFullscreen && !document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(() => {});
      } else if (!on && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {}
    const qs = document.getElementById('quick-size');
    if (qs) {
      qs.classList.toggle('collapsed', !on);
      qs.querySelector('.qs-head')?.setAttribute('aria-expanded', String(on));
    }
    label();
    window.dispatchEvent(new Event('resize'));
  };

  b.addEventListener('click', () => set(!app.classList.contains('is-fullscreen')));
  document.addEventListener('fullscreenchange', () => {
    if (!document.fullscreenElement && app.classList.contains('is-fullscreen')) set(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && app.classList.contains('is-fullscreen')) set(false);
  });
  window.addEventListener('cabinet-language', label);
  label();

  const toggleBtn = hud.querySelector('#viewport-tools-toggle');
  if (toggleBtn) hud.insertBefore(b, toggleBtn);
  else hud.appendChild(b);
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
