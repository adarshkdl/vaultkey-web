/**
 * Add / edit item form: type tabs, field syncing, validation and saving.
 */

import { CATEGORY_STYLES, SCOPES } from '../config/constants.js';
import {
  APP_METHODS,
  APP_PLATFORMS,
  BRAND_SETS,
  CARD_NETWORKS,
  DB_ENGINES,
  ID_DOC_TYPES,
  IFSC_PATTERN,
  LOAN_ACCOUNT_TYPES
} from '../config/brands.js';
import { createId, escapeHtml, formatCardNumber, normalizeKey, normalizeMobile } from '../core/utils.js';
import { evaluatePasswordStrength } from '../core/passwords.js';
import {
  activeFilter,
  activeScope,
  collapsedCategories,
  collapsedGroups,
  items,
  setShowAllGroupChips,
  showAllGroupChips
} from '../core/state.js';
import {
  acctBankCodesRow,
  acctGoldWeightWrap,
  acctLoanFields,
  acctNumberLabel,
  acctUpiWrap,
  appPassReq,
  appPasswordWrap,
  appStrengthBar,
  appStrengthLabel,
  dbHostLabel,
  dbStrengthBar,
  dbStrengthLabel,
  fieldAcctBank,
  fieldAcctBranch,
  fieldAcctCustomer,
  fieldAcctHolder,
  fieldAcctIfsc,
  fieldAcctMicr,
  fieldAcctNumber,
  fieldAcctSwift,
  fieldAcctType,
  fieldAcctUpi,
  fieldApp2fa,
  fieldAppEmail,
  fieldAppLogin,
  fieldAppMethod,
  fieldAppMobile,
  fieldAppPassword,
  fieldAppPin,
  fieldAppPlatform,
  fieldAppRecovery,
  fieldBank,
  fieldCardNumber,
  fieldCardholder,
  fieldCategory,
  fieldCategoryBtn,
  fieldCategoryIcon,
  fieldCategoryLabel,
  fieldCvv,
  fieldDbEngine,
  fieldDbHost,
  fieldDbName,
  fieldDbOptions,
  fieldDbPassword,
  fieldDbPort,
  fieldDbUser,
  fieldDns,
  fieldExpiry,
  fieldFavorite,
  fieldGateway,
  fieldGroup,
  fieldId,
  fieldIdClasses,
  fieldIdDob,
  fieldIdExpiry,
  fieldIdIssued,
  fieldIdIssuer,
  fieldIdName,
  fieldIdNumber,
  fieldIdType,
  fieldIpAddress,
  fieldIpSecret,
  fieldIpUser,
  fieldLoanAmount,
  fieldLoanDate,
  fieldLoanDue,
  fieldLoanGold,
  fieldLoanRate,
  fieldNetwork,
  fieldNotes,
  fieldPassword,
  fieldPin,
  fieldRouterIp,
  fieldSecurity,
  fieldSubnet,
  fieldTitle,
  fieldType,
  fieldUrl,
  fieldUsername,
  fieldWifiPassword,
  formError,
  groupChips,
  groupChipsLabel,
  groupChipsWrapper,
  idDlWrap,
  idExpiryWrap,
  idNumberHint,
  idNumberLabel,
  ifscDetected,
  itemForm,
  itemModal,
  itemModalTitle,
  loginStrengthBar,
  loginStrengthLabel,
  networkDetected,
  sectionAccount,
  sectionApp,
  sectionCard,
  sectionDb,
  sectionId,
  sectionIp,
  sectionLogin,
  sectionWifi,
  titleFieldLabel,
  wifiPassReq,
  wifiStrengthBar,
  wifiStrengthLabel
} from './dom.js';
import {
  detectCardNetwork,
  getBankFromIfsc,
  getBrand,
  getBrandIconSrc,
  getBrandLoginUrl
} from '../services/brand-resolver.js';
import { formatIdNumber, getAccountBankName, getCategoryStyle, getScope } from '../domain/items.js';
import { saveCollapsedCategories, saveCollapsedGroups, saveItems } from '../core/storage.js';
import { closeModal, openModal, showToast } from './feedback.js';
import { renderCategoryIcon } from './icons.js';
import { openPickerSheet } from './picker-sheet.js';
import { renderVault } from './render-vault.js';

export const TYPE_TITLE_META = {
  login: { label: 'Title', placeholder: 'e.g., Personal Gmail' },
  card: { label: 'Card Name', placeholder: 'e.g., Chase Sapphire Credit' },
  wifi: { label: 'Network Name (SSID)', placeholder: 'e.g., Home_5G_Fiber' },
  ip: { label: 'Device / Host Name', placeholder: 'e.g., Synology NAS' },
  db: { label: 'Connection Name', placeholder: 'e.g., Orders DB (Primary)' },
  account: { label: 'Account Nickname', placeholder: 'Leave blank to auto-name', optional: true },
  id: { label: 'Title', placeholder: 'Leave blank to auto-name', optional: true },
  app: { label: 'App Name', placeholder: 'e.g., Swiggy, IRCTC, DigiLocker' }
};

export function updateStrengthBar(input, bar, label) {
  const value = input.disabled ? '' : input.value;
  const s = evaluatePasswordStrength(value);
  bar.className = `h-full rounded-full transition-all duration-300 ${s.barClass}`;
  bar.style.width = value ? `${s.score}%` : '0%';
  label.textContent = s.level;
  label.className = `text-[11px] font-semibold w-14 text-right ${s.textClass}`;
}

export function showFormError(message) {
  formError.textContent = message;
  formError.classList.remove('hidden');
  formError.scrollIntoView({ block: 'nearest' });
}

export function clearFormError() {
  formError.textContent = '';
  formError.classList.add('hidden');
}

export function setFormItemType(type, fromTab) {
  if (!TYPE_TITLE_META[type]) type = 'login';
  fieldType.value = type;

  sectionLogin.classList.toggle('hidden', type !== 'login');
  sectionCard.classList.toggle('hidden', type !== 'card');
  sectionWifi.classList.toggle('hidden', type !== 'wifi');
  sectionIp.classList.toggle('hidden', type !== 'ip');
  sectionDb.classList.toggle('hidden', type !== 'db');
  sectionAccount.classList.toggle('hidden', type !== 'account');
  sectionId.classList.toggle('hidden', type !== 'id');
  sectionApp.classList.toggle('hidden', type !== 'app');

  document.querySelectorAll('.type-tab-btn').forEach((btn) => {
    const isActive = btn.dataset.typeTab === type;
    btn.className = 'type-tab-btn flex items-center justify-center gap-1.5 py-2 px-1 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ' +
      (isActive ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-500 hover:text-slate-800 hover:bg-white/60');
    btn.setAttribute('aria-selected', String(isActive));
  });

  const meta = TYPE_TITLE_META[type];
  titleFieldLabel.innerHTML = meta.optional
    ? `${meta.label} (Optional)`
    : `${meta.label} <span class="text-rose-500">*</span>`;
  fieldTitle.placeholder = meta.placeholder;

  if (fromTab) {
    // Keep the category compatible with the chosen item type
    const current = fieldCategory.value;
    const categoryBefore = current;
    if ((type === 'card' || type === 'account') && current !== 'Banking / Finance') {
      fieldCategory.value = 'Banking / Finance';
    } else if (type === 'wifi') {
      fieldCategory.value = 'WiFi Credentials';
    } else if (type === 'ip') {
      fieldCategory.value = 'IP Config';
    } else if (type === 'db') {
      fieldCategory.value = 'Database Connections';
    } else if (type === 'id') {
      fieldCategory.value = 'ID Proofs';
    } else if (type === 'app') {
      fieldCategory.value = 'App Accounts';
    } else if (type === 'login' && ['WiFi Credentials', 'IP Config', 'Database Connections', 'ID Proofs', 'App Accounts'].includes(current)) {
      fieldCategory.value = 'Web Logins';
    }
    if (fieldCategory.value !== categoryBefore) {
      setShowAllGroupChips(false);
      resetGroupForCategoryChange();
    }
    populateGroupSuggestions();
  }

  if (type === 'wifi') syncWifiSecurityRequirement();
  if (type === 'db') syncDbEngineFields();
  if (type === 'card') updateNetworkHint();
  if (type === 'account') {
    updateIfscHint();
    syncAccountTypeFields();
  }
  if (type === 'id') syncIdTypeFields();
  if (type === 'app') syncAppMethodFields();
  if (type === 'login') autofillUrlFromGroup();
  clearFormError();
}

/**
 * Fills "Website URL" from the selected group when it's a listed brand (login items only).
 * Never overwrites a URL the user typed; an auto-filled URL follows later group changes.
 */
export function autofillUrlFromGroup() {
  const hint = document.getElementById('url-autofill-hint');
  if (fieldType.value !== 'login') return;
  const brand = getBrand(fieldCategory.value, { group: fieldGroup.value });
  const url = getBrandLoginUrl(brand);
  const isAuto = fieldUrl.dataset.autofilled === '1';
  if (url && (!fieldUrl.value.trim() || isAuto)) {
    fieldUrl.value = url;
    fieldUrl.dataset.autofilled = '1';
    hint.textContent = `Auto-filled from ${brand.name}`;
  } else if (!url && isAuto) {
    // Group no longer matches a listed brand: remove the URL we filled in
    fieldUrl.value = '';
    fieldUrl.dataset.autofilled = '0';
    hint.textContent = '';
  }
}

/** A group belongs to one category: clear it (and any URL auto-filled from it) when the category changes. */
export function resetGroupForCategoryChange() {
  fieldGroup.value = '';
  if (fieldUrl.dataset.autofilled === '1') {
    fieldUrl.value = '';
    fieldUrl.dataset.autofilled = '0';
    document.getElementById('url-autofill-hint').textContent = '';
  }
}

/** Every Group Name option for the current category (set by populateGroupSuggestions). */
let groupPickerOptions = [];

const GROUP_GENERIC_ICON = '<span class="w-8 h-8 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 7a2 2 0 012-2h4l2 2h8a2 2 0 012 2v8a2 2 0 01-2 2H5a2 2 0 01-2-2V7z" /></svg></span>';

/** Shows the chosen category (icon + name) on the Category field. */
export function syncCategoryButton() {
  const category = fieldCategory.value;
  fieldCategoryLabel.textContent = category;
  fieldCategoryIcon.innerHTML = renderCategoryIcon(category, 'w-6 h-6');
}

/** Category bottom sheet. Picking a different category fires 'change' on the hidden select. */
export function openCategoryPicker() {
  const current = fieldCategory.value;
  openPickerSheet({
    title: 'Choose category',
    options: Array.from(fieldCategory.options).map((o) => ({
      value: o.value,
      label: o.textContent.trim(),
      iconHtml: renderCategoryIcon(o.value, 'w-8 h-8'),
      selected: o.value === current
    })),
    returnFocus: fieldCategoryBtn,
    onPick: (value) => {
      if (value === fieldCategory.value) return;
      fieldCategory.value = value;
      fieldCategory.dispatchEvent(new Event('change'));
    }
  });
}

/**
 * Group Name bottom sheet: your groups for this category, then popular ones, plus a search box
 * where a new group name can be typed. Picking fires 'input' on the field (URL auto-fill).
 */
export function openGroupPicker(initialQuery = '', forceSearchFocus = false) {
  const category = fieldCategory.value;
  const current = fieldGroup.value.trim();
  const currentKey = normalizeKey(current);
  const brandIdOf = (name) => (getBrand(category, { group: name }) || {}).id;
  const options = groupPickerOptions.map((g) => {
    const brandId = brandIdOf(g.name);
    return {
    value: g.name,
    // Short names and nicknames find the brand too: "sbi", "fb", "insta"…
    test: brandId ? (query) => brandIdOf(query) === brandId : null,
    label: g.name,
    iconHtml: g.src
      ? `<span class="w-8 h-8 rounded-lg bg-white border border-slate-200 p-1 flex items-center justify-center"><img loading="lazy" decoding="async" src="${g.src}" alt="" class="w-full h-full object-contain" draggable="false" /></span>`
      : GROUP_GENERIC_ICON,
    section: g.existing ? 'Your groups' : `Popular ${category}`,
    selected: Boolean(currentKey) && normalizeKey(g.name) === currentKey
    };
  });
  if (current && !options.some((o) => o.selected)) {
    options.unshift({ value: current, label: current, iconHtml: GROUP_GENERIC_ICON, section: 'Your groups', selected: true });
  }
  const touchScreen = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  openPickerSheet({
    title: 'Group name',
    search: { placeholder: 'Search or type a new group name' },
    allowCustom: true,
    customHint: 'New group',
    emptyText: 'Type a group name above, e.g. Home WiFi or Office Servers.',
    initialQuery,
    // Open the keyboard straight away only when typing is the way to go (or there is a keyboard)
    focusSearch: forceSearchFocus || !touchScreen || options.length === 0 || Boolean(initialQuery),
    options,
    returnFocus: fieldGroup,
    onPick: (value) => {
      fieldGroup.value = value;
      fieldGroup.dispatchEvent(new Event('input'));
    }
  });
}

// Categories where a group is usually the brand itself, so brands make good group suggestions
export const GROUP_SUGGESTION_CATEGORIES = ['Social Media', 'Mail Accounts', 'Banking / Finance', 'Web Logins', 'App Accounts'];

export const GROUP_CHIP_LIMIT = 14;

// How the group is chosen. Chips: quick-pick buttons (+ "New group", which opens the Group Name
// sheet). Field: the Group Name box that opens the sheet. At least one must be true.
export const SHOW_GROUP_CHIPS = true;

export const SHOW_GROUP_FIELD = false;

const GROUP_CHIP_CHECK = '<svg class="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" stroke-width="3" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>';

/**
 * Group Name quick-pick: your existing groups first, then popular brands for the category
 * that you don't have a group for yet (with logos). Long lists collapse behind "+N more".
 */
export function populateGroupSuggestions() {
  const category = fieldCategory.value;
  syncCategoryButton();
  const seen = new Set();
  const names = [];
  items
    .filter((i) => i.category === category)
    .forEach((i) => {
      const key = normalizeKey(i.group);
      if (key && !seen.has(key)) {
        seen.add(key);
        names.push(String(i.group).trim());
      }
    });

  const set = BRAND_SETS[category];
  const usedBrandIds = new Set(names.map((n) => (getBrand(category, { group: n }) || {}).id).filter(Boolean));
  const suggestions = set && GROUP_SUGGESTION_CATEGORIES.includes(category)
    ? set.brands
      .filter((b) => !usedBrandIds.has(b.id) && !seen.has(normalizeKey(b.name)))
      .map((b) => ({ name: b.name, src: getBrandIconSrc(set, b), existing: false }))
    : [];

  const all = [
    ...names.map((n) => {
      const brand = getBrand(category, { group: n });
      return { name: n, src: brand ? brand.src : '', existing: true };
    }),
    ...suggestions
  ];
  // A new group typed in the sheet isn't in the list yet: show it first so it can be seen as chosen
  const currentGroup = fieldGroup.value.trim();
  const currentKey = normalizeKey(currentGroup);
  if (currentKey && !all.some((g) => normalizeKey(g.name) === currentKey)) {
    const brand = getBrand(category, { group: currentGroup });
    all.unshift({ name: currentGroup, src: brand ? brand.src : '', existing: true });
  }

  // The Group Name sheet lists every option, not just the visible chips
  groupPickerOptions = all;

  document.getElementById('group-field-wrap').classList.toggle('hidden', !SHOW_GROUP_FIELD);
  document.getElementById('category-group-row').classList.toggle('sm:grid-cols-2', SHOW_GROUP_FIELD);
  document.getElementById('group-chips-heading').classList.toggle('hidden', SHOW_GROUP_FIELD);

  // Without the Group Name field the chips are the only way to choose, so they always show
  // (with "New group" even when there are no suggestions).
  if (!SHOW_GROUP_CHIPS || (all.length === 0 && SHOW_GROUP_FIELD)) {
    groupChipsWrapper.classList.add('hidden');
    groupChips.innerHTML = '';
    return;
  }

  const limit = Math.max(GROUP_CHIP_LIMIT, names.length);
  let visible = showAllGroupChips ? all : all.slice(0, limit);
  const selected = currentKey ? all.find((g) => normalizeKey(g.name) === currentKey) : null;
  if (selected && !visible.includes(selected)) visible = [...visible, selected];
  const hiddenCount = all.length - visible.length;

  groupChipsWrapper.classList.remove('hidden');
  if (names.length && suggestions.length) groupChipsLabel.textContent = `Pick a group — yours first, then popular ${category}:`;
  else if (names.length) groupChipsLabel.textContent = `Your ${category} groups:`;
  else if (suggestions.length) groupChipsLabel.textContent = `Popular ${category} groups:`;
  else groupChipsLabel.textContent = 'Tap New group to name one, e.g. Home WiFi or Office Servers.';
  groupChips.innerHTML =
    visible
      .map((g) => {
        const isSelected = g === selected;
        const cls = isSelected
          ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm'
          : g.existing
            ? 'bg-slate-100 border-slate-200 text-slate-700 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200'
            : 'bg-white border-dashed border-slate-300 text-slate-600 hover:bg-indigo-50 hover:text-indigo-700 hover:border-indigo-200';
        const logo = g.src ? `<img loading="lazy" decoding="async" src="${g.src}" alt="" class="w-4 h-4 rounded-[4px] shrink-0 ${isSelected ? 'bg-white' : ''}" draggable="false" />` : '';
        return `<button type="button" data-pick-group="${escapeHtml(g.name)}" aria-pressed="${isSelected}" title="${g.existing ? 'Your group' : 'Suggested'}" class="inline-flex items-center gap-1.5 px-2.5 py-1.5 sm:py-1 rounded-lg border ${cls} text-xs font-medium transition-colors">${isSelected ? GROUP_CHIP_CHECK : ''}${logo}${escapeHtml(g.name)}</button>`;
      })
      .join('') +
    (hiddenCount > 0
      ? `<button type="button" data-more-groups class="px-2.5 py-1.5 sm:py-1 rounded-lg text-xs font-semibold text-indigo-600 hover:bg-indigo-50 transition-colors">+${hiddenCount} more</button>`
      : '') +
    `<button type="button" data-new-group class="inline-flex items-center gap-1 px-2.5 py-1.5 sm:py-1 rounded-lg border border-indigo-200 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 text-xs font-semibold transition-colors"><svg class="w-3.5 h-3.5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" /></svg>New group</button>`;
}

export function syncWifiSecurityRequirement() {
  const isOpen = fieldSecurity.value === 'Open';
  const genBtn = document.getElementById('wifi-inline-gen-btn');

  fieldWifiPassword.disabled = isOpen;
  if (isOpen) fieldWifiPassword.value = '';
  fieldWifiPassword.placeholder = isOpen ? 'Open network — no password required' : 'Enter WiFi passphrase';
  fieldWifiPassword.classList.toggle('bg-slate-50', isOpen);
  fieldWifiPassword.classList.toggle('cursor-not-allowed', isOpen);
  wifiPassReq.classList.toggle('hidden', isOpen);
  genBtn.disabled = isOpen;
  genBtn.classList.toggle('opacity-40', isOpen);
  genBtn.classList.toggle('cursor-not-allowed', isOpen);

  updateStrengthBar(fieldWifiPassword, wifiStrengthBar, wifiStrengthLabel);
}

/** Shows the network detected from the card number next to the Card Network select. */
export function updateNetworkHint() {
  const detected = detectCardNetwork(fieldCardNumber.value);
  networkDetected.textContent = !fieldNetwork.value && detected ? `Detected: ${CARD_NETWORKS[detected]}` : '';
}

/** Shows which bank the IFSC belongs to, or flags an invalid code. */
export function updateIfscHint() {
  const ifsc = fieldAcctIfsc.value.trim().toUpperCase();
  const bank = getBankFromIfsc(ifsc);
  if (!ifsc) {
    ifscDetected.textContent = '';
  } else if (ifsc.length === 11 && !IFSC_PATTERN.test(ifsc)) {
    ifscDetected.textContent = 'Invalid IFSC format';
    ifscDetected.className = 'text-[11px] font-medium text-rose-500';
    return;
  } else {
    ifscDetected.textContent = bank ? `Bank: ${bank.name}` : '';
  }
  ifscDetected.className = 'text-[11px] font-medium text-slate-400';
}

/** Shows loan fields for Gold Loan / Loan, and hides bank-transfer codes that loans don't use. */
export function syncAccountTypeFields() {
  const type = fieldAcctType.value;
  const isLoan = LOAN_ACCOUNT_TYPES.includes(type);
  acctLoanFields.classList.toggle('hidden', !isLoan);
  acctGoldWeightWrap.classList.toggle('hidden', type !== 'Gold Loan');
  acctBankCodesRow.classList.toggle('hidden', isLoan);
  acctUpiWrap.classList.toggle('hidden', isLoan);
  acctNumberLabel.innerHTML = `${isLoan ? 'Loan Number' : 'Account Number'} <span class="text-rose-500">*</span>`;
  fieldAcctNumber.placeholder = type === 'Gold Loan' ? 'e.g., GL/2026/04512' : isLoan ? 'e.g., LN/2026/0089' : 'e.g., 38291047562';
}

/** Adapts the ID form to the document type: number label/format, expiry, vehicle classes. */
export function syncIdTypeFields() {
  const t = ID_DOC_TYPES[fieldIdType.value] || ID_DOC_TYPES.other;
  idNumberLabel.innerHTML = `${t.numberLabel} <span class="text-rose-500">*</span>`;
  fieldIdNumber.placeholder = t.placeholder;
  fieldIdNumber.inputMode = fieldIdType.value === 'aadhaar' ? 'numeric' : 'text';
  idNumberHint.textContent = t.hint;
  idExpiryWrap.classList.toggle('hidden', !t.expires);
  idDlWrap.classList.toggle('hidden', fieldIdType.value !== 'dl');
  fieldIdIssuer.placeholder = t.issuer ? `e.g., ${t.issuer}` : fieldIdType.value === 'passport' ? 'e.g., Passport Office, Kochi' : 'e.g., RTO Ernakulam';
}

/** Password only matters for password logins; OTP / social / SSO apps hide it. */
export function syncAppMethodFields() {
  const usesPassword = fieldAppMethod.value === 'password';
  appPasswordWrap.classList.toggle('hidden', !usesPassword);
  appPassReq.classList.toggle('hidden', !usesPassword);
  fieldAppLogin.placeholder = fieldAppMethod.value === 'otp' ? 'Registered mobile number' : 'Phone number, email or username';
  updateStrengthBar(fieldAppPassword, appStrengthBar, appStrengthLabel);
}

export let lastDbEngine = null;

/** Adapts the DB form to the chosen engine: default port, SQLite file path, etc. */
export function syncDbEngineFields() {
  const engine = DB_ENGINES[fieldDbEngine.value] || DB_ENGINES.other;
  const isSqlite = fieldDbEngine.value === 'sqlite';
  const previousDefault = lastDbEngine && DB_ENGINES[lastDbEngine] ? DB_ENGINES[lastDbEngine].port : '';
  lastDbEngine = fieldDbEngine.value;

  // Swap in the new engine's default port unless the user typed a custom one
  if (!fieldDbPort.value || fieldDbPort.value === previousDefault) fieldDbPort.value = engine.port;
  fieldDbPort.placeholder = engine.port || '—';
  fieldDbPort.disabled = isSqlite;
  fieldDbPort.classList.toggle('bg-slate-50', isSqlite);
  if (isSqlite) fieldDbPort.value = '';

  dbHostLabel.innerHTML = `${isSqlite ? 'Database File Path' : 'Host'} <span class="text-rose-500">*</span>`;
  fieldDbHost.placeholder = isSqlite ? 'e.g., /var/lib/app/data.db' : 'e.g., db.example.internal or 10.0.14.30';
  fieldDbName.placeholder = fieldDbEngine.value === 'redis' ? 'e.g., 0 (DB index)' : 'e.g., orders';
  document.querySelector('label[for="field-db-name"]').textContent =
    fieldDbEngine.value === 'redis' ? 'DB Index' : 'Database Name';
}

export function resetItemForm() {
  itemForm.reset();
  fieldId.value = '';
  fieldType.value = 'login';
  [fieldPassword, fieldWifiPassword, fieldIpSecret, fieldDbPassword].forEach((input) => { input.type = 'password'; });
  fieldSecurity.value = 'WPA2';
  fieldNetwork.value = '';
  fieldDbEngine.value = 'postgresql';
  fieldDbPort.value = '';
  lastDbEngine = null;
  fieldAcctType.value = 'Savings';
  syncAccountTypeFields();
  fieldIdType.value = 'aadhaar';
  syncIdTypeFields();
  setShowAllGroupChips(false);
  fieldUrl.dataset.autofilled = '0';
  document.getElementById('url-autofill-hint').textContent = '';
  fieldAppPassword.type = 'password';
  fieldAppPin.type = 'password';
  fieldAppRecovery.type = 'password';
  fieldAppPlatform.value = 'both';
  fieldAppMethod.value = 'password';
  syncAppMethodFields();
  clearFormError();
  updateIfscHint();
  syncWifiSecurityRequirement();
  syncDbEngineFields();
  updateNetworkHint();
  updateStrengthBar(fieldPassword, loginStrengthBar, loginStrengthLabel);
  updateStrengthBar(fieldDbPassword, dbStrengthBar, dbStrengthLabel);
}

export function getFormScope() {
  const checked = itemForm.querySelector('input[name="item-scope"]:checked');
  return checked && checked.value === 'office' ? 'office' : 'personal';
}

export function setFormScope(scope) {
  itemForm.querySelectorAll('input[name="item-scope"]').forEach((input) => {
    input.checked = input.value === (scope === 'office' ? 'office' : 'personal');
  });
}

export function openAddItemModal(presets = {}) {
  resetItemForm();
  itemModalTitle.textContent = 'New Vault Item';
  // New items go into the vault you're looking at (or the group's vault)
  setFormScope(presets.scope || (activeScope === 'all' ? 'personal' : activeScope));

  let category = presets.category;
  if (!category && CATEGORY_STYLES[activeFilter]) category = activeFilter;
  if (!category) category = 'Web Logins';
  fieldCategory.value = category;

  const type = presets.type || getCategoryStyle(category).defaultType || 'login';
  fieldGroup.value = presets.group || '';

  setFormItemType(type, false);
  populateGroupSuggestions();
  openModal(itemModal);
  // Focus the first field for keyboard users only. On touch screens focusing would pop up the
  // keyboard and the group suggestion list before the user has tapped anything.
  const touchScreen = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (!touchScreen) setTimeout(() => (presets.group || !SHOW_GROUP_FIELD ? fieldTitle : fieldGroup).focus(), 50);
}

export function openEditItemModal(item) {
  resetItemForm();
  itemModalTitle.textContent = 'Edit Vault Item';

  fieldId.value = item.id;
  fieldCategory.value = item.category;
  fieldGroup.value = item.group || '';
  fieldTitle.value = item.title || '';
  fieldNotes.value = item.notes || '';
  fieldFavorite.checked = !!item.favorite;
  setFormScope(getScope(item));

  if (item.type === 'card') {
    fieldBank.value = item.bank || '';
    fieldNetwork.value = CARD_NETWORKS[item.network] ? item.network : '';
    fieldCardholder.value = item.cardholder || '';
    fieldCardNumber.value = formatCardNumber(item.cardNumber);
    fieldExpiry.value = item.expiry || '';
    fieldCvv.value = item.cvv || '';
    fieldPin.value = item.pin || '';
  } else if (item.type === 'db') {
    fieldDbEngine.value = DB_ENGINES[item.engine] ? item.engine : 'other';
    fieldDbHost.value = item.host || '';
    fieldDbPort.value = item.port || '';
    fieldDbName.value = item.database || '';
    fieldDbUser.value = item.dbUser || '';
    fieldDbPassword.value = item.dbPassword || '';
    fieldDbOptions.value = item.dbOptions || '';
    lastDbEngine = fieldDbEngine.value; // keep the saved port as-is
  } else if (item.type === 'account') {
    fieldAcctBank.value = item.bank || '';
    fieldAcctType.value = item.accountType || 'Savings';
    fieldAcctHolder.value = item.accountHolder || '';
    fieldAcctNumber.value = item.accountNumber || '';
    fieldAcctIfsc.value = item.ifsc || '';
    fieldAcctBranch.value = item.branch || '';
    fieldAcctMicr.value = item.micr || '';
    fieldAcctSwift.value = item.swift || '';
    fieldAcctCustomer.value = item.customerId || '';
    fieldAcctUpi.value = item.upiId || '';
    fieldLoanAmount.value = item.loanAmount || '';
    fieldLoanRate.value = item.interestRate || '';
    fieldLoanDate.value = item.loanDate || '';
    fieldLoanDue.value = item.dueDate || '';
    fieldLoanGold.value = item.goldWeight || '';
  } else if (item.type === 'app') {
    fieldAppPlatform.value = APP_PLATFORMS[item.appPlatform] ? item.appPlatform : 'both';
    fieldAppMethod.value = APP_METHODS[item.appMethod] ? item.appMethod : 'password';
    fieldAppLogin.value = item.appLogin || '';
    fieldAppPassword.value = item.appPassword || '';
    fieldAppPin.value = item.appPin || '';
    fieldAppMobile.value = item.appMobile || '';
    fieldAppEmail.value = item.appEmail || '';
    fieldApp2fa.value = item.app2fa || '';
    fieldAppRecovery.value = item.appRecovery || '';
  } else if (item.type === 'id') {
    fieldIdType.value = ID_DOC_TYPES[item.docType] ? item.docType : 'other';
    fieldIdNumber.value = formatIdNumber(item);
    fieldIdName.value = item.nameOnDoc || '';
    fieldIdDob.value = item.dob || '';
    fieldIdIssuer.value = item.issuedBy || '';
    fieldIdIssued.value = item.issueDate || '';
    fieldIdExpiry.value = item.expiryDate || '';
    fieldIdClasses.value = item.vehicleClasses || '';
  } else if (item.type === 'wifi') {
    fieldSecurity.value = item.securityType || 'WPA2';
    fieldRouterIp.value = item.routerIp || '';
    fieldWifiPassword.value = item.wifiPassword || '';
  } else if (item.type === 'ip') {
    fieldIpAddress.value = item.ipAddress || '';
    fieldSubnet.value = item.subnet || '';
    fieldGateway.value = item.gateway || '';
    fieldDns.value = item.dns || '';
    fieldIpUser.value = item.portUser || '';
    fieldIpSecret.value = item.secretKey || '';
  } else {
    fieldUsername.value = item.username || '';
    fieldPassword.value = item.password || '';
    fieldUrl.value = item.url || '';
  }

  setFormItemType(item.type, false);
  populateGroupSuggestions();
  syncWifiSecurityRequirement();
  updateStrengthBar(fieldPassword, loginStrengthBar, loginStrengthLabel);
  updateStrengthBar(fieldDbPassword, dbStrengthBar, dbStrengthLabel);
  openModal(itemModal);
}

export function handleItemFormSubmit(e) {
  e.preventDefault();
  clearFormError();

  const type = fieldType.value;
  const existingId = fieldId.value;
  const category = fieldCategory.value;
  let group = fieldGroup.value.trim();
  let title = fieldTitle.value.trim();

  // Bank accounts: default the nickname to "<Bank> <Type>", e.g. "Federal Bank Salary"
  if (!title && type === 'id') {
    title = (ID_DOC_TYPES[fieldIdType.value] || ID_DOC_TYPES.other).name;
  }
  if (!title && type === 'account') {
    const bankName = getAccountBankName({ category, bank: fieldAcctBank.value.trim(), ifsc: fieldAcctIfsc.value.trim() });
    title = [bankName, fieldAcctType.value].filter(Boolean).join(' ');
  }

  if (!group) {
    return showFormError(SHOW_GROUP_FIELD
      ? 'Please enter a group name (e.g., Gmail, ATM Cards, Home WiFi).'
      : 'Please pick a group, or tap New group to name one (e.g., Gmail, ATM Cards, Home WiFi).');
  }
  if (!title) return showFormError(`Please enter a ${TYPE_TITLE_META[type].label.toLowerCase()}.`);

  // Reuse the existing group's spelling so "gmail" joins the "Gmail" group
  const groupMatch = items.find((i) => i.category === category && normalizeKey(i.group) === normalizeKey(group));
  if (groupMatch) group = groupMatch.group.trim();

  const record = {
    id: existingId || createId(),
    type,
    category,
    group,
    title,
    scope: getFormScope(),
    favorite: fieldFavorite.checked,
    notes: fieldNotes.value.trim()
  };

  if (type === 'login') {
    const username = fieldUsername.value.trim();
    const password = fieldPassword.value;
    if (!username) return showFormError('Please enter a username or email.');
    if (!password) return showFormError('Please enter or generate a password.');
    Object.assign(record, { username, password, url: fieldUrl.value.trim() });
  } else if (type === 'card') {
    const cardholder = fieldCardholder.value.trim();
    const digits = fieldCardNumber.value.replace(/\D/g, '');
    const expiry = fieldExpiry.value.trim();
    const cvv = fieldCvv.value.trim();
    const pin = fieldPin.value.trim();
    if (!cardholder) return showFormError('Please enter the cardholder name.');
    if (digits.length < 12 || digits.length > 16) return showFormError('Card number must be 12–16 digits.');
    if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry)) return showFormError('Expiry must be in MM/YY format.');
    if (!/^\d{3,4}$/.test(cvv)) return showFormError('CVV must be 3 or 4 digits.');
    if (!/^\d{4,6}$/.test(pin)) return showFormError('ATM PIN must be 4 to 6 digits.');
    Object.assign(record, {
      bank: fieldBank.value.trim(),
      network: fieldNetwork.value,
      cardholder: cardholder.toUpperCase(),
      cardNumber: formatCardNumber(digits),
      expiry,
      cvv,
      pin
    });
  } else if (type === 'wifi') {
    const securityType = fieldSecurity.value;
    const wifiPassword = securityType === 'Open' ? '' : fieldWifiPassword.value;
    if (securityType !== 'Open' && !wifiPassword) return showFormError('Please enter the WiFi password.');
    if ((securityType === 'WPA2' || securityType === 'WPA3') && wifiPassword.length < 8) {
      return showFormError(`${securityType} passphrases must be at least 8 characters.`);
    }
    Object.assign(record, { securityType, wifiPassword, routerIp: fieldRouterIp.value.trim() });
  } else if (type === 'ip') {
    const ipAddress = fieldIpAddress.value.trim();
    if (!ipAddress) return showFormError('Please enter an IP address.');
    Object.assign(record, {
      ipAddress,
      subnet: fieldSubnet.value.trim(),
      gateway: fieldGateway.value.trim(),
      dns: fieldDns.value.trim(),
      portUser: fieldIpUser.value.trim(),
      secretKey: fieldIpSecret.value
    });
  } else if (type === 'db') {
    const engine = fieldDbEngine.value;
    const host = fieldDbHost.value.trim();
    const port = fieldDbPort.value.trim();
    if (!host) return showFormError(engine === 'sqlite' ? 'Please enter the database file path.' : 'Please enter the database host.');
    if (port && (!/^\d{1,5}$/.test(port) || +port < 1 || +port > 65535)) {
      return showFormError('Port must be a number between 1 and 65535.');
    }
    Object.assign(record, {
      engine,
      host,
      port: engine === 'sqlite' ? '' : port || (DB_ENGINES[engine] || DB_ENGINES.other).port,
      database: fieldDbName.value.trim(),
      dbUser: fieldDbUser.value.trim(),
      dbPassword: fieldDbPassword.value,
      dbOptions: fieldDbOptions.value.trim().replace(/^\?/, '')
    });
  } else if (type === 'app') {
    const appMethod = APP_METHODS[fieldAppMethod.value] ? fieldAppMethod.value : 'password';
    const appLoginRaw = fieldAppLogin.value.trim();
    const appPassword = appMethod === 'password' ? fieldAppPassword.value : '';
    const appPin = fieldAppPin.value.trim();
    const appMobile = normalizeMobile(fieldAppMobile.value);
    const appEmail = fieldAppEmail.value.trim();
    if (!appLoginRaw) return showFormError('Please enter the login ID (phone, email or username).');
    if (appMethod === 'password' && !appPassword) return showFormError('Please enter the app password, or choose a different sign-in method.');
    if (appPin && !/^\d{4,6}$/.test(appPin)) return showFormError('App PIN / MPIN must be 4 to 6 digits.');
    if (fieldAppMobile.value.trim() && !/^\+?\d[\d ]{7,15}$/.test(appMobile)) return showFormError('Please enter a valid mobile number.');
    if (appEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(appEmail)) return showFormError('Please enter a valid email address.');
    // A bare 10-digit login is a phone number: store it in the same +91 format
    const appLogin = /^[\d +]+$/.test(appLoginRaw) ? normalizeMobile(appLoginRaw) || appLoginRaw : appLoginRaw;
    Object.assign(record, {
      appPlatform: APP_PLATFORMS[fieldAppPlatform.value] ? fieldAppPlatform.value : 'both',
      appMethod,
      appLogin,
      appPassword,
      appPin,
      appMobile,
      appEmail,
      app2fa: fieldApp2fa.value.trim(),
      appRecovery: fieldAppRecovery.value.trim()
    });
  } else if (type === 'id') {
    const docType = ID_DOC_TYPES[fieldIdType.value] ? fieldIdType.value : 'other';
    const t = ID_DOC_TYPES[docType];
    const docNumber = t.normalize(fieldIdNumber.value);
    if (!docNumber) return showFormError(`Please enter the ${t.numberLabel}.`);
    if (!t.pattern.test(docNumber)) return showFormError(t.error);
    const dob = fieldIdDob.value;
    const issueDate = fieldIdIssued.value;
    const expiryDate = t.expires ? fieldIdExpiry.value : '';
    const todayIso = new Date().toISOString().slice(0, 10);
    if (dob && dob > todayIso) return showFormError('Date of birth cannot be in the future.');
    if (issueDate && expiryDate && expiryDate < issueDate) return showFormError('"Valid till" cannot be before the issue date.');
    Object.assign(record, {
      docType,
      docNumber,
      nameOnDoc: fieldIdName.value.trim().toUpperCase(),
      dob,
      issuedBy: fieldIdIssuer.value.trim(),
      issueDate,
      expiryDate,
      vehicleClasses: docType === 'dl' ? fieldIdClasses.value.trim().toUpperCase() : ''
    });
  } else if (type === 'account') {
    const accountType = fieldAcctType.value;
    const isLoan = LOAN_ACCOUNT_TYPES.includes(accountType);
    const numberLabel = isLoan ? 'Loan number' : 'Account number';
    const accountHolder = fieldAcctHolder.value.trim();
    // Keep "/" and "-" (KSFE / loan numbers like GL/2026/04512); drop spaces only
    const accountNumber = fieldAcctNumber.value.replace(/\s/g, '').toUpperCase();
    const ifsc = fieldAcctIfsc.value.trim().toUpperCase();
    // Loans hide MICR / SWIFT / UPI, so ignore whatever those hidden fields hold
    const micr = isLoan ? '' : fieldAcctMicr.value.trim();
    const swift = isLoan ? '' : fieldAcctSwift.value.trim().toUpperCase();
    const upiId = isLoan ? '' : fieldAcctUpi.value.trim();
    if (!accountHolder) return showFormError('Please enter the account holder name.');
    if (!/^[A-Z0-9][A-Z0-9/-]{4,32}[A-Z0-9]$/.test(accountNumber) || accountNumber.replace(/[/-]/g, '').length < 4) {
      return showFormError(`${numberLabel} must be 6–34 characters: letters, digits, "/" or "-".`);
    }

    let loanFields = {};
    if (isLoan) {
      const num = (v) => v.trim().replace(/,/g, '');
      const loanAmount = num(fieldLoanAmount.value);
      const interestRate = num(fieldLoanRate.value);
      const goldWeight = accountType === 'Gold Loan' ? num(fieldLoanGold.value) : '';
      const loanDate = fieldLoanDate.value;
      const dueDate = fieldLoanDue.value;
      if (loanAmount && !(Number(loanAmount) > 0)) return showFormError('Loan amount must be a positive number.');
      if (interestRate && !(Number(interestRate) >= 0 && Number(interestRate) <= 60)) return showFormError('Interest rate must be between 0 and 60 % p.a.');
      if (goldWeight && !(Number(goldWeight) > 0)) return showFormError('Gold weight must be a positive number of grams.');
      if (loanDate && dueDate && dueDate < loanDate) return showFormError('Due / renewal date cannot be before the loan date.');
      loanFields = { loanAmount, interestRate, goldWeight, loanDate, dueDate };
    }
    if (ifsc && !IFSC_PATTERN.test(ifsc)) return showFormError('IFSC must be 11 characters: 4 letters, a zero, then 6 letters/digits (e.g., SBIN0070123).');
    if (micr && !/^\d{9}$/.test(micr)) return showFormError('MICR code must be exactly 9 digits.');
    if (swift && !/^[A-Z]{6}[A-Z0-9]{2}([A-Z0-9]{3})?$/.test(swift)) return showFormError('SWIFT / BIC must be 8 or 11 characters (e.g., SBININBB).');
    if (upiId && !/^[A-Za-z0-9._-]{2,256}@[A-Za-z][A-Za-z0-9]{1,63}$/.test(upiId)) return showFormError('UPI ID should look like name@bank (e.g., alexrivera@sbi).');
    Object.assign(record, {
      bank: fieldAcctBank.value.trim(),
      accountHolder: accountHolder.toUpperCase(),
      accountNumber,
      accountType,
      ifsc,
      branch: fieldAcctBranch.value.trim(),
      micr,
      swift,
      customerId: fieldAcctCustomer.value.trim(),
      upiId,
      ...loanFields
    });
  }

  const index = existingId ? items.findIndex((i) => i.id === existingId) : -1;
  if (index >= 0) items[index] = record;
  else items.push(record);
  saveItems();

  // Make sure the saved item is visible
  collapsedCategories.delete(category);
  collapsedGroups.delete(normalizeKey(group));
  saveCollapsedCategories();
  saveCollapsedGroups();

  closeModal(itemModal);
  renderVault();
  const vaultLabel = SCOPES[record.scope].label;
  if (activeScope !== 'all' && record.scope !== activeScope) {
    // Saved into the other vault, so it's no longer in this view
    showToast(`Saved "${title}" to ${vaultLabel} — switch to ${vaultLabel} to see it`);
  } else {
    showToast(index >= 0 ? `Updated "${title}"` : `Added "${title}" to ${group} (${vaultLabel})`);
  }
}
