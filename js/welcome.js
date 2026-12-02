// First-launch welcome scene with language choice (မြန်မာ / English).
// Shown once; the choice is stored by js/i18n.js and can be changed later
// from the language button in the top bar.
// Layers follow a 6-depth model: 0 background, 1 glow, 2 floating panels,
// 3 logo (hero), 4 text + actions, 5 foreground dust. CSS-only animation so it
// also works offline (no GSAP download).
(function () {
  'use strict';
  const i18n = window.CabinetI18n;
  if (!i18n || i18n.hasChosen()) return;

  function build() {
    const scene = document.createElement('div');
    scene.className = 'welcome';
    scene.setAttribute('role', 'dialog');
    scene.setAttribute('aria-modal', 'true');
    scene.setAttribute('aria-labelledby', 'welcome-title');
    scene.setAttribute('data-i18n-skip', '');
    const dust = Array.from({ length: 10 }, (_, i) =>
      `<i style="left:${8 + i * 9}%;bottom:${10 + (i * 37) % 40}%;--dur:${6 + (i % 4)}s;--delay:-${i * 0.8}s"></i>`).join('');
    scene.innerHTML = `
      <div class="layer depth-0" data-depth="0" aria-hidden="true"></div>
      <div class="layer depth-1" data-depth="1" aria-hidden="true"></div>
      <div class="layer depth-2" data-depth="2" aria-hidden="true">
        <span class="panel p1"></span><span class="panel p2"></span>
        <span class="panel p3"></span><span class="panel p4"></span>
      </div>
      <div class="welcome-card" data-depth="4">
        <img class="welcome-logo" data-depth="3" src="assets/logo.svg" alt="Cabinet Studio logo" width="150" height="150">
        <h1 class="welcome-title" id="welcome-title">
          <span><b>Cabinet Studio</b></span>
          <span lang="my"><b>ဗီရို စတူဒီယို</b></span>
        </h1>
        <p class="welcome-sub">
          <span lang="my"><b>ဗီရိုများ ဒီဇိုင်းဆွဲ၊ 3D ဖြင့်ကြည့်ပြီး ဖြတ်ရန်အသင့် အစိတ်အပိုင်းများ ထုတ်ပါ။</b></span>
          <span><b>Design cabinets, preview them in 3D and export cut-ready parts.</b></span>
        </p>
        <p class="welcome-choose"><span lang="my">ဘာသာစကား ရွေးပါ</span> · Choose your language</p>
        <div class="welcome-actions">
          <button type="button" data-choose="my" lang="my">မြန်မာ<small>Myanmar</small></button>
          <button type="button" data-choose="en" lang="en">English<small lang="my">အင်္ဂလိပ်</small></button>
        </div>
        <p class="welcome-note"><span lang="my">အပေါ် bar မှ အချိန်မရွေး ပြောင်းနိုင်သည်။</span><br>You can change this any time from the top bar.</p>
      </div>
      <div class="layer depth-5" data-depth="5" aria-hidden="true">${dust}</div>`;
    return scene;
  }

  function open() {
    const scene = build();
    const previouslyFocused = document.activeElement;
    document.body.appendChild(scene);
    const buttons = [...scene.querySelectorAll('[data-choose]')];
    // Suggest Myanmar first when the device language is Burmese.
    const prefersMy = (navigator.languages || [navigator.language]).some(l => /^my\b/i.test(l || ''));
    (prefersMy ? buttons[0] : buttons[1]).focus();

    const close = choice => {
      i18n.setLang(choice);
      scene.classList.add('leaving');
      window.removeEventListener('pointermove', onMove);
      setTimeout(() => {
        scene.remove();
        if (previouslyFocused && previouslyFocused.focus) previouslyFocused.focus();
      }, 460);
    };
    buttons.forEach(btn => btn.addEventListener('click', () => close(btn.dataset.choose)));
    scene.addEventListener('keydown', event => {
      if (event.key === 'Escape') close(prefersMy ? 'my' : 'en');
      if (event.key === 'Tab') { // keep focus inside the dialog
        const i = buttons.indexOf(document.activeElement);
        event.preventDefault();
        buttons[(i + (event.shiftKey ? -1 : 1) + buttons.length) % buttons.length].focus();
      }
    });

    // Pointer parallax on mouse/trackpad only; touch and reduced-motion stay still.
    const still = matchMedia('(pointer: coarse), (prefers-reduced-motion: reduce)').matches;
    const factors = { 0: 0.1, 1: 0.25, 2: 0.5, 5: 1.2 };
    const layers = [...scene.querySelectorAll('.layer')];
    let frame = 0;
    function onMove(event) {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const x = event.clientX / innerWidth - 0.5;
        const y = event.clientY / innerHeight - 0.5;
        for (const layer of layers) {
          const f = factors[layer.dataset.depth] || 0;
          layer.style.transform = `translate3d(${(-x * 40 * f).toFixed(1)}px, ${(-y * 30 * f).toFixed(1)}px, 0)`;
        }
      });
    }
    if (!still) window.addEventListener('pointermove', onMove, { passive: true });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', open);
  else open();
})();
