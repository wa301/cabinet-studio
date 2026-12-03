// Construction Calculator Modal (Guided + Classic Construction Master Modes)
// Supports mm, cm, m, yds, inches, and fractional feet-inches (e.g. 2' 7 1/2"),
// area/volume/right-triangle (Pitch/Rise/Run/Diag), workshop Solutions, and live field Apply.
import { formatLength, getDisplayUnits, parseLength, unitLabel } from './units.js?v=20261203e';

const MM_PER_INCH = 25.4;
const MM_PER_FOOT = 304.8;
const MM_PER_YARD = 914.4;
const MM_PER_M = 1000;
const MM_PER_CM = 10;

const CALC_TEXT = {
  en: {
    title: 'Calculator',
    subtitle: 'Construction · Feet-Inch / mm',
    help: 'Guide',
    typeDirectly: 'Type with keyboard',
    guided: 'Guided',
    classic: 'Classic',
    solutionsBtn: 'Solutions: dividers, diagonal, stairs, arcs, sheets',
    applyPrefix: 'Apply to',
    applyDefault: 'Apply value',
    copy: 'Copy result',
    copied: 'Copied',
    close: 'Close',
    tapeTitle: 'Tape history',
    clearTape: 'Clear tape',
    noTape: 'No calculations recorded yet.',
    convActive: 'CONV ON — tap highlighted functions',
    solTitle: 'Workshop Solutions',
    solTabs: {
      dividers: 'Equal Dividers',
      diag: 'Square / Diag',
      stair: 'Stairs',
      arc: 'Arch / Circle',
      sheet: 'Sheet Area',
    },
    divOpening: 'Opening width (mm)',
    divCount: 'Parts count',
    divGap: 'Gap / thickness (mm)',
    divCompute: 'Calculate each part',
    diagW: 'Width / Run (mm)',
    diagH: 'Height / Rise (mm)',
    diagCompute: 'Calculate diagonal',
    stairRiseTotal: 'Total rise (mm)',
    stairTarget: 'Target riser (mm)',
    stairCompute: 'Calculate risers',
    arcSpan: 'Opening span (mm)',
    arcRise: 'Arch rise / height (mm)',
    arcCompute: 'Calculate radius & arc',
    sheetL: 'Length (mm)',
    sheetW: 'Width (mm)',
    sheetCompute: 'Calculate area & sheets',
    storedDims: (l, w, h) => `L: ${l || '—'} · W: ${w || '—'} · H: ${h || '—'}`,
  },
  my: {
    title: 'ဂဏန်းပေါင်းစက်',
    subtitle: 'လက်သမားတွက်စက် · ပေ-လက်မ / mm',
    help: 'သုံးနည်း',
    typeDirectly: 'ကီးဘုတ်ဖြင့် ရိုက်မည်',
    guided: 'လွယ်ကူ',
    classic: 'Classic',
    solutionsBtn: 'အသင့်တွက်နည်း — အကန့်ခွဲ၊ ထောင့်ဖြတ်၊ လှေကား၊ အခုံး၊ ပြား',
    applyPrefix: 'ထည့်မည် →',
    applyDefault: 'တန်ဖိုး ထည့်မည်',
    copy: 'ကူးယူမည်',
    copied: 'ကူးပြီးပါပြီ',
    close: 'ပိတ်ရန်',
    tapeTitle: 'တွက်ချက်မှု မှတ်တမ်း',
    clearTape: 'မှတ်တမ်းရှင်း',
    noTape: 'တွက်ချက်မှု မှတ်တမ်း မရှိသေးပါ။',
    convActive: 'CONV ဖွင့်ထားသည် — အဝါစာတန်း လုပ်ဆောင်ချက် နှိပ်နိုင်သည်',
    solTitle: 'လက်သမား အသင့်တွက်နည်းများ',
    solTabs: {
      dividers: 'အကန့် ညီမျှခွဲ',
      diag: 'ထောင့်မှန်/ဖြတ်',
      stair: 'လှေကားထစ်',
      arc: 'အခုံး/စက်ဝိုင်း',
      sheet: 'ပြားဧရိယာ',
    },
    divOpening: 'အပေါက် အကျယ် (mm)',
    divCount: 'အကန့် / တံခါး အရေအတွက်',
    divGap: 'ကြားအကွာ / ပြားထူ (mm)',
    divCompute: 'တစ်ကန့်စီ တွက်မည်',
    diagW: 'အကျယ် / Run (mm)',
    diagH: 'အမြင့် / Rise (mm)',
    diagCompute: 'ထောင့်ဖြတ် တွက်မည်',
    stairRiseTotal: 'စုစုပေါင်း အမြင့် (mm)',
    stairTarget: 'ထစ်တစ်ခု အမြင့်ခန့်မှန်း (mm)',
    stairCompute: 'လှေကားထစ် တွက်မည်',
    arcSpan: 'အပေါက် အကျယ် (mm)',
    arcRise: 'အခုံး အမြင့် (mm)',
    arcCompute: 'အချင်းဝက်နှင့် အခုံး တွက်မည်',
    sheetL: 'အလျား (mm)',
    sheetW: 'အနံ (mm)',
    sheetCompute: 'ဧရိယာနှင့် ပြားချပ်ရေ တွက်မည်',
    storedDims: (l, w, h) => `လျား: ${l || '—'} · နံ: ${w || '—'} · မြင့်: ${h || '—'}`,
  },
};

function txt() {
  return window.CabinetI18n?.lang === 'my' ? CALC_TEXT.my : CALC_TEXT.en;
}

function formatFeetInchesString(mm) {
  if (!Number.isFinite(mm)) return '0"';
  const sign = mm < 0 ? '-' : '';
  const totalSixteenths = Math.round(Math.abs(mm) / MM_PER_INCH * 16);
  const feet = Math.floor(totalSixteenths / 192);
  const rest = totalSixteenths - feet * 192;
  const wholeIn = Math.floor(rest / 16);
  let num = rest % 16;
  let den = 16;
  while (num > 0 && num % 2 === 0) {
    num /= 2;
    den /= 2;
  }
  const inStr = [wholeIn || (num ? '' : 0), num ? `${num}/${den}` : ''].filter(v => v !== '').join(' ');
  if (feet > 0) {
    return sign + (rest > 0 ? `${feet}' ${inStr}"` : `${feet}'`);
  }
  return `${sign}${inStr}"`;
}

function formatNum(val, decimals = 3) {
  if (!Number.isFinite(val)) return 'Error';
  const rounded = Number(val.toFixed(decimals));
  return Number.isFinite(rounded) ? String(rounded) : '0';
}

function parseConstructionToken(raw) {
  const s = String(raw || '').trim();
  if (!s) return { value: 0, kind: 'scalar' };

  // Handle explicit feet-inches e.g. 2' 7 1/2", 2ft 7in, 2-7 1/2
  const ftMatch = s.match(/^([+-]?\d+(?:\.\d+)?)\s*(?:'|ft|feet|′)\s*(.*)$/i);
  if (ftMatch) {
    const feet = Number(ftMatch[1]);
    const sign = feet < 0 ? -1 : 1;
    const rem = ftMatch[2].replace(/["″]|in\b/gi, '').trim();
    let inches = 0;
    if (rem) {
      const frac = rem.match(/^(?:(\d+)\s+)?(\d+)\/(\d+)$/);
      if (frac && Number(frac[3]) !== 0) {
        inches = Number(frac[1] || 0) + Number(frac[2]) / Number(frac[3]);
      } else {
        inches = Number(rem);
      }
    }
    if (!Number.isFinite(inches)) return null;
    return { value: (Math.abs(feet) * 12 + inches) * MM_PER_INCH * sign, kind: 'mm' };
  }

  // Handle explicit inches with optional fraction: 12 3/4", 3/8 in
  const inMatch = s.match(/^([+-]?)(?:(\d+(?:\.\d+)?)\s+)?(?:(\d+)\/(\d+)|(\d+(?:\.\d+)?))\s*(?:"|″|in|inch|inches)$/i);
  if (inMatch) {
    const sign = inMatch[1] === '-' ? -1 : 1;
    let inches = 0;
    if (inMatch[3] && Number(inMatch[4]) !== 0) {
      inches = Number(inMatch[2] || 0) + Number(inMatch[3]) / Number(inMatch[4]);
    } else {
      inches = Number(inMatch[5]);
    }
    return { value: inches * MM_PER_INCH * sign, kind: 'mm' };
  }

  // Metric suffixes
  const metricMatch = s.match(/^([+-]?\d+(?:\.\d+)?)\s*(mm|cm|m|yd|yds)$/i);
  if (metricMatch) {
    const n = Number(metricMatch[1]);
    const unit = metricMatch[2].toLowerCase();
    const scale = unit === 'mm' ? 1 : unit === 'cm' ? MM_PER_CM : unit === 'm' ? MM_PER_M : MM_PER_YARD;
    return { value: n * scale, kind: 'mm' };
  }

  // Fraction without unit -> treat in inches when display is imperial/ftin, otherwise ratio
  const fracOnly = s.match(/^([+-]?)(?:(\d+)\s+)?(\d+)\/(\d+)$/);
  if (fracOnly && Number(fracOnly[4]) !== 0) {
    const sign = fracOnly[1] === '-' ? -1 : 1;
    const val = (Number(fracOnly[2] || 0) + Number(fracOnly[3]) / Number(fracOnly[4])) * sign;
    const u = getDisplayUnits();
    if (u === 'ftin' || u === 'imperial') {
      return { value: val * MM_PER_INCH, kind: 'mm' };
    }
    return { value: val, kind: 'scalar' };
  }

  // Plain number
  const num = Number(s);
  if (!Number.isFinite(num)) return null;
  return { value: num, kind: 'scalar' };
}

class ConstructionCalculatorModal {
  constructor() {
    this.mode = 'guided';
    this.conv = false;
    this.entry = '';
    this.entryUnit = 'auto'; // 'auto' | 'mm' | 'cm' | 'm' | 'in' | 'ft' | 'yd' | 'scalar'
    this.currentValue = 0; // stored in display scalar OR mm when kind === 'mm'
    this.currentKind = 'scalar'; // 'scalar' | 'mm' | 'area_mm2' | 'vol_mm3' | 'deg'
    this.pendingOp = null;
    this.pendingVal = null;
    this.pendingKind = 'scalar';
    this.memory = { value: 0, kind: 'scalar' };
    this.dims = { l: null, w: null, h: null }; // stored in mm
    this.tri = { pitch: null, rise: null, run: null, diag: null }; // mm except pitch (deg or run/12)
    this.tape = [];
    this.targetInput = null;
    this.targetLabel = '';
    this.solutionsOpen = false;
    this.activeSolutionTab = 'dividers';
    this.tapeOpen = false;
    this._modal = null;
    this._returnFocus = null;
    this._keyHandler = this._onKeyDown.bind(this);
  }

  open({ inputEl = null, label = '' } = {}) {
    this.targetInput = inputEl;
    this.targetLabel = label || inputEl?.getAttribute?.('aria-label') || '';
    this.conv = false;
    this.solutionsOpen = false;
    this.tapeOpen = false;
    this.pendingOp = null;
    this.pendingVal = null;

    if (inputEl) {
      const isLength = inputEl.dataset?.length === 'true' || inputEl.classList?.contains('qs-val');
      if (isLength) {
        const mm = Number(inputEl.dataset.mm || parseLength(inputEl.value));
        if (Number.isFinite(mm) && mm > 0) {
          this.currentValue = mm;
          this.currentKind = 'mm';
          this.entry = formatLength(mm).replace(/["']$/g, '');
        } else {
          this.currentValue = 0;
          this.currentKind = 'mm';
          this.entry = '';
        }
      } else {
        const n = Number.parseFloat(inputEl.value);
        this.currentValue = Number.isFinite(n) ? n : 0;
        this.currentKind = 'scalar';
        this.entry = Number.isFinite(n) ? String(n) : '';
      }
    } else {
      this.currentValue = 0;
      this.currentKind = 'scalar';
      this.entry = '';
    }

    this._returnFocus = document.activeElement;
    this._renderModal();
  }

  close() {
    if (!this._modal) return;
    document.removeEventListener('keydown', this._keyHandler);
    this._modal.remove();
    this._modal = null;
    this._returnFocus?.focus?.({ preventScroll: true });
  }

  _onKeyDown(event) {
    if (!this._modal) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      if (this.solutionsOpen) {
        this.solutionsOpen = false;
        this._updateDom();
      } else if (this.tapeOpen) {
        this.tapeOpen = false;
        this._updateDom();
      } else {
        this.close();
      }
      return;
    }
    const active = document.activeElement;
    if (active && (active.tagName === 'INPUT' && active.closest('.calc-solutions-panel'))) return;

    if (/^[0-9.]$/.test(event.key)) {
      event.preventDefault();
      this._pressDigit(event.key);
    } else if (event.key === '+') {
      event.preventDefault();
      this._pressOp('+');
    } else if (event.key === '-') {
      event.preventDefault();
      this._pressOp('-');
    } else if (event.key === '*') {
      event.preventDefault();
      this._pressOp('*');
    } else if (event.key === '/') {
      event.preventDefault();
      this._pressOp('/');
    } else if (event.key === 'Enter' || event.key === '=') {
      event.preventDefault();
      this._pressEquals();
    } else if (event.key === 'Backspace') {
      event.preventDefault();
      this._pressBackspace();
    }
  }

  _renderModal() {
    if (this._modal) this._modal.remove();
    const L = txt();
    const modal = document.createElement('div');
    modal.id = 'calc-modal-backdrop';
    modal.className = 'modal-backdrop calc-backdrop';
    modal.setAttribute('data-i18n-skip', '');

    const card = document.createElement('div');
    card.className = 'modal-card calc-card';
    card.setAttribute('role', 'dialog');
    card.setAttribute('aria-modal', 'true');
    card.setAttribute('aria-label', L.title);

    modal.appendChild(card);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) this.close();
    });
    document.body.appendChild(modal);
    this._modal = modal;
    document.addEventListener('keydown', this._keyHandler);
    this._updateDom();
    card.querySelector('.calc-back-btn')?.focus();
  }

  _getCurrentMmOrScalar() {
    if (this.entry.trim() !== '') {
      const parsed = parseConstructionToken(this.entry);
      if (parsed) {
        if (parsed.kind === 'mm') return { value: parsed.value, kind: 'mm' };
        if (this.currentKind === 'mm' && this.entryUnit === 'auto') {
          const u = getDisplayUnits();
          const scale = u === 'imperial' || u === 'ftin' ? MM_PER_INCH : u === 'cm' ? MM_PER_CM : 1;
          return { value: parsed.value * scale, kind: 'mm' };
        }
        return parsed;
      }
    }
    return { value: this.currentValue, kind: this.currentKind };
  }

  _commitEntryUnit(unitScale, unitName) {
    // Converts or tags current scalar entry as length in unitName -> converts to internal mm
    const raw = this.entry.trim();
    if (raw) {
      // If user typed a fractional inches token after feet, e.g. "2' 7" and taps Inch
      const parsed = parseConstructionToken(raw);
      if (parsed && parsed.kind === 'scalar') {
        const mm = parsed.value * unitScale;
        this.currentValue = mm;
        this.currentKind = 'mm';
        this.entry = '';
        this._recordTape(`${parsed.value} ${unitName}`, formatFeetInchesString(mm) + ` (${formatNum(mm, 1)} mm)`);
        this._updateDom();
        return;
      }
    }
    // Or convert already computed mm value display preference
    if (this.currentKind === 'mm') {
      const converted = this.currentValue / unitScale;
      this.entryUnit = unitName;
      this._recordTape(`Conv → ${unitName}`, `${formatNum(converted, 3)} ${unitName}`);
      this._updateDom();
    } else {
      this.currentValue = this.currentValue * unitScale;
      this.currentKind = 'mm';
      this.entryUnit = unitName;
      this._updateDom();
    }
  }

  _pressDigit(ch) {
    if (ch === '.' && this.entry.includes('.')) return;
    if (this.entry === '0' && ch !== '.') this.entry = ch;
    else this.entry += ch;
    this._updateDom();
  }

  _pressFractionSlash() {
    if (!this.entry.trim()) return;
    if (this.entry.includes(' ')) {
      this.entry += '/';
    } else {
      // Allow writing "7 1/2" or "1/2" easily
      this.entry += '/';
    }
    this._updateDom();
  }

  _pressSpaceOrInchSep() {
    if (this.entry && !this.entry.endsWith(' ')) {
      this.entry += ' ';
      this._updateDom();
    }
  }

  _pressBackspace() {
    if (this.entry.length > 0) {
      this.entry = this.entry.slice(0, -1);
    } else {
      this.currentValue = 0;
    }
    this._updateDom();
  }

  _pressClear() {
    if (this.conv) {
      this._pressClearAll();
      return;
    }
    this.entry = '';
    this.currentValue = 0;
    this.entryUnit = 'auto';
    if (!this.pendingOp) this.currentKind = 'scalar';
    this._updateDom();
  }

  _pressClearAll() {
    this.entry = '';
    this.currentValue = 0;
    this.currentKind = 'scalar';
    this.entryUnit = 'auto';
    this.pendingOp = null;
    this.pendingVal = null;
    this.conv = false;
    this.dims = { l: null, w: null, h: null };
    this.tri = { pitch: null, rise: null, run: null, diag: null };
    this._updateDom();
  }

  _pressSign() {
    if (this.entry.trim()) {
      if (this.entry.startsWith('-')) this.entry = this.entry.slice(1);
      else this.entry = '-' + this.entry;
    } else {
      this.currentValue = -this.currentValue;
    }
    this._updateDom();
  }

  _pressPercent() {
    const cur = this._getCurrentMmOrScalar();
    if (this.pendingOp && this.pendingVal !== null && (this.pendingOp === '+' || this.pendingOp === '-')) {
      const pctVal = this.pendingVal * (cur.value / 100);
      this.currentValue = pctVal;
      this.currentKind = this.pendingKind;
      this.entry = '';
    } else {
      this.currentValue = cur.value / 100;
      this.currentKind = cur.kind;
      this.entry = '';
    }
    this._updateDom();
  }

  _pressSquareOrSqrt(isSqrt) {
    const cur = this._getCurrentMmOrScalar();
    if (isSqrt) {
      if (cur.value < 0) return;
      if (cur.kind === 'area_mm2') {
        this.currentValue = Math.sqrt(cur.value);
        this.currentKind = 'mm';
      } else {
        this.currentValue = Math.sqrt(cur.value);
        this.currentKind = cur.kind;
      }
      this._recordTape(`√(${formatNum(cur.value, 2)})`, formatNum(this.currentValue, 3));
    } else {
      if (cur.kind === 'mm') {
        this.currentValue = cur.value * cur.value;
        this.currentKind = 'area_mm2';
      } else {
        this.currentValue = cur.value * cur.value;
        this.currentKind = cur.kind;
      }
      this._recordTape(`(${formatNum(cur.value, 2)})²`, formatNum(this.currentValue, 2));
    }
    this.entry = '';
    this._updateDom();
  }

  _pressReciprocal() {
    const cur = this._getCurrentMmOrScalar();
    if (cur.value === 0) return;
    this.currentValue = 1 / cur.value;
    this.currentKind = 'scalar';
    this.entry = '';
    this._recordTape(`1 / ${formatNum(cur.value, 3)}`, formatNum(this.currentValue, 5));
    this._updateDom();
  }

  _pressPi() {
    this.currentValue = Math.PI;
    this.currentKind = 'scalar';
    this.entry = '';
    this._updateDom();
  }

  _pressOp(op) {
    if (this.conv) {
      if (op === '/') { this._pressReciprocal(); this.conv = false; return; }
      if (op === '*') { this._pressClearAll(); return; }
      if (op === '-') { this._pressSign(); this.conv = false; return; }
      if (op === '+') { this._pressPi(); this.conv = false; return; }
    }
    if (this.pendingOp && this.entry.trim() !== '') {
      this._pressEquals();
    } else {
      const cur = this._getCurrentMmOrScalar();
      this.currentValue = cur.value;
      this.currentKind = cur.kind;
      this.entry = '';
    }
    this.pendingOp = op;
    this.pendingVal = this.currentValue;
    this.pendingKind = this.currentKind;
    this._updateDom();
  }

  _pressEquals() {
    if (this.conv) {
      this.tapeOpen = !this.tapeOpen;
      this.conv = false;
      this._updateDom();
      return;
    }
    if (!this.pendingOp || this.pendingVal === null) {
      const cur = this._getCurrentMmOrScalar();
      this.currentValue = cur.value;
      this.currentKind = cur.kind;
      this.entry = '';
      this._updateDom();
      return;
    }
    const right = this._getCurrentMmOrScalar();
    let a = this.pendingVal;
    let b = right.value;
    let kindA = this.pendingKind;
    let kindB = right.kind;
    let res = 0;
    let resKind = 'scalar';

    if (this.pendingOp === '+' || this.pendingOp === '-') {
      // Align scalar operand to mm if one side is mm
      if (kindA === 'mm' && kindB === 'scalar') {
        const u = getDisplayUnits();
        b = b * (u === 'imperial' || u === 'ftin' ? MM_PER_INCH : u === 'cm' ? MM_PER_CM : 1);
        kindB = 'mm';
      } else if (kindB === 'mm' && kindA === 'scalar') {
        const u = getDisplayUnits();
        a = a * (u === 'imperial' || u === 'ftin' ? MM_PER_INCH : u === 'cm' ? MM_PER_CM : 1);
        kindA = 'mm';
      }
      res = this.pendingOp === '+' ? a + b : a - b;
      resKind = kindA === 'mm' ? 'mm' : kindA;
    } else if (this.pendingOp === '*') {
      if (kindA === 'mm' && kindB === 'mm') {
        res = a * b;
        resKind = 'area_mm2';
      } else if (kindA === 'area_mm2' && kindB === 'mm') {
        res = a * b;
        resKind = 'vol_mm3';
      } else {
        res = a * b;
        resKind = kindA === 'mm' || kindB === 'mm' ? 'mm' : kindA;
      }
    } else if (this.pendingOp === '/') {
      if (b === 0) {
        this.entry = '0';
        this.pendingOp = null;
        this.pendingVal = null;
        this._updateDom();
        return;
      }
      res = a / b;
      if (kindA === 'mm' && kindB === 'mm') {
        resKind = 'scalar';
      } else if (kindA === 'area_mm2' && kindB === 'mm') {
        resKind = 'mm';
      } else if (kindA === 'vol_mm3' && kindB === 'mm') {
        resKind = 'area_mm2';
      } else {
        resKind = kindA;
      }
    }

    const opSym = { '+': '+', '-': '−', '*': '×', '/': '÷' }[this.pendingOp];
    this._recordTape(
      `${this._shortVal(a, kindA)} ${opSym} ${this._shortVal(b, kindB)}`,
      this._shortVal(res, resKind),
    );
    this.currentValue = res;
    this.currentKind = resKind;
    this.entry = '';
    this.pendingOp = null;
    this.pendingVal = null;
    this._updateDom();
  }

  _shortVal(v, kind) {
    if (kind === 'mm') return `${formatNum(v, 1)} mm`;
    if (kind === 'area_mm2') return `${formatNum(v / 1e6, 3)} m²`;
    if (kind === 'vol_mm3') return `${formatNum(v / 1e9, 4)} m³`;
    return formatNum(v, 3);
  }

  _recordTape(expr, result) {
    this.tape.unshift({ expr, result });
    if (this.tape.length > 24) this.tape.length = 24;
  }

  _memoryAction(action) {
    const cur = this._getCurrentMmOrScalar();
    if (action === 'MC') {
      this.memory = { value: 0, kind: 'scalar' };
    } else if (action === 'MR') {
      this.currentValue = this.memory.value;
      this.currentKind = this.memory.kind;
      this.entry = '';
    } else if (action === 'M+') {
      if (this.memory.value === 0) this.memory.kind = cur.kind;
      this.memory.value += cur.value;
      this.entry = '';
    } else if (action === 'M-') {
      if (this.memory.value === 0) this.memory.kind = cur.kind;
      this.memory.value -= cur.value;
      this.entry = '';
    }
    this._updateDom();
  }

  _classicDimensionAction(dimKey) {
    const cur = this._getCurrentMmOrScalar();
    if (this.conv) {
      // Area or Volume shortcuts
      if (dimKey === 'l' && this.dims.l && this.dims.w) {
        this.currentValue = this.dims.l * this.dims.w;
        this.currentKind = 'area_mm2';
        this.entry = '';
      } else if (dimKey === 'h' && this.dims.l && this.dims.w && this.dims.h) {
        this.currentValue = this.dims.l * this.dims.w * this.dims.h;
        this.currentKind = 'vol_mm3';
        this.entry = '';
      }
      this.conv = false;
      this._updateDom();
      return;
    }

    const mmVal = cur.kind === 'mm'
      ? cur.value
      : cur.value * ((getDisplayUnits() === 'imperial' || getDisplayUnits() === 'ftin') ? MM_PER_INCH : getDisplayUnits() === 'cm' ? MM_PER_CM : 1);

    if (mmVal > 0 && (this.entry.trim() !== '' || cur.value !== 0)) {
      this.dims[dimKey] = mmVal;
      this.currentValue = mmVal;
      this.currentKind = 'mm';
      this.entry = '';
      if (this.dims.l && this.dims.w && this.dims.h) {
        this._recordTape('L×W×H Vol', `${formatNum((this.dims.l * this.dims.w * this.dims.h) / 1e9, 4)} m³`);
      } else if (this.dims.l && this.dims.w) {
        this._recordTape('L×W Area', `${formatNum((this.dims.l * this.dims.w) / 1e6, 3)} m²`);
      }
    } else if (this.dims[dimKey]) {
      this.currentValue = this.dims[dimKey];
      this.currentKind = 'mm';
      this.entry = '';
    }
    this._updateDom();
  }

  _classicTriangleAction(triKey) {
    const cur = this._getCurrentMmOrScalar();
    if (this.entry.trim() !== '' || cur.value > 0) {
      const mmVal = triKey === 'pitch'
        ? cur.value
        : (cur.kind === 'mm' ? cur.value : cur.value * ((getDisplayUnits() === 'imperial' || getDisplayUnits() === 'ftin') ? MM_PER_INCH : getDisplayUnits() === 'cm' ? MM_PER_CM : 1));
      this.tri[triKey] = mmVal;
      this.entry = '';
    }

    const { rise, run, diag, pitch } = this.tri;
    if (triKey === 'diag' && rise && run) {
      this.tri.diag = Math.hypot(rise, run);
      this.currentValue = this.tri.diag;
      this.currentKind = 'mm';
      this._recordTape(`Diag(${formatNum(run, 0)}, ${formatNum(rise, 0)})`, `${formatNum(this.tri.diag, 1)} mm`);
    } else if (triKey === 'pitch' && rise && run) {
      const deg = (Math.atan2(rise, run) * 180) / Math.PI;
      this.tri.pitch = deg;
      this.currentValue = deg;
      this.currentKind = 'deg';
      this._recordTape('Pitch', `${formatNum(deg, 2)}° (${formatNum((rise / run) * 12, 2)}/12)`);
    } else if (triKey === 'rise' && run && pitch) {
      this.tri.rise = Math.tan((pitch * Math.PI) / 180) * run;
      this.currentValue = this.tri.rise;
      this.currentKind = 'mm';
    } else if (triKey === 'run' && rise && pitch && Math.tan((pitch * Math.PI) / 180) !== 0) {
      this.tri.run = rise / Math.tan((pitch * Math.PI) / 180);
      this.currentValue = this.tri.run;
      this.currentKind = 'mm';
    } else if (this.tri[triKey] != null) {
      this.currentValue = this.tri[triKey];
      this.currentKind = triKey === 'pitch' ? 'deg' : 'mm';
    }
    this.conv = false;
    this._updateDom();
  }

  _applyResultToField() {
    if (!this.targetInput) return;
    const cur = this._getCurrentMmOrScalar();
    let finalVal;
    if (this.targetInput.dataset?.length === 'true' || this.targetInput.classList?.contains('qs-val')) {
      let mm = cur.value;
      if (cur.kind !== 'mm') {
        const u = getDisplayUnits();
        const scale = u === 'imperial' || u === 'ftin' ? MM_PER_INCH : u === 'cm' ? MM_PER_CM : 1;
        mm = cur.value * scale;
      }
      mm = Math.max(0, mm);
      finalVal = formatLength(mm);
      if (this.targetInput.dataset?.length === 'true') {
        this.targetInput.dataset.mm = String(mm);
      }
    } else {
      finalVal = String(Number(cur.value.toFixed(4)));
    }
    this.targetInput.value = finalVal;
    delete this.targetInput.dataset.unset;
    this.targetInput.dispatchEvent(new Event('input', { bubbles: true }));
    this.targetInput.dispatchEvent(new Event('change', { bubbles: true }));
    this.close();
  }

  _getDisplayMain() {
    if (this.entry.trim() !== '') return this.entry;
    if (this.currentKind === 'area_mm2') {
      return `${formatNum(this.currentValue / 1e6, 3)} m²`;
    }
    if (this.currentKind === 'vol_mm3') {
      return `${formatNum(this.currentValue / 1e9, 4)} m³`;
    }
    if (this.currentKind === 'deg') {
      return `${formatNum(this.currentValue, 2)}°`;
    }
    if (this.currentKind === 'mm') {
      if (this.entryUnit === 'cm') return `${formatNum(this.currentValue / MM_PER_CM, 2)} cm`;
      if (this.entryUnit === 'm') return `${formatNum(this.currentValue / MM_PER_M, 3)} m`;
      if (this.entryUnit === 'yd') return `${formatNum(this.currentValue / MM_PER_YARD, 3)} yd`;
      if (this.entryUnit === 'in') return `${formatNum(this.currentValue / MM_PER_INCH, 3)} in`;
      if (this.entryUnit === 'ft') return formatFeetInchesString(this.currentValue);
      if (this.entryUnit === 'mm') return `${formatNum(this.currentValue, 2)} mm`;
      const disp = getDisplayUnits();
      if (disp === 'ftin') return formatFeetInchesString(this.currentValue);
      if (disp === 'imperial') return `${formatNum(this.currentValue / MM_PER_INCH, 3)} in`;
      if (disp === 'cm') return `${formatNum(this.currentValue / MM_PER_CM, 2)} cm`;
      return `${formatNum(this.currentValue, 2)} mm`;
    }
    return formatNum(this.currentValue, 4);
  }

  _getCrossConversionLine() {
    const cur = this._getCurrentMmOrScalar();
    if (cur.kind === 'area_mm2') {
      const sqFt = cur.value / (MM_PER_FOOT * MM_PER_FOOT);
      return `${formatNum(sqFt, 2)} sq ft · ${formatNum(cur.value / 1e6, 3)} m²`;
    }
    if (cur.kind === 'vol_mm3') {
      const cuFt = cur.value / (MM_PER_FOOT ** 3);
      return `${formatNum(cuFt, 2)} cu ft · ${formatNum(cur.value / 1e9, 4)} m³`;
    }
    let mm = cur.value;
    if (cur.kind !== 'mm') {
      const u = getDisplayUnits();
      const scale = u === 'imperial' || u === 'ftin' ? MM_PER_INCH : u === 'cm' ? MM_PER_CM : 1;
      mm = cur.value * scale;
    }
    return `${formatFeetInchesString(mm)}  ·  ${formatNum(mm, 1)} mm  ·  ${formatNum(mm / 10, 2)} cm`;
  }

  _updateDom() {
    if (!this._modal) return;
    const L = txt();
    const card = this._modal.querySelector('.calc-card');
    if (!card) return;

    const opSym = this.pendingOp ? { '+': '+', '-': '−', '*': '×', '/': '÷' }[this.pendingOp] : '';
    const exprLine = this.pendingOp && this.pendingVal != null
      ? `${this._shortVal(this.pendingVal, this.pendingKind)} ${opSym}`
      : (this.conv ? L.convActive : (this.dims.l || this.dims.w || this.dims.h
        ? L.storedDims(
          this.dims.l ? formatLength(this.dims.l) : '',
          this.dims.w ? formatLength(this.dims.w) : '',
          this.dims.h ? formatLength(this.dims.h) : '',
        )
        : L.subtitle));

    const applyLabel = this.targetLabel ? `${L.applyPrefix} ${this.targetLabel}` : L.applyDefault;

    card.innerHTML = `
      <div class="calc-head">
        <button type="button" class="calc-icon-btn calc-back-btn" data-calc-close aria-label="${L.close}">
          <i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
        </button>
        <div class="calc-head-title">
          <h4>${L.title}</h4>
          <p>${L.subtitle}</p>
        </div>
        ${this.targetInput ? `
          <button type="button" class="calc-icon-btn calc-kbd-btn" data-calc-manual-kbd aria-label="${L.typeDirectly}" title="${L.typeDirectly}">
            <i class="fa-regular fa-keyboard" aria-hidden="true"></i>
          </button>
        ` : ''}
        <button type="button" class="calc-help-pill" data-calc-help>
          <i class="fa-regular fa-circle-question" aria-hidden="true"></i>
          <span>${L.help}</span>
        </button>
      </div>

      <div class="calc-mode-bar" role="tablist" aria-label="Calculator mode">
        <button type="button" role="tab" aria-selected="${this.mode === 'guided'}" data-calc-mode="guided">${L.guided}</button>
        <button type="button" role="tab" aria-selected="${this.mode === 'classic'}" data-calc-mode="classic">${L.classic}</button>
      </div>

      <div class="calc-lcd">
        <div class="calc-lcd-top">
          <span class="calc-lcd-expr">${this._esc(exprLine)}</span>
          <span class="calc-lcd-flags">
            ${this.memory.value !== 0 ? '<em>M</em>' : ''}
            ${this.conv ? '<em class="conv-flag">CONV</em>' : ''}
          </span>
        </div>
        <div class="calc-lcd-main">${this._esc(this._getDisplayMain())}</div>
        <div class="calc-lcd-sub">${this._esc(this._getCrossConversionLine())}</div>
      </div>

      ${this.targetInput ? `
        <div class="calc-apply-bar">
          <button type="button" class="calc-apply-btn" data-calc-apply>
            <i class="fa-solid fa-check" aria-hidden="true"></i>
            <span>${this._esc(applyLabel)}</span>
          </button>
        </div>
      ` : ''}

      <div class="calc-body">
        ${this.mode === 'guided' ? this._renderGuidedMarkup(L) : this._renderClassicMarkup(L)}
        ${this.solutionsOpen ? this._renderSolutionsMarkup(L) : ''}
        ${this.tapeOpen ? this._renderTapeMarkup(L) : ''}
      </div>
    `;

    this._bindCardEvents(card);
  }

  _renderGuidedMarkup(L) {
    return `
      <button type="button" class="calc-solutions-banner${this.solutionsOpen ? ' open' : ''}" data-calc-toggle-solutions>
        <i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i>
        <span>${L.solutionsBtn}</span>
        <i class="fa-solid ${this.solutionsOpen ? 'fa-chevron-up' : 'fa-chevron-down'}" aria-hidden="true"></i>
      </button>

      <div class="calc-chip-row calc-unit-chips">
        <button type="button" data-calc-unit="ft">Feet</button>
        <button type="button" data-calc-unit="in">Inch</button>
        <button type="button" data-calc-frac>/</button>
        <button type="button" data-calc-unit="yd">Yds</button>
        <button type="button" data-calc-unit="m">m</button>
        <button type="button" data-calc-unit="cm">cm</button>
        <button type="button" data-calc-unit="mm">mm</button>
      </div>

      <div class="calc-chip-row calc-fn-chips">
        <button type="button" data-calc-action="sq">x²</button>
        <button type="button" data-calc-action="sqrt">√</button>
        <button type="button" data-calc-mem="M+">M+</button>
        <button type="button" data-calc-mem="M-">M-</button>
        <button type="button" data-calc-mem="MR">MR</button>
        <button type="button" data-calc-mem="MC">MC</button>
      </div>

      <div class="calc-guided-grid">
        <button type="button" class="ck-clear" data-calc-action="clear">C</button>
        <button type="button" class="ck-fn" data-calc-action="back" aria-label="Backspace"><i class="fa-solid fa-delete-left" aria-hidden="true"></i></button>
        <button type="button" class="ck-fn" data-calc-action="pct">%</button>
        <button type="button" class="ck-op" data-calc-op="/">÷</button>

        <button type="button" class="ck-num" data-calc-digit="7">7</button>
        <button type="button" class="ck-num" data-calc-digit="8">8</button>
        <button type="button" class="ck-num" data-calc-digit="9">9</button>
        <button type="button" class="ck-op" data-calc-op="*">×</button>

        <button type="button" class="ck-num" data-calc-digit="4">4</button>
        <button type="button" class="ck-num" data-calc-digit="5">5</button>
        <button type="button" class="ck-num" data-calc-digit="6">6</button>
        <button type="button" class="ck-op" data-calc-op="-">−</button>

        <button type="button" class="ck-num" data-calc-digit="1">1</button>
        <button type="button" class="ck-num" data-calc-digit="2">2</button>
        <button type="button" class="ck-num" data-calc-digit="3">3</button>
        <button type="button" class="ck-op" data-calc-op="+">+</button>

        <button type="button" class="ck-fn" data-calc-action="sign">±</button>
        <button type="button" class="ck-num" data-calc-digit="0">0</button>
        <button type="button" class="ck-num" data-calc-digit=".">.</button>
        <button type="button" class="ck-eq" data-calc-action="eq">=</button>
      </div>
    `;
  }

  _renderClassicMarkup() {
    const key = (cls, primary, secondary, attrs) => `
      <button type="button" class="${cls}" ${attrs}>
        ${secondary ? `<span class="ck-sub">${secondary}</span>` : ''}
        <span class="ck-main">${primary}</span>
      </button>
    `;
    return `
      <div class="calc-classic-grid${this.conv ? ' is-conv' : ''}">
        ${key('ck-fn', 'Pitch', 'Slope%', 'data-calc-tri="pitch"')}
        ${key('ck-fn', 'Rise', 'R/Wall', 'data-calc-tri="rise"')}
        ${key('ck-fn', 'Run', 'Poly', 'data-calc-tri="run"')}
        ${key('ck-fn', 'Diag', 'Roof', 'data-calc-tri="diag"')}
        ${key('ck-fn', 'Stair', 'Riser', 'data-calc-sol-open="stair"')}

        ${key('ck-fn', 'Length', 'Area', 'data-calc-dim="l"')}
        ${key('ck-fn', 'Width', 'Divide', 'data-calc-dim="w"')}
        ${key('ck-fn', 'Height', 'Vol', 'data-calc-dim="h"')}
        ${key('ck-fn', '%', 'x²', 'data-calc-action="pct-conv"')}
        ${key('ck-fn', 'Arc', 'Radius', 'data-calc-sol-open="arc"')}

        ${key('ck-unit', 'Feet', 'm', 'data-calc-unit-conv="ft:m"')}
        ${key('ck-unit', 'Inch', 'cm', 'data-calc-unit-conv="in:cm"')}
        ${key('ck-unit', '/', 'Space', 'data-calc-frac-or-space')}
        ${key('ck-unit', 'Yds', 'mm', 'data-calc-unit-conv="yd:mm"')}
        ${key('ck-conv' + (this.conv ? ' active' : ''), 'Conv', 'Shift', 'data-calc-action="conv"')}

        ${key('ck-num', '7', 'cm', 'data-calc-digit-conv="7:cm"')}
        ${key('ck-num', '8', 'bd ft', 'data-calc-digit="8"')}
        ${key('ck-num', '9', 'mm', 'data-calc-digit-conv="9:mm"')}
        ${key('ck-op', '÷', '1/x', 'data-calc-op="/"')}
        ${key('ck-clear', 'Clear', 'Clr All', 'data-calc-action="clear"')}

        ${key('ck-num', '4', '', 'data-calc-digit="4"')}
        ${key('ck-num', '5', '', 'data-calc-digit="5"')}
        ${key('ck-num', '6', '', 'data-calc-digit="6"')}
        ${key('ck-op', '×', '√x', 'data-calc-op-sqrt="*"')}
        ${key('ck-fn', 'Rcl', 'MC', 'data-calc-mem-conv="MR:MC"')}

        ${key('ck-num', '1', '', 'data-calc-digit="1"')}
        ${key('ck-num', '2', '', 'data-calc-digit="2"')}
        ${key('ck-num', '3', '', 'data-calc-digit="3"')}
        ${key('ck-op', '−', '±', 'data-calc-op="-"')}
        ${key('ck-fn', 'M+', 'M−', 'data-calc-mem-conv="M+:M-"')}

        ${key('ck-num', '0', '⌫', 'data-calc-zero-back')}
        ${key('ck-num', '.', 'Sol', 'data-calc-dot-sol')}
        ${key('ck-eq', '=', 'Tape', 'data-calc-action="eq"')}
        ${key('ck-op', '+', 'π', 'data-calc-op="+"')}
        ${key('ck-fn', 'Copy', 'Sheet', 'data-calc-copy-or-sheet')}
      </div>
    `;
  }

  _renderSolutionsMarkup(L) {
    const t = L.solTabs;
    let body = '';
    if (this.activeSolutionTab === 'dividers') {
      body = `
        <div class="calc-sol-fields">
          <label><span>${L.divOpening}</span><input type="number" id="sol-div-open" value="${this.currentKind === 'mm' && this.currentValue > 0 ? Math.round(this.currentValue) : 800}"></label>
          <label><span>${L.divCount}</span><input type="number" id="sol-div-cnt" value="2" min="1"></label>
          <label><span>${L.divGap}</span><input type="number" id="sol-div-gap" value="3" min="0" step="0.5"></label>
        </div>
        <button type="button" class="calc-sol-run" data-sol-run="dividers">${L.divCompute}</button>
      `;
    } else if (this.activeSolutionTab === 'diag') {
      body = `
        <div class="calc-sol-fields">
          <label><span>${L.diagW}</span><input type="number" id="sol-diag-w" value="800"></label>
          <label><span>${L.diagH}</span><input type="number" id="sol-diag-h" value="720"></label>
        </div>
        <button type="button" class="calc-sol-run" data-sol-run="diag">${L.diagCompute}</button>
      `;
    } else if (this.activeSolutionTab === 'stair') {
      body = `
        <div class="calc-sol-fields">
          <label><span>${L.stairRiseTotal}</span><input type="number" id="sol-stair-rise" value="2700"></label>
          <label><span>${L.stairTarget}</span><input type="number" id="sol-stair-target" value="180"></label>
        </div>
        <button type="button" class="calc-sol-run" data-sol-run="stair">${L.stairCompute}</button>
      `;
    } else if (this.activeSolutionTab === 'arc') {
      body = `
        <div class="calc-sol-fields">
          <label><span>${L.arcSpan}</span><input type="number" id="sol-arc-span" value="600"></label>
          <label><span>${L.arcRise}</span><input type="number" id="sol-arc-rise" value="80"></label>
        </div>
        <button type="button" class="calc-sol-run" data-sol-run="arc">${L.arcCompute}</button>
      `;
    } else {
      body = `
        <div class="calc-sol-fields">
          <label><span>${L.sheetL}</span><input type="number" id="sol-sh-l" value="1220"></label>
          <label><span>${L.sheetW}</span><input type="number" id="sol-sh-w" value="2440"></label>
        </div>
        <button type="button" class="calc-sol-run" data-sol-run="sheet">${L.sheetCompute}</button>
      `;
    }

    return `
      <div class="calc-solutions-panel">
        <div class="calc-sol-tabs">
          ${Object.entries(t).map(([id, label]) => `
            <button type="button" class="${this.activeSolutionTab === id ? 'active' : ''}" data-sol-tab="${id}">${label}</button>
          `).join('')}
        </div>
        ${body}
      </div>
    `;
  }

  _renderTapeMarkup(L) {
    return `
      <div class="calc-tape-panel">
        <div class="calc-tape-head">
          <strong>${L.tapeTitle}</strong>
          <button type="button" data-calc-clear-tape>${L.clearTape}</button>
        </div>
        ${this.tape.length
          ? `<ul>${this.tape.map(row => `<li><span>${this._esc(row.expr)}</span><strong>= ${this._esc(row.result)}</strong></li>`).join('')}</ul>`
          : `<p>${L.noTape}</p>`}
      </div>
    `;
  }

  _bindCardEvents(card) {
    card.querySelector('[data-calc-close]')?.addEventListener('click', () => this.close());
    card.querySelector('[data-calc-manual-kbd]')?.addEventListener('click', () => {
      const target = this.targetInput;
      this.close();
      if (target && typeof target.focus === 'function') {
        target.dataset.skipAutoCalcOnce = '1';
        target.addEventListener('blur', () => {
          delete target.dataset.skipAutoCalcOnce;
        }, { once: true });
        requestAnimationFrame(() => {
          target.focus();
          target.select?.();
        });
      }
    });
    card.querySelector('[data-calc-help]')?.addEventListener('click', () => {
      window.CabinetGuide?.open?.('calculator');
    });
    card.querySelector('[data-calc-apply]')?.addEventListener('click', () => this._applyResultToField());

    for (const btn of card.querySelectorAll('[data-calc-mode]')) {
      btn.addEventListener('click', () => {
        this.mode = btn.dataset.calcMode;
        this.conv = false;
        this._updateDom();
      });
    }

    card.querySelector('[data-calc-toggle-solutions]')?.addEventListener('click', () => {
      this.solutionsOpen = !this.solutionsOpen;
      this._updateDom();
    });

    for (const btn of card.querySelectorAll('[data-calc-digit]')) {
      btn.addEventListener('click', () => this._pressDigit(btn.dataset.calcDigit));
    }
    for (const btn of card.querySelectorAll('[data-calc-digit-conv]')) {
      btn.addEventListener('click', () => {
        const [digit, unit] = btn.dataset.calcDigitConv.split(':');
        if (this.conv) {
          this.conv = false;
          this._commitEntryUnit(unit === 'cm' ? MM_PER_CM : 1, unit);
        } else {
          this._pressDigit(digit);
        }
      });
    }
    for (const btn of card.querySelectorAll('[data-calc-op]')) {
      btn.addEventListener('click', () => this._pressOp(btn.dataset.calcOp));
    }
    for (const btn of card.querySelectorAll('[data-calc-op-sqrt]')) {
      btn.addEventListener('click', () => {
        if (this.conv) {
          this.conv = false;
          this._pressSquareOrSqrt(true);
        } else {
          this._pressOp('*');
        }
      });
    }
    card.querySelector('[data-calc-frac]')?.addEventListener('click', () => this._pressFractionSlash());
    card.querySelector('[data-calc-frac-or-space]')?.addEventListener('click', () => {
      if (this.conv) {
        this.conv = false;
        this._pressSpaceOrInchSep();
      } else {
        this._pressFractionSlash();
      }
    });

    for (const btn of card.querySelectorAll('[data-calc-unit]')) {
      btn.addEventListener('click', () => {
        const u = btn.dataset.calcUnit;
        const scales = { ft: MM_PER_FOOT, in: MM_PER_INCH, yd: MM_PER_YARD, m: MM_PER_M, cm: MM_PER_CM, mm: 1 };
        this._commitEntryUnit(scales[u] || 1, u);
      });
    }
    for (const btn of card.querySelectorAll('[data-calc-unit-conv]')) {
      btn.addEventListener('click', () => {
        const [pri, sec] = btn.dataset.calcUnitConv.split(':');
        const u = this.conv ? sec : pri;
        this.conv = false;
        const scales = { ft: MM_PER_FOOT, in: MM_PER_INCH, yd: MM_PER_YARD, m: MM_PER_M, cm: MM_PER_CM, mm: 1 };
        this._commitEntryUnit(scales[u] || 1, u);
      });
    }

    for (const btn of card.querySelectorAll('[data-calc-mem]')) {
      btn.addEventListener('click', () => this._memoryAction(btn.dataset.calcMem));
    }
    for (const btn of card.querySelectorAll('[data-calc-mem-conv]')) {
      btn.addEventListener('click', () => {
        const [pri, sec] = btn.dataset.calcMemConv.split(':');
        const act = this.conv ? sec : pri;
        this.conv = false;
        this._memoryAction(act);
      });
    }

    for (const btn of card.querySelectorAll('[data-calc-dim]')) {
      btn.addEventListener('click', () => this._classicDimensionAction(btn.dataset.calcDim));
    }
    for (const btn of card.querySelectorAll('[data-calc-tri]')) {
      btn.addEventListener('click', () => this._classicTriangleAction(btn.dataset.calcTri));
    }
    for (const btn of card.querySelectorAll('[data-calc-sol-open]')) {
      btn.addEventListener('click', () => {
        this.activeSolutionTab = btn.dataset.calcSolOpen;
        this.solutionsOpen = true;
        this.conv = false;
        this._updateDom();
      });
    }
    card.querySelector('[data-calc-zero-back]')?.addEventListener('click', () => {
      if (this.conv) { this.conv = false; this._pressBackspace(); } else { this._pressDigit('0'); }
    });
    card.querySelector('[data-calc-dot-sol]')?.addEventListener('click', () => {
      if (this.conv) { this.conv = false; this.solutionsOpen = !this.solutionsOpen; this._updateDom(); }
      else { this._pressDigit('.'); }
    });
    card.querySelector('[data-calc-copy-or-sheet]')?.addEventListener('click', () => {
      if (this.conv) {
        this.conv = false;
        this.activeSolutionTab = 'sheet';
        this.solutionsOpen = true;
        this._updateDom();
        return;
      }
      navigator.clipboard?.writeText?.(this._getDisplayMain()).catch(() => {});
      const btn = card.querySelector('[data-calc-copy-or-sheet] .ck-main');
      if (btn) btn.textContent = txt().copied;
    });

    for (const btn of card.querySelectorAll('[data-calc-action]')) {
      btn.addEventListener('click', () => {
        const act = btn.dataset.calcAction;
        if (act === 'clear') this._pressClear();
        else if (act === 'back') this._pressBackspace();
        else if (act === 'pct') this._pressPercent();
        else if (act === 'pct-conv') {
          if (this.conv) { this.conv = false; this._pressSquareOrSqrt(false); } else this._pressPercent();
        }
        else if (act === 'sq') this._pressSquareOrSqrt(false);
        else if (act === 'sqrt') this._pressSquareOrSqrt(true);
        else if (act === 'sign') this._pressSign();
        else if (act === 'eq') this._pressEquals();
        else if (act === 'conv') { this.conv = !this.conv; this._updateDom(); }
      });
    }

    for (const btn of card.querySelectorAll('[data-sol-tab]')) {
      btn.addEventListener('click', () => {
        this.activeSolutionTab = btn.dataset.solTab;
        this._updateDom();
      });
    }
    card.querySelector('[data-sol-run]')?.addEventListener('click', (e) => {
      this._runSolution(e.currentTarget.dataset.solRun, card);
    });
    card.querySelector('[data-calc-clear-tape]')?.addEventListener('click', () => {
      this.tape = [];
      this._updateDom();
    });
  }

  _runSolution(kind, card) {
    if (kind === 'dividers') {
      const opening = Number(card.querySelector('#sol-div-open')?.value || 0);
      const cnt = Math.max(1, Number(card.querySelector('#sol-div-cnt')?.value || 1));
      const gap = Math.max(0, Number(card.querySelector('#sol-div-gap')?.value || 0));
      const each = (opening - Math.max(0, cnt - 1) * gap) / cnt;
      this.currentValue = each;
      this.currentKind = 'mm';
      this.entry = '';
      this._recordTape(`(${opening} - ${cnt - 1}×${gap}) ÷ ${cnt}`, `${formatNum(each, 1)} mm`);
    } else if (kind === 'diag') {
      const w = Number(card.querySelector('#sol-diag-w')?.value || 0);
      const h = Number(card.querySelector('#sol-diag-h')?.value || 0);
      const d = Math.hypot(w, h);
      this.currentValue = d;
      this.currentKind = 'mm';
      this.entry = '';
      this._recordTape(`Diag(${w}×${h})`, `${formatNum(d, 1)} mm`);
    } else if (kind === 'stair') {
      const total = Number(card.querySelector('#sol-stair-rise')?.value || 2700);
      const target = Math.max(50, Number(card.querySelector('#sol-stair-target')?.value || 180));
      const count = Math.max(1, Math.round(total / target));
      const riser = total / count;
      this.currentValue = riser;
      this.currentKind = 'mm';
      this.entry = '';
      this._recordTape(`${count} risers`, `${formatNum(riser, 1)} mm/step`);
    } else if (kind === 'arc') {
      const span = Number(card.querySelector('#sol-arc-span')?.value || 600);
      const rise = Math.max(1, Number(card.querySelector('#sol-arc-rise')?.value || 80));
      const radius = (rise / 2) + ((span * span) / (8 * rise));
      this.currentValue = radius;
      this.currentKind = 'mm';
      this.entry = '';
      this._recordTape(`Arch(${span}, ${rise})`, `R = ${formatNum(radius, 1)} mm`);
    } else if (kind === 'sheet') {
      const l = Number(card.querySelector('#sol-sh-l')?.value || 1220);
      const w = Number(card.querySelector('#sol-sh-w')?.value || 2440);
      this.currentValue = l * w;
      this.currentKind = 'area_mm2';
      this.entry = '';
      this._recordTape(`${l}×${w}`, `${formatNum((l * w) / 1e6, 2)} m²`);
    }
    this.solutionsOpen = false;
    this._updateDom();
  }

  _esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  }
}

const instance = new ConstructionCalculatorModal();

export function openCalculatorForInput(inputEl, label = '') {
  instance.open({ inputEl, label });
}

export function openStandaloneCalculator() {
  instance.open({});
}

let autoCalcInputsBound = false;

export function enableAutoCalcInputs() {
  if (autoCalcInputsBound || typeof globalThis.document === 'undefined') return;
  autoCalcInputsBound = true;

  document.addEventListener('click', (event) => {
    if (instance._modal) return;
    const target = event.target;
    if (!(target instanceof HTMLInputElement)) return;
    if (target.readOnly || target.disabled) return;
    if (target.dataset.skipAutoCalcOnce === '1') return;
    if (target.closest('#calc-modal-backdrop, #guide-modal-backdrop, #cut-guide, #reset-settings-modal')) return;
    if (target.closest('#app[data-calc-auto="false"]')) return;
    if (target.classList.contains('project-tab-rename')) return;
    if (target.dataset.holeList !== undefined) return;

    const type = (target.type || 'text').toLowerCase();
    if (['checkbox', 'radio', 'range', 'file', 'hidden', 'button', 'submit'].includes(type)) return;
    const eligible = type === 'number' || target.dataset.length === 'true' || target.classList.contains('qs-val');
    if (!eligible) return;

    event.preventDefault();
    target.blur();

    const fieldEl = target.closest('.field');
    const drawerRow = target.closest('.drawer-height-row');
    const nestingField = target.closest('.nesting-stock-field');
    const copiesWrap = target.closest('.viewport-copies');
    const label =
      target.getAttribute('aria-label') ||
      fieldEl?.querySelector('label')?.textContent?.trim() ||
      drawerRow?.querySelector('.drawer-height-index')?.textContent?.trim() ||
      nestingField?.querySelector(':scope > span')?.textContent?.trim() ||
      copiesWrap?.querySelector(':scope > span')?.textContent?.trim() ||
      '';

    openCalculatorForInput(target, label);
  });
}

if (typeof globalThis.window !== 'undefined') {
  globalThis.window.CabinetCalculator = {
    openForInput: openCalculatorForInput,
    open: openStandaloneCalculator,
    enableAutoInputs: enableAutoCalcInputs,
  };
}
