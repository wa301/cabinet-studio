// Phone / installable-app support shared by index.html and kitchen-layout.html.
// Plain script (not a module) so it runs even if a CDN module fails to load offline.
(function () {
  'use strict';

  const standalone = () =>
    window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  document.documentElement.classList.toggle('is-standalone', standalone());

  // While a toast is visible, push bottom-anchored controls up so it never covers them (WCAG 2.4.11).
  function reserveSpace(host) {
    const space = host.classList.contains('show') ? host.offsetHeight + 8 : 0;
    document.documentElement.style.setProperty('--toast-space', space + 'px');
  }

  // ---- Toast ---------------------------------------------------------------
  function toast(message, actionLabel, onAction, timeout = 6000) {
    let host = document.getElementById('pwa-toast');
    if (!host) {
      host = document.createElement('div');
      host.id = 'pwa-toast';
      host.setAttribute('role', 'status');
      host.setAttribute('aria-live', 'polite');
      document.body.appendChild(host);
    }
    host.innerHTML = '';
    const text = document.createElement('span');
    text.textContent = message;
    host.appendChild(text);
    if (actionLabel) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.textContent = actionLabel;
      btn.addEventListener('click', () => { host.classList.remove('show'); reserveSpace(host); onAction?.(); });
      host.appendChild(btn);
    }
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'pwa-toast-close';
    close.setAttribute('aria-label', 'Dismiss');
    close.textContent = '×';
    close.addEventListener('click', () => { host.classList.remove('show'); reserveSpace(host); });
    host.appendChild(close);
    host.classList.add('show');
    reserveSpace(host);
    clearTimeout(host._timer);
    if (timeout) host._timer = setTimeout(() => { host.classList.remove('show'); reserveSpace(host); }, timeout);
  }

  // ---- Service worker ------------------------------------------------------
  if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    window.addEventListener('load', async () => {
      try {
        const reg = await navigator.serviceWorker.register('./sw.js', { scope: './' });
        const offerUpdate = worker => toast('A new version of Cabinet Studio is ready.', 'Update', () => {
          worker.postMessage({ type: 'SKIP_WAITING' });
        }, 0);
        if (reg.waiting && navigator.serviceWorker.controller) offerUpdate(reg.waiting);
        reg.addEventListener('updatefound', () => {
          const worker = reg.installing;
          worker?.addEventListener('statechange', () => {
            if (worker.state === 'installed' && navigator.serviceWorker.controller) offerUpdate(worker);
          });
        });
        let reloading = false;
        navigator.serviceWorker.addEventListener('controllerchange', () => {
          if (reloading) return;
          reloading = true;
          location.reload();
        });
        // Cache everything this first visit already loaded (CDN modules, fonts, etc.).
        const ready = await navigator.serviceWorker.ready;
        const urls = performance.getEntriesByType('resource')
          .map(entry => entry.name)
          .filter(url => /^https?:/.test(url) && !url.includes('/assets/hardware/models/'));
        ready.active?.postMessage({ type: 'CACHE_URLS', urls: [location.href, ...urls] });
      } catch (error) {
        console.warn('Service worker registration failed', error);
      }
    });
  }

  // ---- Install button ------------------------------------------------------
  let deferredPrompt = null;
  function installButton() { return document.getElementById('pwa-install-btn'); }
  function showInstall(show) {
    const btn = installButton();
    if (btn) btn.hidden = !show;
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    deferredPrompt = event;
    showInstall(true);
  });
  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    showInstall(false);
    toast('Cabinet Studio installed. Open it from your home screen.');
  });

  document.addEventListener('DOMContentLoaded', () => {
    const btn = installButton();
    if (btn) {
      if (isIOS && !standalone()) btn.hidden = false;
      btn.addEventListener('click', async () => {
        if (deferredPrompt) {
          deferredPrompt.prompt();
          await deferredPrompt.userChoice.catch(() => null);
          deferredPrompt = null;
          showInstall(false);
        } else if (isIOS) {
          toast('To install: tap the Share button, then “Add to Home Screen”.', null, null, 9000);
        } else {
          toast('Use your browser menu → “Install app” / “Add to Home screen”.', null, null, 9000);
        }
      });
    }

    // Viewport tool drawer (phones): toggles the floating 3D view options.
    const toolsToggle = document.getElementById('viewport-tools-toggle');
    const tools = document.querySelector('.viewport-top-tools');
    if (toolsToggle && tools) {
      toolsToggle.addEventListener('click', event => {
        event.stopPropagation();
        const open = !tools.classList.contains('open');
        tools.classList.toggle('open', open);
        toolsToggle.setAttribute('aria-expanded', String(open));
      });
      document.addEventListener('pointerdown', event => {
        if (!tools.classList.contains('open')) return;
        if (tools.contains(event.target) || toolsToggle.contains(event.target)) return;
        tools.classList.remove('open');
        toolsToggle.setAttribute('aria-expanded', 'false');
      });
    }
  });

  // ---- Online / offline ----------------------------------------------------
  window.addEventListener('offline', () => toast('You are offline. Designs and exports keep working; new hardware models need a connection.'));
  window.addEventListener('online', () => toast('Back online.', null, null, 2500));

  window.cabinetStudioToast = toast;
})();
