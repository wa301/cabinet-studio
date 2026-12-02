// Shared Dark/Light theme controller & topbar menu popover for index.html and kitchen-layout.html.
(function () {
  'use strict';

  const STORAGE_KEY = 'cabinet-studio-theme';
  const DEFAULT_THEME = 'dark';

  const readStored = () => {
    try {
      const val = localStorage.getItem(STORAGE_KEY);
      return val === 'light' || val === 'dark' ? val : null;
    } catch {
      return null;
    }
  };

  const writeStored = (theme) => {
    try {
      localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore private-mode storage restrictions.
    }
  };

  let currentTheme = readStored() || document.documentElement.dataset.theme || DEFAULT_THEME;
  if (currentTheme !== 'light' && currentTheme !== 'dark') currentTheme = DEFAULT_THEME;

  function updateControls(theme) {
    const isLight = theme === 'light';
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) metaTheme.setAttribute('content', isLight ? '#efeeea' : '#141416');

    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      const icon = btn.querySelector('i');
      const label = btn.querySelector('[data-theme-label]');
      if (icon) {
        icon.className = isLight ? 'fa-solid fa-moon' : 'fa-solid fa-sun';
      }
      if (label) {
        const nextText = isLight ? 'Dark' : 'Light';
        label.textContent = window.CabinetI18n ? window.CabinetI18n.t(nextText) : nextText;
      }
      const ariaText = isLight ? 'Switch to Dark Mode' : 'Switch to Light Mode';
      btn.setAttribute('aria-label', window.CabinetI18n ? window.CabinetI18n.t(ariaText) : ariaText);
      btn.setAttribute('aria-pressed', String(!isLight));
    });
  }

  function setTheme(next, { persist = true } = {}) {
    currentTheme = next === 'light' ? 'light' : 'dark';
    document.documentElement.dataset.theme = currentTheme;
    if (persist) writeStored(currentTheme);
    updateControls(currentTheme);
    window.dispatchEvent(new CustomEvent('cabinet-theme', { detail: { theme: currentTheme } }));
  }

  function initMenus() {
    const toggle = document.querySelector('[data-app-menu-toggle]');
    const dropdown = document.getElementById('app-menu-dropdown');
    if (!toggle || !dropdown) return;

    const setOpen = (open) => {
      dropdown.classList.toggle('hidden', !open);
      dropdown.setAttribute('aria-hidden', String(!open));
      toggle.setAttribute('aria-expanded', String(open));
    };

    toggle.addEventListener('click', (event) => {
      event.stopPropagation();
      const willOpen = dropdown.classList.contains('hidden');
      setOpen(willOpen);
      if (willOpen) {
        const first = [...dropdown.querySelectorAll('button')].find((b) => !b.hidden && !b.disabled);
        first?.focus();
      }
    });

    dropdown.addEventListener('click', (event) => {
      const item = event.target.closest('button');
      if (item) setOpen(false);
    });

    document.addEventListener('click', (event) => {
      if (dropdown.classList.contains('hidden')) return;
      if (dropdown.contains(event.target) || toggle.contains(event.target)) return;
      setOpen(false);
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && !dropdown.classList.contains('hidden')) {
        setOpen(false);
        toggle.focus();
      }
    });

    window.addEventListener('blur', () => setOpen(false));
  }

  // Apply synchronously before first paint
  document.documentElement.dataset.theme = currentTheme;

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-theme-toggle]').forEach((btn) => {
      btn.addEventListener('click', () => setTheme(currentTheme === 'light' ? 'dark' : 'light'));
    });
    setTheme(currentTheme, { persist: false });
    initMenus();
  });

  window.addEventListener('cabinet-language', () => updateControls(currentTheme));

  window.CabinetTheme = {
    get theme() { return currentTheme; },
    setTheme,
  };
})();
