// Display modes: 'metric' (mm), 'cm' (centimetres) and 'imperial' (inches).
// Geometry and materials always stay in millimetres internally; 'cm' is only a
// display/entry scale, so getUnits() reports 'metric' for it (materials, saved projects).
let mode = 'metric';
try { const saved = localStorage.getItem('cabinet-studio-units'); if (['metric', 'cm', 'imperial', 'ftin'].includes(saved)) mode = saved; } catch {}
export const isFtIn = () => mode === 'ftin';
export const isImperial = () => mode === 'imperial' || mode === 'ftin';
export const isCm = () => mode === 'cm';
export const unitLabel = () => isFtIn() ? 'ft-in' : isImperial() ? 'in' : isCm() ? 'cm' : 'mm';
const unitScale = () => isImperial() ? 25.4 : isCm() ? 10 : 1;
export function setUnits(value) {
 mode = value === 'imperial' ? 'imperial' : value === 'ftin' ? 'ftin' : value === 'cm' ? 'cm' : 'metric';
 try { localStorage.setItem('cabinet-studio-units', mode); } catch {}
}
// Loading a saved project says 'metric'; keep the user's cm choice instead of resetting to mm.
export const setUnitsFromProject = value => setUnits(value === 'metric' && isCm() ? 'cm' : value === 'imperial' && isFtIn() ? 'ftin' : value);
export const getUnits = () => isImperial() ? 'imperial' : 'metric';
export const getDisplayUnits = () => mode;
export const toDisplay = mm => Number(mm) / unitScale();
// Tape-measure entry: 2' 7 1/2", 2ft 7, 2-7 1/2 (feet then inches) or plain inches.
function parseFeetInches(text) {
 const m = text.match(/^(\d+(?:\.\d+)?)\s*(?:'|ft|feet|′|-)\s*(.*)$/i);
 if (!m) return null;
 const rest = m[2].replace(/["″]|in\b/gi, '').trim();
 const inches = rest === '' ? 0 : parseLength(rest) / unitScale();
 return Number.isFinite(inches) ? (Number(m[1]) * 12 + inches) * 25.4 : NaN;
}
export function parseLength(value) {
 const text = String(value).trim().replace(/["″]/g, '').trim();
 if (isImperial()) { const ft = parseFeetInches(String(value).trim()); if (ft !== null) return ft; }
 const f = text.match(/^([+-]?)(?:(\d+)\s+)?(\d+)\/(\d+)$/);
 let n;
 if (f) { if (!Number(f[4])) return NaN; n = (Number(f[2] || 0) + Number(f[3]) / Number(f[4])) * (f[1] === '-' ? -1 : 1); }
 else n = text === '' ? NaN : Number(text);
 return n * unitScale();
}
// Nearest 1/16 in, written like a tape measure: 7 1/2, 3/8, 11 5/16.
function formatFtIn(mm) {
 const total = Math.round(Math.abs(Number(mm)) / 25.4 * 16); // sixteenths of an inch
 const feet = Math.floor(total / 192);
 const rest = total - feet * 192;
 const whole = Math.floor(rest / 16);
 let n = rest % 16, d = 16;
 while (n && n % 2 === 0) { n /= 2; d /= 2; }
 const inchText = [whole || (n ? '' : 0), n ? `${n}/${d}` : ''].filter(v => v !== '').join(' ');
 const body = feet ? (rest ? `${feet}' ${inchText}"` : `${feet}'`) : `${inchText}"`;
 return (Number(mm) < 0 ? '-' : '') + body;
}
export const formatLength = mm => isFtIn() ? formatFtIn(mm) : Number(toDisplay(mm).toFixed(isCm() ? 2 : 3)).toString();
export const dimension = mm => Number.isFinite(Number(mm)) ? (isFtIn() ? formatLength(mm) : `${formatLength(mm)} ${unitLabel()}`) : '-';
export function lengthInput(input) {
 input.dataset.length = 'true'; input.dataset.mm = input.value;
 if (isImperial() || isCm()) input.type = 'text'; // number inputs would blank 2' 7 1/2"
 input.value = formatLength(input.value); input.dataset.displayValue = input.value;
 if (isImperial() || isCm()) { input.type = 'text'; input.inputMode = isFtIn() ? 'text' : 'decimal'; input.placeholder = isCm() ? 'e.g. 72.5' : isFtIn() ? 'e.g. 2\' 7 1/2' : 'e.g. 24 or 23 3/4'; for (const a of ['min','max','step']) input.removeAttribute(a); }
 if (!input.dataset.lengthListener) {
  input.addEventListener('input', () => input.setCustomValidity(Number.isFinite(parseLength(input.value)) ? '' : (isCm() ? 'Enter a number in cm, e.g. 72.5.' : isFtIn() ? 'Enter feet and inches, e.g. 2\' 7 1/2.' : 'Enter a decimal or fraction, e.g. 23 3/4.')));
  input.dataset.lengthListener = 'true';
 }
 return input;
}
export const readLength = input => input.value === input.dataset.displayValue ? Number(input.dataset.mm) : parseLength(input.value);

export function stockDimension(stock) {
 const mm = stock.cutThickness ?? stock.thickness;
 const units = stock.stockUnits || getUnits();
 if (units !== 'imperial') return `${Number(Number(mm).toFixed(3))} mm`;
 const fraction = [[6.35,'1/4'],[12.7,'1/2'],[19.05,'3/4']].find(([value])=>Math.abs(value-mm)<1e-8);
 return fraction ? `${fraction[1]} in` : `${Number((mm/25.4).toFixed(3))} in`;
}
