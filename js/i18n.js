// Cabinet Studio language layer (English ⇄ မြန်မာ).
// The app builds its UI in English in many places, so instead of rewriting every
// call site this layer translates rendered text nodes and a few attributes, and
// keeps re-translating as the app re-renders (MutationObserver). English text is
// remembered per node, so switching back restores the exact original.
// Dictionaries register on window.CABINET_I18N[lang] (see js/i18n-my.js).
(function () {
  'use strict';

  const STORAGE_KEY = 'cabinet-studio-lang';
  const ATTRS = ['placeholder', 'title', 'aria-label', 'alt'];
  const SKIP_TAGS = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'CODE', 'PRE', 'NOSCRIPT', 'svg', 'SVG']);
  const SPLITTERS = [' · ', ', ', ' — ', ' / '];

  const store = {
    get() { try { return localStorage.getItem(STORAGE_KEY); } catch { return null; } },
    set(v) { try { localStorage.setItem(STORAGE_KEY, v); } catch { /* private mode */ } },
  };

  let lang = 'en';
  let dict = null;
  const cache = new Map();
  const textState = new WeakMap(); // Text node -> { orig, shown }
  const attrState = new WeakMap(); // Element -> { [attr]: { orig, shown } }
  let observer = null;
  let titleOrig = null;

  // ---- String translation ----------------------------------------------------
  function lookup(s) {
    if (!dict) return null;
    if (Object.prototype.hasOwnProperty.call(dict.words, s)) return dict.words[s];
    for (const [re, template] of dict.rules || []) {
      const m = s.match(re);
      if (!m) continue;
      return template
        .replace(/\{t:(\d+)\}/g, (_, i) => translate(m[+i] || ''))
        .replace(/\$(\d+)/g, (_, i) => m[+i] || '');
    }
    return null;
  }

  function translate(input) {
    if (lang === 'en' || !dict || !input) return input;
    const lead = input.match(/^\s*/)[0];
    const trail = input.match(/\s*$/)[0];
    const core = input.trim();
    if (!core || !/[A-Za-z]/.test(core)) return input;
    if (cache.has(core)) return lead + cache.get(core) + trail;
    let out = lookup(core);
    if (out == null) {
      // Composite labels like "Melamine · White · 18 mm" or "4 holes, Edge banding: top".
      for (const sep of SPLITTERS) {
        if (!core.includes(sep)) continue;
        const parts = core.split(sep);
        const translated = parts.map(p => translate(p));
        if (translated.some((t, i) => t !== parts[i])) { out = translated.join(sep); break; }
      }
    }
    if (out == null) out = core;
    cache.set(core, out);
    return lead + out + trail;
  }

  // ---- DOM application -------------------------------------------------------
  function skipped(el) {
    for (let n = el; n && n !== document.body; n = n.parentElement) {
      if (SKIP_TAGS.has(n.tagName) || n.isContentEditable) return true;
      if (n.hasAttribute && n.hasAttribute('data-i18n-skip')) return true;
    }
    return false;
  }

  function applyText(node) {
    const el = node.parentElement;
    if (!el || skipped(el)) return;
    let st = textState.get(node);
    const value = node.nodeValue;
    if (!st || value !== st.shown) {
      // First sighting, or the app replaced the text: the current value is English.
      st = { orig: value, shown: value };
      textState.set(node, st);
    }
    const next = lang === 'en' ? st.orig : translate(st.orig);
    if (next !== value) { st.shown = next; node.nodeValue = next; }
  }

  function applyAttrs(el) {
    if (skipped(el)) return;
    let st = attrState.get(el);
    for (const attr of ATTRS) {
      if (!el.hasAttribute(attr)) continue;
      st ||= {};
      const value = el.getAttribute(attr);
      let a = st[attr];
      if (!a || value !== a.shown) a = st[attr] = { orig: value, shown: value };
      const next = lang === 'en' ? a.orig : translate(a.orig);
      if (next !== value) { a.shown = next; el.setAttribute(attr, next); }
    }
    if (st) attrState.set(el, st);
  }

  function applyTree(root) {
    if (!root) return;
    if (root.nodeType === Node.TEXT_NODE) { applyText(root); return; }
    if (root.nodeType !== Node.ELEMENT_NODE) return;
    applyAttrs(root);
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n;
    while ((n = walker.nextNode())) {
      if (n.nodeType === Node.TEXT_NODE) applyText(n); else applyAttrs(n);
    }
  }

  function applyTitle() {
    if (titleOrig == null) titleOrig = document.title;
    document.title = lang === 'en' ? titleOrig : translate(titleOrig);
  }

  function startObserver() {
    if (observer) return;
    let queue = [], scheduled = false;
    const flush = () => { // one pass per frame instead of one per mutation burst
      scheduled = false;
      const records = queue; queue = [];
      for (const r of records) {
        if (r.type === 'characterData') applyText(r.target);
        else if (r.type === 'attributes') applyAttrs(r.target);
        else r.addedNodes.forEach(applyTree);
      }
    };
    observer = new MutationObserver(records => {
      if (lang === 'en') return;
      queue.push(...records);
      if (!scheduled) { scheduled = true; requestAnimationFrame(flush); }
    });
    observer.observe(document.body, {
      subtree: true, childList: true, characterData: true,
      attributes: true, attributeFilter: ATTRS,
    });
  }

  // ---- Public API ------------------------------------------------------------
  function setLang(next, { persist = true } = {}) {
    const available = window.CABINET_I18N || {};
    lang = next === 'my' && available.my ? 'my' : 'en';
    dict = lang === 'en' ? null : available[lang];
    cache.clear();
    if (persist) store.set(lang);
    const html = document.documentElement;
    html.lang = lang === 'my' ? 'my' : 'en';
    html.classList.toggle('lang-my', lang === 'my');
    if (document.body) {
      applyTree(document.body);
      applyTitle();
      startObserver();
    }
    document.querySelectorAll('[data-lang-toggle]').forEach(updateToggle);
    window.dispatchEvent(new CustomEvent('cabinet-language', { detail: { lang } }));
  }

  function updateToggle(btn) {
    const label = btn.querySelector('[data-lang-label]');
    // The button names the language you can switch TO, in that language.
    if (label) label.textContent = lang === 'my' ? 'English' : 'မြန်မာ';
    btn.setAttribute('aria-label', lang === 'my' ? 'Switch to English' : 'မြန်မာဘာသာသို့ ပြောင်းရန်');
    btn.setAttribute('lang', lang === 'my' ? 'en' : 'my');
  }

  // Native dialogs: translate the message the app passes in.
  const nativeAlert = window.alert.bind(window);
  const nativeConfirm = window.confirm.bind(window);
  window.alert = message => nativeAlert(translate(String(message)));
  window.confirm = message => nativeConfirm(translate(String(message)));

  window.CabinetI18n = {
    t: translate,
    setLang,
    get lang() { return lang; },
    hasChosen: () => store.get() != null,
  };

  const saved = store.get();
  const initial = saved || 'en';
  document.documentElement.lang = initial === 'my' ? 'my' : 'en';
  document.documentElement.classList.toggle('lang-my', initial === 'my');

  document.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('[data-lang-toggle]').forEach(btn => {
      btn.addEventListener('click', () => setLang(lang === 'my' ? 'en' : 'my'));
    });
    setLang(initial, { persist: false });
  });
})();
