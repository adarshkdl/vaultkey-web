/**
 * Small formatting helpers (escaping, numbers, dates, card/account numbers, URLs).
 */

export function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function createId() {
  return 'vk-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 7);
}

export function normalizeKey(str) {
  return String(str || '').trim().toLowerCase();
}

export function formatCardNumber(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

export function maskCardNumber(raw) {
  const digits = String(raw || '').replace(/\D/g, '');
  if (digits.length < 4) return '•••• •••• •••• ••••';
  return `•••• •••• •••• ${digits.slice(-4)}`;
}

export function formatExpiry(raw) {
  const digits = String(raw || '').replace(/\D/g, '').slice(0, 4);
  return digits.length >= 3 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

export function formatDomain(url) {
  if (!url) return '';
  try {
    const parsed = new URL(url.startsWith('http') ? url : 'https://' + url);
    return parsed.hostname.replace(/^www\./, '');
  } catch (e) {
    return url;
  }
}

export function randomInt(max) {
  if (window.crypto && window.crypto.getRandomValues) {
    const arr = new Uint32Array(1);
    window.crypto.getRandomValues(arr);
    return arr[0] % max;
  }
  return Math.floor(Math.random() * max);
}

/** Indian mobiles (10 digits, optional +91 / 91 / 0 prefix) become "+91 98765 43210"; others are kept. */
export function normalizeMobile(raw) {
  let d = String(raw || '').replace(/[^\d+]/g, '');
  if (!d) return '';
  if (/^(\+?91|0)?[6-9]\d{9}$/.test(d)) {
    d = d.slice(-10);
    return `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
  }
  return d;
}

export function formatAccountNumber(num) {
  const s = String(num || '');
  // Numbers with their own separators (e.g. GL/2026/04512) are shown exactly as stored
  return /[/-]/.test(s) ? s : s.replace(/(.{4})(?=.)/g, '$1 ');
}

export function maskAccountNumber(num) {
  const s = String(num || '');
  return s.length > 4 ? `•••• ${s.slice(-4)}` : '••••';
}

/** ₹ amount in the Indian digit grouping, e.g. 150000 → ₹1,50,000 */
export function formatINR(amount) {
  const n = Number(amount);
  return amount !== '' && amount != null && Number.isFinite(n)
    ? '₹' + n.toLocaleString('en-IN', { maximumFractionDigits: 2 })
    : '';
}

/** YYYY-MM-DD → "20 Dec 2026" */
export function formatShortDate(iso) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return '';
  return new Date(iso + 'T00:00:00').toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' });
}

export function safeHref(url) {
  if (!url) return '';
  try {
    const parsed = new URL(/^https?:\/\//i.test(url) ? url : 'https://' + url);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.href : '';
  } catch (e) {
    return '';
  }
}
