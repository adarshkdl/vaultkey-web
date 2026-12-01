/**
 * HTML for individual vault items (login, card, WiFi, IP, DB, bank account, ID proof, app).
 */

import { SCOPES } from '../config/constants.js';
import { APP_METHODS, APP_PLATFORMS } from '../config/brands.js';
import {
  escapeHtml,
  formatAccountNumber,
  formatCardNumber,
  formatDomain,
  formatINR,
  formatShortDate,
  maskAccountNumber,
  maskCardNumber,
  safeHref
} from '../core/utils.js';
import { evaluatePasswordStrength } from '../core/passwords.js';
import {
  COPY_ICON,
  EDIT_ICON,
  ICON_BTN_CLASS,
  TRASH_ICON,
  getItemTypeIcon,
  renderBrandIcon,
  renderEyeIcon,
  renderStarIcon
} from './icons.js';
import { activeScope, items, revealedSecrets } from '../core/state.js';
import { getBrand, getCardNetwork } from '../services/brand-resolver.js';
import {
  buildConnectionString,
  formatIdNumber,
  getAccountBankName,
  getCategoryStyle,
  getDbEngine,
  getDueStatus,
  getHostPort,
  getIdDocType,
  getIdExpiryStatus,
  getScope,
  isLoanAccount,
  isWeakItem,
  maskIdNumber
} from '../domain/items.js';

export function renderFieldLabel(label) {
  return `<p class="text-[11px] font-medium uppercase tracking-wide text-slate-400">${escapeHtml(label)}</p>`;
}

export function renderPlainRow(label, value, copyField, mono = true) {
  const display = value
    ? `<p class="text-sm ${mono ? 'font-mono' : ''} text-slate-800 truncate" title="${escapeHtml(value)}">${escapeHtml(value)}</p>`
    : '<p class="text-sm text-slate-400 italic">Not set</p>';
  const copyBtn = value && copyField
    ? `<button type="button" data-action="copy" data-field="${copyField}" class="${ICON_BTN_CLASS}" title="Copy ${escapeHtml(label)}" aria-label="Copy ${escapeHtml(label)}">${COPY_ICON}</button>`
    : '';
  return `
    <div class="flex items-center justify-between gap-2 py-2">
      <div class="min-w-0">${renderFieldLabel(label)}${display}</div>
      ${copyBtn ? `<div class="flex items-center shrink-0">${copyBtn}</div>` : ''}
    </div>`;
}

export function renderSecretRow(item, { label, secret, copyField, value, masked, wrap = false }) {
  const revealed = revealedSecrets.has(`${item.id}:${secret}`);
  if (!value) return renderPlainRow(label, '', null);
  return `
    <div class="flex items-center justify-between gap-2 py-2">
      <div class="min-w-0">
        ${renderFieldLabel(label)}
        <p class="text-sm font-mono text-slate-800 ${wrap ? 'break-all' : 'truncate'}">${escapeHtml(revealed ? value : masked)}</p>
      </div>
      <div class="flex items-center gap-0.5 shrink-0">
        <button type="button" data-action="toggle-secret" data-secret="${secret}" class="${ICON_BTN_CLASS}" title="${revealed ? 'Hide' : 'Show'} ${escapeHtml(label)}" aria-label="${revealed ? 'Hide' : 'Show'} ${escapeHtml(label)}">${renderEyeIcon(revealed)}</button>
        <button type="button" data-action="copy" data-field="${copyField}" class="${ICON_BTN_CLASS}" title="Copy ${escapeHtml(label)}" aria-label="Copy ${escapeHtml(label)}">${COPY_ICON}</button>
      </div>
    </div>`;
}

export function renderStrengthPill(password) {
  const s = evaluatePasswordStrength(password);
  return `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${s.pillClass}">${s.level}</span>`;
}

export function getItemSubtitle(item) {
  if (item.type === 'card') return item.cardholder || maskCardNumber(item.cardNumber);
  if (item.type === 'wifi') return `${item.securityType || 'WPA2'} network${item.routerIp ? ' · ' + item.routerIp : ''}`;
  if (item.type === 'ip') return item.ipAddress || '';
  if (item.type === 'db') return `${getDbEngine(item).name} · ${getHostPort(item)}`;
  if (item.type === 'account') return [item.accountType, maskAccountNumber(item.accountNumber)].filter(Boolean).join(' · ');
  if (item.type === 'id') return `${getIdDocType(item).name} · ${maskIdNumber(item)}`;
  if (item.type === 'app') return [APP_PLATFORMS[item.appPlatform] || 'App', item.appLogin].filter(Boolean).join(' · ');
  return formatDomain(item.url) || item.username || '';
}

/**
 * ID proof "card face" styled after the real Indian document's look — colours and layout only.
 * Deliberately NO State Emblem, government/agency logos or "Government of India" text, and every
 * face carries a "not an official ID" mark, so a screenshot can't pass as a genuine document.
 */
export function renderIdCardFace(item) {
  const t = getIdDocType(item);
  const revealed = revealedSecrets.has(`${item.id}:docNumber`);
  const number = escapeHtml(revealed ? formatIdNumber(item) : maskIdNumber(item));
  const name = escapeHtml(item.nameOnDoc || '—');
  const dob = escapeHtml(formatShortDate(item.dob) || '—');
  const initials = escapeHtml(
    (item.nameOnDoc || '?').split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join('').toUpperCase() || '?'
  );
  const onDark = item.docType === 'passport';
  const btnCls = onDark
    ? 'p-2 sm:p-1.5 rounded-lg text-amber-200/80 hover:text-amber-50 hover:bg-white/10 transition-colors'
    : ICON_BTN_CLASS;
  const actions = `
    <div class="flex items-center gap-0.5 shrink-0 -mr-1">
      <button type="button" data-action="toggle-secret" data-secret="docNumber" class="${btnCls}" title="${revealed ? 'Hide' : 'Show'} number" aria-label="${revealed ? 'Hide' : 'Show'} ${escapeHtml(t.numberLabel)}">${renderEyeIcon(revealed)}</button>
      <button type="button" data-action="copy" data-field="docNumber" class="${btnCls}" title="Copy number" aria-label="Copy ${escapeHtml(t.numberLabel)}">${COPY_ICON}</button>
    </div>`;
  const photo = (cls) => `<div class="${cls} shrink-0 rounded-md flex items-center justify-center font-bold select-none" aria-hidden="true">${initials}</div>`;
  const field = (label, value) => `<div class="min-w-0"><p class="text-[9px] uppercase tracking-wider text-slate-500">${label}</p><p class="text-xs font-semibold text-slate-900 truncate">${value}</p></div>`;
  const mark = (cls) => `<span class="pointer-events-none select-none absolute bottom-1 right-2 text-[8px] font-semibold uppercase tracking-wider ${cls}">VaultKey copy · not an official ID</span>`;
  const headerCard = ({ border, bodyStyle, bar, title, photoCls, markCls, nameLabel = 'Name', extra = '' }) => `
    <div class="vk-fixed mt-3 relative overflow-hidden rounded-xl border ${border} bg-white shadow-sm" ${bodyStyle ? `style="${bodyStyle}"` : ''}>
      <div class="px-4 py-1.5 ${bar} text-white"><span class="text-[10px] font-bold uppercase tracking-wider">${title}</span></div>
      <div class="px-4 pt-2 pb-5">
        <div class="flex items-center justify-between gap-2">
          <p class="font-mono text-sm sm:text-base font-bold tracking-wider text-slate-900 truncate">${number}</p>
          ${actions}
        </div>
        <div class="mt-1.5 flex gap-3">
          ${photo(photoCls)}
          <div class="min-w-0 flex-1 space-y-1.5">
            ${field(nameLabel, name)}
            ${extra || field('Date of Birth', dob)}
          </div>
        </div>
      </div>
      ${mark(markCls)}
    </div>`;

  switch (item.docType) {
    case 'aadhaar':
      // White card, tricolour top stripe, number centred over a red rule
      return `
        <div class="vk-fixed mt-3 relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div class="h-1.5" style="background:linear-gradient(90deg,#FF9933 0 33.3%,#ffffff 33.3% 66.6%,#138808 66.6%)"></div>
          <div class="px-4 pt-2.5 pb-5">
            <div class="flex items-center justify-between gap-2">
              <span class="text-[11px] font-extrabold tracking-[0.18em] text-red-700">AADHAAR</span>
              ${actions}
            </div>
            <div class="mt-1.5 flex gap-3">
              ${photo('w-11 h-14 bg-slate-100 text-slate-400 text-sm border border-slate-200')}
              <div class="min-w-0 space-y-1.5">
                ${field('Name', name)}
                ${field('DOB', dob)}
              </div>
            </div>
            <p class="mt-3 text-center font-mono text-base sm:text-lg font-bold tracking-[0.18em] text-slate-900">${number}</p>
            <div class="mt-1 mx-auto w-4/5 h-0.5 rounded bg-red-600"></div>
          </div>
          ${mark('text-slate-400')}
        </div>`;

    case 'pan':
      // Light-blue card: details on the left, photo on the right, bold PAN at the bottom
      return `
        <div class="vk-fixed mt-3 relative overflow-hidden rounded-xl border border-sky-200 shadow-sm" style="background:linear-gradient(135deg,#e0f2fe 0%,#dbeafe 45%,#ede9fe 100%)">
          <div class="px-4 pt-3 pb-5">
            <div class="flex items-start justify-between gap-3">
              <div class="min-w-0 space-y-1.5">
                ${field('Name', name)}
                ${field('Date of Birth', dob)}
              </div>
              ${photo('w-11 h-14 bg-white/70 text-sky-400 text-sm border border-sky-200')}
            </div>
            <div class="mt-2 flex items-end justify-between gap-2">
              <div class="min-w-0">
                <p class="text-[9px] uppercase tracking-wider text-sky-900/70">Permanent Account Number</p>
                <p class="font-mono text-base sm:text-lg font-extrabold tracking-[0.12em] text-slate-900">${number}</p>
              </div>
              ${actions}
            </div>
          </div>
          ${mark('text-sky-800/50')}
        </div>`;

    case 'voter':
      return headerCard({
        border: 'border-slate-200', bar: 'bg-slate-700', title: 'Elector Photo Identity Card',
        photoCls: 'w-11 h-14 bg-slate-100 text-slate-400 text-sm border border-slate-200',
        markCls: 'text-slate-400', nameLabel: "Elector's Name"
      });

    case 'dl': {
      const classes = String(item.vehicleClasses || '').split(/[,\s]+/).filter(Boolean);
      return `
        <div class="vk-fixed mt-3 relative overflow-hidden rounded-xl border border-teal-200 shadow-sm" style="background:linear-gradient(135deg,#f0fdfa 0%,#ccfbf1 60%,#e0f2fe 100%)">
          <div class="px-4 py-1.5 bg-teal-700 text-white"><span class="text-[10px] font-bold uppercase tracking-wider">Driving Licence</span></div>
          <div class="px-4 pt-2 pb-5">
            <div class="flex items-center justify-between gap-2">
              <p class="font-mono text-sm sm:text-base font-bold tracking-wider text-slate-900 truncate">${number}</p>
              ${actions}
            </div>
            <div class="mt-1.5 flex gap-3">
              ${photo('w-11 h-14 bg-white/70 text-teal-500 text-sm border border-teal-200')}
              <div class="min-w-0 flex-1 grid grid-cols-2 gap-x-3 gap-y-1.5">
                <div class="col-span-2">${field('Name', name)}</div>
                ${field('DOB', dob)}
                ${field('Valid Till', escapeHtml(formatShortDate(item.expiryDate) || '—'))}
              </div>
            </div>
            ${classes.length ? `<div class="mt-2 flex flex-wrap gap-1">${classes.map((c) => `<span class="px-1.5 py-0.5 rounded bg-teal-700/10 text-teal-800 text-[10px] font-bold">${escapeHtml(c)}</span>`).join('')}</div>` : ''}
          </div>
          ${mark('text-teal-800/50')}
        </div>`;
    }

    case 'passport': {
      // Indian e-passport cover look: deep navy, gold "पासपोर्ट / PASSPORT", ICAO e-passport chip mark.
      // Deliberately omitted: the State Emblem and the "Republic of India" heading.
      const gold = '#d4b56a';
      const chip = `<svg class="w-9 h-6" viewBox="0 0 36 24" fill="none" stroke="${gold}" stroke-width="1.6" aria-hidden="true"><rect x="1" y="1" width="34" height="22" rx="3"/><circle cx="18" cy="12" r="6"/><path d="M1 9h11M24 9h11M1 15h11M24 15h11"/></svg>`;
      return `
        <div class="vk-fixed mt-3 relative overflow-hidden rounded-xl shadow-md" style="background:radial-gradient(120% 90% at 30% 10%,#26346a 0%,#1a2552 45%,#121a3d 100%)">
          <div class="absolute inset-0 pointer-events-none opacity-[0.07]" style="background-image:repeating-linear-gradient(45deg,#fff 0 1px,transparent 1px 5px)"></div>
          <div class="absolute inset-1.5 rounded-lg border pointer-events-none" style="border-color:${gold}55"></div>
          <div class="relative px-4 pt-3">
            <div class="flex justify-end -mr-1 -mb-6">${actions}</div>
            <div class="text-center select-none" style="color:${gold}">
              <p class="text-[17px] font-semibold leading-tight" lang="hi">पासपोर्ट</p>
              <p class="text-[15px] font-serif font-bold tracking-[0.45em] leading-tight pl-[0.45em]">PASSPORT</p>
            </div>
            <div class="mt-2 flex justify-center">${chip}</div>
          </div>
          <div class="relative mt-3 mx-1.5 mb-1.5 rounded-b-lg px-3.5 pt-2.5 pb-5" style="background:rgba(8,12,32,.45);border-top:1px solid ${gold}40">
            <div class="grid grid-cols-[1.1fr_1fr] gap-x-3 gap-y-1.5" style="color:${gold}">
              <div class="col-span-2 min-w-0">
                <p class="text-[9px] uppercase tracking-wider opacity-70">Passport No.</p>
                <p class="font-mono text-base sm:text-lg font-bold tracking-[0.18em] text-amber-50">${number}</p>
              </div>
              <div class="min-w-0"><p class="text-[9px] uppercase tracking-wider opacity-70">Name</p><p class="text-xs font-semibold text-amber-50 truncate">${name}</p></div>
              <div class="min-w-0"><p class="text-[9px] uppercase tracking-wider opacity-70">Date of Expiry</p><p class="text-xs font-semibold text-amber-50">${escapeHtml(formatShortDate(item.expiryDate) || '—')}</p></div>
            </div>
          </div>
          ${mark('text-amber-200/50 !bottom-2.5 !right-3.5')}
        </div>`;
    }

    case 'govtid':
      // Badge-style employee / service ID card
      return `
        <div class="vk-fixed mt-3 relative overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
          <div class="px-4 py-1.5 bg-slate-800 text-white"><span class="block text-[10px] font-bold uppercase tracking-wider truncate">${escapeHtml(item.issuedBy || 'Identity Card')}</span></div>
          <div class="px-4 pt-2.5 pb-5 flex gap-3">
            ${photo('w-12 h-14 bg-slate-800 text-white text-base')}
            <div class="min-w-0 flex-1">
              ${field('Name', name)}
              <div class="mt-1.5 flex items-center justify-between gap-2">
                <div class="min-w-0">
                  <p class="text-[9px] uppercase tracking-wider text-slate-500">ID No.</p>
                  <p class="font-mono text-sm font-bold tracking-wider text-slate-900 truncate">${number}</p>
                </div>
                ${actions}
              </div>
            </div>
          </div>
          ${mark('text-slate-400')}
        </div>`;

    case 'ration':
      return headerCard({
        border: 'border-amber-200', bodyStyle: 'background:linear-gradient(135deg,#fffbeb 0%,#fef3c7 100%)',
        bar: 'bg-amber-600', title: 'Ration Card',
        photoCls: 'w-11 h-14 bg-white/70 text-amber-500 text-sm border border-amber-200',
        markCls: 'text-amber-800/50', nameLabel: 'Card Holder',
        extra: field('Issued By', escapeHtml(item.issuedBy || '—'))
      });

    default:
      return headerCard({
        border: 'border-slate-200', bar: 'bg-slate-500', title: escapeHtml(t.name),
        photoCls: 'w-11 h-14 bg-slate-100 text-slate-400 text-sm border border-slate-200',
        markCls: 'text-slate-400'
      });
  }
}

export function renderItemBody(item) {
  if (item.type === 'app') {
    const method = item.appMethod || 'password';
    const chips = [APP_PLATFORMS[item.appPlatform], APP_METHODS[method]].filter(Boolean)
      .map((c) => `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200/80">${escapeHtml(c)}</span>`)
      .join('');
    return `
      <div class="mt-2 flex flex-wrap gap-1.5">${chips}</div>
      <div class="mt-1 divide-y divide-slate-100">
        ${renderPlainRow('Login ID', item.appLogin, 'appLogin', false)}
        ${item.appPassword ? renderSecretRow(item, { label: 'Password', secret: 'appPassword', copyField: 'appPassword', value: item.appPassword, masked: '••••••••••' }) : ''}
        ${item.appPin ? renderSecretRow(item, { label: 'App PIN / MPIN', secret: 'appPin', copyField: 'appPin', value: item.appPin, masked: '•'.repeat(item.appPin.length) }) : ''}
        ${item.appMobile ? renderPlainRow('Registered Mobile', item.appMobile, 'appMobile') : ''}
        ${item.appEmail ? renderPlainRow('Linked Email', item.appEmail, 'appEmail', false) : ''}
        ${item.app2fa ? `
          <div class="py-2">
            ${renderFieldLabel('2-Step Verification')}
            <p class="text-sm text-slate-800 break-words">${escapeHtml(item.app2fa)}</p>
          </div>` : ''}
        ${item.appRecovery ? renderSecretRow(item, { label: 'Recovery Key / Codes', secret: 'appRecovery', copyField: 'appRecovery', value: item.appRecovery, masked: '•••• •••• •••• ••••', wrap: true }) : ''}
      </div>`;
  }

  if (item.type === 'id') {
    const t = getIdDocType(item);
    const exp = getIdExpiryStatus(item);
    // Licence & passport already show their expiry on the card face
    const expiryOnFace = item.docType === 'dl' || item.docType === 'passport';
    // Document icon (official agency logo where one exists) shown beside the issuer, not on the card face
    const issuerIcon = getBrand(item.category, { docType: item.docType });
    return `
      ${renderIdCardFace(item)}
      <div class="mt-1 divide-y divide-slate-100">
        ${item.issuedBy && item.docType !== 'govtid' ? `
          <div class="flex items-center gap-2.5 py-2">
            ${issuerIcon ? `<img loading="lazy" decoding="async" src="${issuerIcon.src}" alt="${escapeHtml(issuerIcon.name)}" class="w-7 h-7 rounded-md shrink-0 select-none" draggable="false" />` : ''}
            <div class="min-w-0">
              ${renderFieldLabel('Issued By')}
              <p class="text-sm text-slate-800 truncate">${escapeHtml(item.issuedBy)}</p>
            </div>
          </div>` : ''}
        ${item.issueDate || (t.expires && !expiryOnFace && item.expiryDate) ? `
          <div class="grid grid-cols-2 gap-x-4">
            ${renderPlainRow('Issue Date', formatShortDate(item.issueDate), null, false)}
            ${t.expires && !expiryOnFace ? renderPlainRow('Valid Till', formatShortDate(item.expiryDate), null, false) : ''}
          </div>` : ''}
        ${exp ? `
          <div class="py-2">
            <span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${exp.cls}">${escapeHtml(exp.text)}</span>
          </div>` : ''}
      </div>
      <button type="button" data-action="copy" data-field="idSummary" class="mt-2 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:text-indigo-700 hover:border-indigo-200 hover:bg-indigo-50/50 transition-colors">
        ${COPY_ICON}<span>Copy ID details</span>
      </button>`;
  }

  if (item.type === 'card') {
    const revealed = revealedSecrets.has(`${item.id}:cardNumber`);
    const number = revealed ? formatCardNumber(item.cardNumber) : maskCardNumber(item.cardNumber);
    const bank = getBrand(item.category, { bank: item.bank, title: item.title });
    const bankName = bank ? bank.name : item.bank || '';
    const network = getCardNetwork(item);
    return `
      <div class="vk-fixed mt-3 rounded-xl bg-gradient-to-br from-slate-800 via-slate-900 to-indigo-950 text-white p-4 shadow-inner">
        <div class="flex items-center justify-between gap-2 min-h-[28px]">
          <div class="flex items-center gap-2 min-w-0">
            ${bank ? `<img loading="lazy" decoding="async" src="${bank.src}" alt="${escapeHtml(bank.name)}" class="w-7 h-7 shrink-0 rounded-md select-none" draggable="false" />` : ''}
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-300 truncate">${escapeHtml(bankName || 'Payment Card')}</span>
          </div>
          <div class="flex items-center gap-0.5 shrink-0 -mr-1">
            <button type="button" data-action="toggle-secret" data-secret="cardNumber" class="p-2 sm:p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors" title="${revealed ? 'Hide' : 'Show'} card number" aria-label="${revealed ? 'Hide' : 'Show'} card number">${renderEyeIcon(revealed)}</button>
            <button type="button" data-action="copy" data-field="cardNumber" class="p-2 sm:p-1.5 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 transition-colors" title="Copy card number" aria-label="Copy card number">${COPY_ICON}</button>
          </div>
        </div>
        <p class="mt-3 font-mono text-sm sm:text-base tracking-widest truncate">${escapeHtml(number)}</p>
        <div class="mt-3 flex items-end justify-between gap-3 text-xs">
          <div class="min-w-0">
            <p class="text-[10px] uppercase tracking-wider text-slate-400">Cardholder</p>
            <p class="font-semibold tracking-wide truncate">${escapeHtml(item.cardholder || '—')}</p>
          </div>
          <div class="flex items-end gap-3 shrink-0">
            <div class="text-right">
              <p class="text-[10px] uppercase tracking-wider text-slate-400">Expires</p>
              <p class="font-mono font-semibold">${escapeHtml(item.expiry || '—')}</p>
            </div>
            ${network ? `<img loading="lazy" decoding="async" src="${network.src}" alt="${escapeHtml(network.name)}" title="${escapeHtml(network.name)}" class="h-7 w-auto select-none" draggable="false" />` : ''}
          </div>
        </div>
      </div>
      <div class="mt-1 grid grid-cols-2 gap-x-4">
        ${renderSecretRow(item, { label: 'CVV', secret: 'cvv', copyField: 'cvv', value: item.cvv, masked: '•••' })}
        ${renderSecretRow(item, { label: 'ATM PIN', secret: 'pin', copyField: 'pin', value: item.pin, masked: '••••' })}
      </div>`;
  }

  if (item.type === 'wifi') {
    const isOpen = item.securityType === 'Open';
    return `
      <div class="mt-2 divide-y divide-slate-100">
        ${renderPlainRow('Network (SSID)', item.title, 'title')}
        ${isOpen
          ? `<div class="py-2">${renderFieldLabel('WiFi Password')}<p class="text-sm text-slate-500 italic">Open network — no password required</p></div>`
          : renderSecretRow(item, { label: 'WiFi Password', secret: 'wifiPassword', copyField: 'wifiPassword', value: item.wifiPassword, masked: '••••••••••' })}
        ${item.routerIp ? renderPlainRow('Router IP', item.routerIp, null) : ''}
      </div>`;
  }

  if (item.type === 'ip') {
    return `
      <div class="mt-2 divide-y divide-slate-100">
        <div class="grid grid-cols-2 gap-x-4">
          ${renderPlainRow('IP Address', item.ipAddress, 'ipAddress')}
          ${renderPlainRow('Gateway', item.gateway, 'gateway')}
        </div>
        <div class="grid grid-cols-2 gap-x-4">
          ${renderPlainRow('Subnet', item.subnet, null)}
          ${renderPlainRow('DNS', item.dns, null)}
        </div>
        ${item.portUser ? renderPlainRow('Port / User', item.portUser, null) : ''}
        ${item.secretKey ? renderSecretRow(item, { label: 'Password / Key', secret: 'secretKey', copyField: 'secretKey', value: item.secretKey, masked: '••••••••••' }) : ''}
      </div>`;
  }

  if (item.type === 'account') {
    const revealed = revealedSecrets.has(`${item.id}:accountNumber`);
    const bank = getBrand(item.category, { bank: item.bank, ifsc: item.ifsc });
    const bankName = getAccountBankName(item);
    const loan = isLoanAccount(item);
    const due = loan ? getDueStatus(item.dueDate) : null;
    const loanRows = loan ? `
        <div class="grid grid-cols-2 gap-x-4">
          ${renderPlainRow('Loan Amount', formatINR(item.loanAmount), null)}
          ${renderPlainRow('Interest', item.interestRate ? `${item.interestRate}% p.a.` : '', null)}
        </div>
        <div class="grid grid-cols-2 gap-x-4">
          ${item.accountType === 'Gold Loan' ? renderPlainRow('Gold Pledged', item.goldWeight ? `${item.goldWeight} g` : '', null) : ''}
          ${renderPlainRow('Loan Date', formatShortDate(item.loanDate), null, false)}
        </div>
        ${item.dueDate ? `
          <div class="flex items-center justify-between gap-2 py-2">
            <div class="min-w-0">
              ${renderFieldLabel('Due / Renewal Date')}
              <p class="text-sm text-slate-800">${escapeHtml(formatShortDate(item.dueDate))}</p>
            </div>
            ${due ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${due.cls}">${escapeHtml(due.text)}</span>` : ''}
          </div>` : ''}` : '';
    return `
      <div class="mt-3 rounded-xl border ${loan ? 'border-amber-100 bg-gradient-to-br from-amber-50 via-white to-white' : 'border-emerald-100 bg-gradient-to-br from-emerald-50 via-white to-white'} p-4">
        <div class="flex items-center justify-between gap-2 min-h-[28px]">
          <div class="flex items-center gap-2 min-w-0">
            ${bank
              ? `<img loading="lazy" decoding="async" src="${bank.src}" alt="${escapeHtml(bank.name)}" class="w-7 h-7 shrink-0 rounded-md select-none" draggable="false" />`
              : `<div class="w-7 h-7 rounded-md bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">${getItemTypeIcon('account')}</div>`}
            <span class="text-[11px] font-semibold uppercase tracking-wider text-slate-600 truncate">${escapeHtml(bankName || 'Bank Account')}</span>
          </div>
          ${item.accountType ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${loan ? 'bg-amber-100/80 text-amber-800' : 'bg-emerald-100/70 text-emerald-800'} shrink-0">${escapeHtml(item.accountType)}</span>` : ''}
        </div>
        <div class="mt-3 flex items-center justify-between gap-2">
          <div class="min-w-0">
            <p class="text-[10px] uppercase tracking-wider text-slate-400">${loan ? 'Loan Number' : 'Account Number'}</p>
            <p class="font-mono text-sm sm:text-base font-semibold tracking-wider text-slate-900 truncate">${escapeHtml(revealed ? formatAccountNumber(item.accountNumber) : maskAccountNumber(item.accountNumber))}</p>
          </div>
          <div class="flex items-center gap-0.5 shrink-0">
            <button type="button" data-action="toggle-secret" data-secret="accountNumber" class="${ICON_BTN_CLASS}" title="${revealed ? 'Hide' : 'Show'} account number" aria-label="${revealed ? 'Hide' : 'Show'} account number">${renderEyeIcon(revealed)}</button>
            <button type="button" data-action="copy" data-field="accountNumber" class="${ICON_BTN_CLASS}" title="Copy account number" aria-label="Copy account number">${COPY_ICON}</button>
          </div>
        </div>
        <p class="mt-2 text-[10px] uppercase tracking-wider text-slate-400">Account Holder</p>
        <p class="text-xs font-semibold tracking-wide text-slate-800 truncate">${escapeHtml(item.accountHolder || '—')}</p>
      </div>
      <div class="mt-1 divide-y divide-slate-100">
        ${loanRows}
        ${item.ifsc || item.micr ? `
          <div class="grid grid-cols-2 gap-x-4">
            ${renderPlainRow('IFSC', item.ifsc, 'ifsc')}
            ${renderPlainRow('MICR', item.micr, 'micr')}
          </div>` : ''}
        ${item.branch ? renderPlainRow('Branch', item.branch, null, false) : ''}
        ${item.swift && item.customerId ? `
          <div class="grid grid-cols-2 gap-x-4">
            ${renderPlainRow('SWIFT / BIC', item.swift, 'swift')}
            ${renderPlainRow('Customer ID', item.customerId, 'customerId')}
          </div>` : `
          ${item.swift ? renderPlainRow('SWIFT / BIC', item.swift, 'swift') : ''}
          ${item.customerId ? renderPlainRow('Customer ID', item.customerId, 'customerId') : ''}`}
        ${item.upiId ? renderPlainRow('UPI ID', item.upiId, 'upiId') : ''}
      </div>
      <button type="button" data-action="copy" data-field="accountSummary" class="mt-2 w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg border border-slate-200 text-xs font-semibold text-slate-600 hover:text-indigo-700 hover:border-indigo-200 hover:bg-indigo-50/50 transition-colors">
        ${COPY_ICON}<span>${loan ? 'Copy loan details' : 'Copy account details'}</span>
      </button>`;
  }

  if (item.type === 'db') {
    const connRevealed = revealedSecrets.has(`${item.id}:connectionString`);
    const engine = getDbEngine(item);
    return `
      <div class="mt-2 divide-y divide-slate-100">
        ${renderPlainRow(item.engine === 'sqlite' ? 'File Path' : 'Host : Port', getHostPort(item), 'hostPort')}
        <div class="grid grid-cols-2 gap-x-4">
          ${renderPlainRow(item.engine === 'redis' ? 'DB Index' : 'Database', item.database, 'database')}
          ${renderPlainRow('Username', item.dbUser, 'dbUser')}
        </div>
        ${item.dbPassword ? renderSecretRow(item, { label: 'Password', secret: 'dbPassword', copyField: 'dbPassword', value: item.dbPassword, masked: '••••••••••' }) : ''}
        ${item.dbOptions ? renderPlainRow('Options', item.dbOptions, null) : ''}
        <div class="flex items-center justify-between gap-2 py-2">
          <div class="min-w-0">
            ${renderFieldLabel(`${engine.name} Connection String`)}
            <p class="text-xs font-mono text-slate-700 truncate" title="${connRevealed ? escapeHtml(buildConnectionString(item, false)) : ''}">${escapeHtml(buildConnectionString(item, !connRevealed))}</p>
          </div>
          <div class="flex items-center gap-0.5 shrink-0">
            ${item.dbPassword ? `<button type="button" data-action="toggle-secret" data-secret="connectionString" class="${ICON_BTN_CLASS}" title="${connRevealed ? 'Hide' : 'Show'} password in connection string" aria-label="${connRevealed ? 'Hide' : 'Show'} password in connection string">${renderEyeIcon(connRevealed)}</button>` : ''}
            <button type="button" data-action="copy" data-field="connectionString" class="${ICON_BTN_CLASS}" title="Copy connection string" aria-label="Copy connection string">${COPY_ICON}</button>
          </div>
        </div>
      </div>`;
  }

  // Login
  const href = safeHref(item.url);
  return `
    <div class="mt-2 divide-y divide-slate-100">
      ${renderPlainRow('Username', item.username, 'username', false)}
      ${renderSecretRow(item, { label: 'Password', secret: 'password', copyField: 'password', value: item.password, masked: '••••••••••' })}
      ${href ? `
        <div class="py-2">
          ${renderFieldLabel('Website')}
          <a href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer" class="text-sm text-indigo-600 hover:text-indigo-700 hover:underline truncate block">${escapeHtml(formatDomain(item.url))}</a>
        </div>` : ''}
    </div>`;
}

export function renderItemCard(item, options = {}) {
  const style = getCategoryStyle(item.category);
  const weak = isWeakItem(item);
  const hasPasswordStrength =
    item.type === 'login' ||
    (item.type === 'wifi' && item.securityType !== 'Open') ||
    (item.type === 'db' && !!item.dbPassword) ||
    (item.type === 'app' && !!item.appPassword);
  const strengthSource =
    item.type === 'wifi' ? item.wifiPassword
    : item.type === 'db' ? item.dbPassword
    : item.type === 'app' ? item.appPassword
    : item.password;

  const pills = [];
  if (activeScope === 'all') {
    // In "All" view, show which vault each item belongs to
    const scope = SCOPES[getScope(item)];
    pills.push(`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${scope.pill}">${scope.label}</span>`);
  }
  if (options.showContext) {
    pills.push(`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${style.pill}">${escapeHtml(item.category)}</span>`);
    if (item.group) {
      pills.push(`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-slate-100 text-slate-600 border border-slate-200">${escapeHtml(item.group)}</span>`);
    }
  }
  if (hasPasswordStrength) pills.push(renderStrengthPill(strengthSource));
  if (item.type === 'id') {
    const exp = getIdExpiryStatus(item);
    if (exp) pills.push(`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${exp.cls}">${escapeHtml(exp.text)}</span>`);
  }
  if (isLoanAccount(item)) {
    const due = getDueStatus(item.dueDate);
    if (due) pills.push(`<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${due.cls}">${escapeHtml(due.text)}</span>`);
  }

  // In Grouped view the group header already shows the logo, so cards skip it
  let iconHtml = '';
  if (options.showIcon !== false) {
    const brand = getBrand(item.category, item);
    iconHtml = brand
      ? `<div class="w-9 h-9 shrink-0">${renderBrandIcon(brand)}</div>`
      : `<div class="w-9 h-9 rounded-lg ${style.iconBg} flex items-center justify-center shrink-0">${getItemTypeIcon(item.type)}</div>`;
  }

  return `
    <article data-item-id="${escapeHtml(item.id)}" class="bg-white border ${weak ? 'border-rose-200' : 'border-slate-200'} rounded-xl p-4 hover:shadow-md hover:border-slate-300 transition-all flex flex-col min-w-0">
      <div class="flex items-start gap-3">
        ${iconHtml}
        <div class="min-w-0 flex-1">
          <h3 class="text-sm font-semibold text-slate-900 truncate" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</h3>
          <p class="text-xs text-slate-500 truncate">${escapeHtml(getItemSubtitle(item))}</p>
        </div>
        <div class="flex items-center gap-0.5 shrink-0 -mr-1 -mt-1">
          <button type="button" data-action="favorite" class="p-2 sm:p-1.5 rounded-lg transition-colors ${item.favorite ? 'text-amber-400 hover:text-amber-500' : 'text-slate-300 hover:text-amber-400'} hover:bg-slate-100" title="${item.favorite ? 'Remove from Favorites' : 'Pin to Favorites'}" aria-label="${item.favorite ? 'Remove from Favorites' : 'Pin to Favorites'}" aria-pressed="${item.favorite ? 'true' : 'false'}">${renderStarIcon(item.favorite)}</button>
          <button type="button" data-action="edit" class="${ICON_BTN_CLASS}" title="Edit item" aria-label="Edit ${escapeHtml(item.title)}">${EDIT_ICON}</button>
          <button type="button" data-action="delete" class="p-2 sm:p-1.5 rounded-lg text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors" title="Delete item" aria-label="Delete ${escapeHtml(item.title)}">${TRASH_ICON}</button>
        </div>
      </div>
      ${pills.length ? `<div class="mt-2.5 flex flex-wrap items-center gap-1.5">${pills.join('')}</div>` : ''}
      ${renderItemBody(item)}
      ${item.notes ? `<p class="mt-2 text-xs text-slate-500 bg-slate-50 border border-slate-100 rounded-lg px-3 py-2 leading-relaxed">${escapeHtml(item.notes)}</p>` : ''}
    </article>`;
}
