/**
 * Item rules: vault scope, weak passwords, filtering & grouping, and account / ID / DB / loan helpers.
 */

import { CATEGORY_STYLES, SCOPES } from '../config/constants.js';
import {
  APP_PLATFORMS,
  DB_ENGINES,
  ID_DOC_TYPES,
  ID_EXPIRY_OPTS,
  LOAN_ACCOUNT_TYPES
} from '../config/brands.js';
import { formatINR, formatShortDate, normalizeKey } from '../core/utils.js';
import { evaluatePasswordStrength } from '../core/passwords.js';
import { activeFilter, activeScope, items, searchQuery } from '../core/state.js';
import { getBrand, getCardNetwork } from '../services/brand-resolver.js';

export function getScope(item) {
  return item.scope === 'office' ? 'office' : 'personal';
}

export function getCategoryStyle(category) {
  return CATEGORY_STYLES[category] || {
    pill: 'bg-slate-100 text-slate-700 border border-slate-200',
    iconBg: 'bg-slate-100 text-slate-700',
    defaultType: 'login'
  };
}

/**
 * Checks whether an item has a weak password (applicable to Login & non-Open WiFi).
 */
export function isWeakItem(item) {
  if (item.type === 'login') {
    return evaluatePasswordStrength(item.password).level === 'Weak';
  }
  if (item.type === 'wifi' && item.securityType !== 'Open') {
    return evaluatePasswordStrength(item.wifiPassword).level === 'Weak';
  }
  if (item.type === 'db' && item.dbPassword) {
    return evaluatePasswordStrength(item.dbPassword).level === 'Weak';
  }
  if (item.type === 'app' && item.appPassword) {
    return evaluatePasswordStrength(item.appPassword).level === 'Weak';
  }
  return false;
}

export function getIdDocType(item) {
  return ID_DOC_TYPES[item.docType] || ID_DOC_TYPES.other;
}

/** Aadhaar is shown 4-4-4; other numbers as stored. */
export function formatIdNumber(item) {
  const n = String(item.docNumber || '');
  return item.docType === 'aadhaar' ? n.replace(/(\d{4})(?=\d)/g, '$1 ') : n;
}

/** UIDAI-style "XXXX XXXX 1234" for Aadhaar; "•••• 1234" for other documents. */
export function maskIdNumber(item) {
  const n = String(item.docNumber || '').replace(/\s/g, '');
  const last4 = n.slice(-4);
  return item.docType === 'aadhaar' ? `XXXX XXXX ${last4}` : `•••• ${last4}`;
}

export function getDbEngine(item) {
  return DB_ENGINES[item.engine] || DB_ENGINES.other;
}

export function buildConnectionString(item, maskPassword) {
  const engine = getDbEngine(item);
  if (item.engine === 'sqlite') return `sqlite:///${item.host || ''}`;

  const user = item.dbUser ? encodeURIComponent(item.dbUser) : '';
  const pass = item.dbPassword ? (maskPassword ? '••••••••' : encodeURIComponent(item.dbPassword)) : '';
  const auth = user || pass ? `${user}${pass ? ':' + pass : ''}@` : '';
  const port = item.port || engine.port;
  const db = item.database ? `/${encodeURIComponent(item.database)}` : '';
  const opts = item.dbOptions ? `?${item.dbOptions.replace(/^\?/, '')}` : '';
  return `${engine.scheme}://${auth}${item.host || 'localhost'}${port ? ':' + port : ''}${db}${opts}`;
}

export function isLoanAccount(item) {
  return item.type === 'account' && LOAN_ACCOUNT_TYPES.includes(item.accountType);
}

/**
 * Days until a YYYY-MM-DD date, with a label and badge colour.
 * Loans: "Due in / Overdue by" (amber within 30 days). ID expiry uses its own wording and window.
 */
export function getDueStatus(iso, opts = {}) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso || '')) return null;
  const { soonDays = 30, future = 'Due in', past = 'Overdue by', today: todayText = 'Due today' } = opts;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const days = Math.round((new Date(iso + 'T00:00:00') - today) / 86400000);
  const plural = (n) => `${n} day${n === 1 ? '' : 's'}`;
  // Far-off dates read better in months / years
  const span = (n) => (n >= 730 ? `${Math.floor(n / 365)} years` : n >= 60 ? `${Math.round(n / 30.4)} months` : plural(n));
  if (days < 0) return { days, text: `${past} ${span(-days)}`, cls: 'bg-rose-50 text-rose-700 border border-rose-200/80' };
  if (days === 0) return { days, text: todayText, cls: 'bg-rose-50 text-rose-700 border border-rose-200/80' };
  if (days <= soonDays) return { days, text: `${future} ${span(days)}`, cls: 'bg-amber-50 text-amber-700 border border-amber-200/80' };
  return { days, text: `${future} ${span(days)}`, cls: 'bg-slate-100 text-slate-600 border border-slate-200' };
}

export function getIdExpiryStatus(item) {
  return getIdDocType(item).expires ? getDueStatus(item.expiryDate, ID_EXPIRY_OPTS) : null;
}

/** Plain-text summary of an ID proof (for pasting into forms). */
export function buildIdSummary(item) {
  const t = getIdDocType(item);
  return [
    ['Document', t.name],
    [t.numberLabel, formatIdNumber(item)],
    ['Name', item.nameOnDoc],
    ['Date of Birth', formatShortDate(item.dob)],
    ['Issued By', item.issuedBy],
    ['Issue Date', formatShortDate(item.issueDate)],
    ['Valid Till', t.expires ? formatShortDate(item.expiryDate) : ''],
    ['Vehicle Classes', item.docType === 'dl' ? item.vehicleClasses : '']
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');
}

export function getAccountBankName(item) {
  const brand = getBrand(item.category, { bank: item.bank, ifsc: item.ifsc });
  return brand ? brand.name : item.bank || '';
}

/** Plain-text block for sharing payment details (e.g. paste into a chat). */
export function buildAccountSummary(item) {
  const loan = isLoanAccount(item);
  return [
    ['Account Holder', item.accountHolder],
    ['Bank', getAccountBankName(item)],
    [loan ? 'Loan Number' : 'Account Number', item.accountNumber],
    ['Account Type', item.accountType],
    ['IFSC', item.ifsc],
    ['Branch', item.branch],
    ['SWIFT / BIC', item.swift],
    ['UPI ID', item.upiId],
    ['Loan Amount', loan ? formatINR(item.loanAmount) : ''],
    ['Interest Rate', loan && item.interestRate ? `${item.interestRate}% p.a.` : ''],
    ['Gold Weight', loan && item.goldWeight ? `${item.goldWeight} g` : ''],
    ['Loan Date', loan ? formatShortDate(item.loanDate) : ''],
    ['Due Date', loan ? formatShortDate(item.dueDate) : '']
  ]
    .filter(([, v]) => v)
    .map(([k, v]) => `${k}: ${v}`)
    .join('\n');
}

export function getHostPort(item) {
  const port = item.port || getDbEngine(item).port;
  return item.engine === 'sqlite' ? item.host || '' : `${item.host || ''}${port ? ':' + port : ''}`;
}

/** Items in the selected Personal / Office vault (all items when "All" is selected). */
export function getScopedItems() {
  return activeScope === 'all' ? items : items.filter((i) => getScope(i) === activeScope);
}

export function getFilteredItems() {
  const q = searchQuery.trim().toLowerCase();

  return getScopedItems().filter((item) => {
    if (activeFilter === 'favorites' && !item.favorite) return false;
    if (activeFilter === 'weak' && !isWeakItem(item)) return false;
    if (
      activeFilter !== 'all' &&
      activeFilter !== 'favorites' &&
      activeFilter !== 'weak' &&
      item.category !== activeFilter
    ) {
      return false;
    }

    if (q) {
      const haystack = [
        item.title,
        item.group,
        item.category,
        item.username,
        item.url,
        item.cardholder,
        item.cardNumber,
        item.securityType,
        item.routerIp,
        item.ipAddress,
        item.subnet,
        item.gateway,
        item.dns,
        item.portUser,
        item.bank,
        item.type === 'card' ? (getCardNetwork(item) || {}).name : '',
        item.type === 'db' ? getDbEngine(item).name : '',
        item.host,
        item.database,
        item.dbUser,
        item.accountHolder,
        item.accountNumber,
        item.accountType,
        item.ifsc,
        item.branch,
        item.upiId,
        item.type === 'account' ? (getBrand(item.category, item) || {}).name : '',
        SCOPES[getScope(item)].label,
        item.type === 'id' ? getIdDocType(item).name : '',
        item.appLogin,
        item.appMobile,
        item.appEmail,
        item.app2fa,
        item.type === 'app' ? APP_PLATFORMS[item.appPlatform] : '',
        item.docNumber,
        item.nameOnDoc,
        item.issuedBy,
        item.notes
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();

      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

export function buildGroups(filteredItems) {
  const map = new Map();
  filteredItems.forEach((item) => {
    const key = normalizeKey(item.group || 'Ungrouped');
    if (!map.has(key)) {
      map.set(key, {
        key,
        name: (item.group || 'Ungrouped').trim(),
        category: item.category,
        items: []
      });
    }
    map.get(key).items.push(item);
  });
  return Array.from(map.values());
}
