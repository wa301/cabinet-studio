function fireResize() {
  if (typeof globalThis.window?.dispatchEvent === 'function' && typeof globalThis.Event === 'function') {
    globalThis.window.dispatchEvent(new globalThis.Event('resize'));
  }
}

export function initTabletViews() {
  const app = document.getElementById('app');
  const buttons = document.querySelectorAll('.tablet-nav button');
  const phone = typeof matchMedia === 'function' && matchMedia('(max-width: 768px)').matches;
  app.dataset.tabletView = phone ? 'settings' : 'preview'; // phones start on Settings (3D sits on top of it)
  for (const item of buttons) item.setAttribute('aria-pressed', String(item.dataset.tabletView === app.dataset.tabletView));
  for (const button of buttons) {
    button.addEventListener('click', () => {
      app.dataset.tabletView = button.dataset.tabletView;
      for (const item of buttons) {
        item.setAttribute('aria-pressed', String(item === button));
      }
      fireResize();
    });
  }

  const toggle3dBtn = document.getElementById('mobile-3d-toggle');
  if (toggle3dBtn && typeof toggle3dBtn.addEventListener === 'function') {
    const syncLabel = () => {
      const collapsed = app.dataset.mobile3d === 'collapsed';
      toggle3dBtn.setAttribute('aria-pressed', String(!collapsed));
      const icon = toggle3dBtn.querySelector('i');
      const span = toggle3dBtn.querySelector('span');
      if (icon) icon.className = collapsed ? 'fa-solid fa-cube' : 'fa-solid fa-eye-slash';
      if (span) {
        const label = collapsed ? 'Show 3D' : 'Hide 3D';
        span.textContent = globalThis.CabinetI18n ? globalThis.CabinetI18n.t(label) : label;
      }
    };
    toggle3dBtn.addEventListener('click', () => {
      app.dataset.mobile3d = app.dataset.mobile3d === 'collapsed' ? 'open' : 'collapsed';
      syncLabel();
      fireResize();
    });
    globalThis.window?.addEventListener?.('cabinet-language', syncLabel);
  }
}
