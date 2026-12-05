/**
 * Wires every UI event listener. Called once from main.js.
 */

import { CATEGORY_ORDER } from '../config/constants.js';
import { BANK_BRANDS } from '../config/brands.js';
import { escapeHtml, formatCardNumber, formatExpiry, randomInt } from '../core/utils.js';
import { generatePassword } from '../core/passwords.js';
import {
  activeFilter,
  collapsedCategories,
  collapsedGroups,
  items,
  pendingDeleteId,
  revealedSecrets,
  searchQuery,
  setActiveFilter,
  setActiveScope,
  setItems,
  setPendingDeleteId,
  setSearchQuery,
  setShowAllGroupChips,
  setViewMode,
  viewMode
} from '../core/state.js';
import {
  appStrengthBar,
  appStrengthLabel,
  backupModal,
  bankList,
  clearSearchBtn,
  closeSidebarBtn,
  confirmDeleteBtn,
  dbStrengthBar,
  dbStrengthLabel,
  deleteItemName,
  deleteModal,
  fieldAcctIfsc,
  fieldAcctMicr,
  fieldAcctNumber,
  fieldAcctSwift,
  fieldAcctType,
  fieldAppMethod,
  fieldAppPassword,
  fieldAppPin,
  fieldCardNumber,
  fieldCategory,
  fieldCategoryBtn,
  fieldDbEngine,
  fieldDbPassword,
  fieldDbPort,
  fieldExpiry,
  fieldGroup,
  fieldIdNumber,
  fieldIdType,
  fieldLoanAmount,
  fieldLoanGold,
  fieldLoanRate,
  fieldNetwork,
  fieldPassword,
  fieldSecurity,
  fieldUrl,
  fieldWifiPassword,
  genLength,
  genLower,
  genNumbers,
  genOutput,
  genSymbols,
  genUpper,
  generatorModal,
  groupChips,
  itemForm,
  itemModal,
  loginStrengthBar,
  loginStrengthLabel,
  openSidebarBtn,
  searchInput,
  sidebarBackdrop,
  toggleExpandAllBtn,
  vaultContainer,
  viewFlatBtn,
  viewGroupedBtn,
  wifiStrengthBar,
  wifiStrengthLabel
} from './dom.js';
import {
  buildAccountSummary,
  buildConnectionString,
  buildGroups,
  buildIdSummary,
  getFilteredItems,
  getHostPort
} from '../domain/items.js';
import {
  saveCollapsedCategories,
  saveCollapsedGroups,
  saveItems,
  saveScope,
  saveViewMode
} from '../core/storage.js';
import {
  closeAllModals,
  closeModal,
  closeSidebar,
  copyToClipboard,
  openModal,
  openSidebar,
  showToast
} from './feedback.js';
import { renderVault } from './render-vault.js';
import {
  autofillUrlFromGroup,
  openCategoryPicker,
  openGroupPicker,
  handleItemFormSubmit,
  openAddItemModal,
  openEditItemModal,
  populateGroupSuggestions,
  resetGroupForCategoryChange,
  setFormItemType,
  syncAccountTypeFields,
  syncAppMethodFields,
  syncDbEngineFields,
  syncIdTypeFields,
  syncWifiSecurityRequirement,
  updateIfscHint,
  updateNetworkHint,
  updateStrengthBar
} from './item-form.js';
import { ensureAtLeastOneOption, refreshGenerator } from './generator.js';

export function bindEvents() {
  // Mobile Sidebar Toggle
  openSidebarBtn.addEventListener('click', openSidebar);

  closeSidebarBtn.addEventListener('click', closeSidebar);

  sidebarBackdrop.addEventListener('click', closeSidebar);

  // Sidebar Navigation Filters
  document.querySelectorAll('.nav-filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveFilter(btn.dataset.filter);
      closeSidebar();
      renderVault();
    });
  });

  // Live Search Input
  searchInput.addEventListener('input', (e) => {
    setSearchQuery(e.target.value);
    clearSearchBtn.classList.toggle('hidden', searchQuery.length === 0);
    renderVault();
  });

  clearSearchBtn.addEventListener('click', () => {
    setSearchQuery('');
    searchInput.value = '';
    clearSearchBtn.classList.add('hidden');
    searchInput.focus();
    renderVault();
  });

  // Personal / Office vault switcher
  document.querySelectorAll('#scope-switcher [data-scope]').forEach((btn) => {
    btn.addEventListener('click', () => {
      setActiveScope(btn.dataset.scope);
      saveScope();
      renderVault();
    });
  });

  // View Mode Switcher
  viewGroupedBtn.addEventListener('click', () => {
    setViewMode('grouped');
    saveViewMode();
    renderVault();
  });

  viewFlatBtn.addEventListener('click', () => {
    setViewMode('flat');
    saveViewMode();
    renderVault();
  });

  // Expand / Collapse All Groups or Categories
  toggleExpandAllBtn.addEventListener('click', () => {
    const filtered = getFilteredItems();
    if (activeFilter === 'all' && viewMode === 'grouped') {
      const visibleCats = CATEGORY_ORDER.filter((cat) => filtered.some((i) => i.category === cat));
      const allCatsCollapsed = visibleCats.length > 0 && visibleCats.every((cat) => collapsedCategories.has(cat));
      if (allCatsCollapsed) {
        // Expand all categories AND all their sub-category groups
        visibleCats.forEach((cat) => collapsedCategories.delete(cat));
        buildGroups(filtered).forEach((g) => collapsedGroups.delete(g.key));
      } else {
        // Collapse all categories into their sub-category summary mode
        visibleCats.forEach((cat) => collapsedCategories.add(cat));
      }
      saveCollapsedCategories();
      saveCollapsedGroups();
    } else {
      const groups = buildGroups(filtered);
      const allCollapsed = groups.length > 0 && groups.every((g) => collapsedGroups.has(g.key));
      if (allCollapsed) {
        groups.forEach((g) => collapsedGroups.delete(g.key));
      } else {
        groups.forEach((g) => collapsedGroups.add(g.key));
      }
      saveCollapsedGroups();
    }
    renderVault();
  });

  // New Item Triggers
  document.getElementById('new-item-btn').addEventListener('click', () => openAddItemModal());

  document.getElementById('empty-add-btn').addEventListener('click', () => openAddItemModal());

  // Item Modal Type Tabs
  document.querySelectorAll('.type-tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setFormItemType(btn.dataset.typeTab, true);
    });
  });

  // Category change updates quick-pick group chips
  fieldCategory.addEventListener('change', () => {
    setShowAllGroupChips(false);
    resetGroupForCategoryChange();
    populateGroupSuggestions();
  });

  // Quick-pick group chips
  groupChips.addEventListener('click', (e) => {
    if (e.target.closest('[data-more-groups]')) {
      setShowAllGroupChips(true);
      populateGroupSuggestions();
      return;
    }
    if (e.target.closest('[data-new-group]')) {
      openGroupPicker('', true);
      return;
    }
    const chip = e.target.closest('[data-pick-group]');
    if (!chip) return;
    fieldGroup.value = chip.dataset.pickGroup;
    fieldGroup.dispatchEvent(new Event('input'));
  });

  // Choosing a group (chip or sheet) fills the URL and marks the chosen chip
  fieldGroup.addEventListener('input', () => {
    autofillUrlFromGroup();
    populateGroupSuggestions();
  });

  // Category and Group Name open bottom-sheet pickers (ui/picker-sheet.js)
  fieldCategoryBtn.addEventListener('click', openCategoryPicker);

  fieldGroup.addEventListener('click', () => openGroupPicker());

  // Keyboard: Enter / Space / ↓ open the Group sheet; typing a letter opens it with that letter
  fieldGroup.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
      e.preventDefault();
      openGroupPicker();
    } else if (e.key.length === 1) {
      e.preventDefault();
      openGroupPicker(e.key);
    }
  });

  fieldGroup.addEventListener('change', autofillUrlFromGroup);

  // A URL the user types themselves is never replaced
  fieldUrl.addEventListener('input', () => {
    fieldUrl.dataset.autofilled = '0';
    document.getElementById('url-autofill-hint').textContent = '';
  });

  // Auto-format Card Number & Expiry
  fieldCardNumber.addEventListener('input', (e) => {
    e.target.value = formatCardNumber(e.target.value);
  });

  fieldExpiry.addEventListener('input', (e) => {
    e.target.value = formatExpiry(e.target.value);
  });

  // WiFi Security Requirement & Live Strength Bars
  fieldSecurity.addEventListener('change', syncWifiSecurityRequirement);

  fieldPassword.addEventListener('input', () => {
    updateStrengthBar(fieldPassword, loginStrengthBar, loginStrengthLabel);
  });

  fieldWifiPassword.addEventListener('input', () => {
    updateStrengthBar(fieldWifiPassword, wifiStrengthBar, wifiStrengthLabel);
  });

  // Card network hint & bank suggestions
  fieldCardNumber.addEventListener('input', updateNetworkHint);

  fieldNetwork.addEventListener('change', updateNetworkHint);

  bankList.innerHTML = BANK_BRANDS.map((b) => `<option value="${escapeHtml(b.name)}"></option>`).join('');

  // Bank account inputs: normalise as the user types
  fieldAcctNumber.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^A-Za-z0-9/\- ]/g, '').toUpperCase();
  });

  fieldAcctType.addEventListener('change', syncAccountTypeFields);

  fieldIdType.addEventListener('change', syncIdTypeFields);

  fieldAppMethod.addEventListener('change', syncAppMethodFields);

  fieldAppPassword.addEventListener('input', () => updateStrengthBar(fieldAppPassword, appStrengthBar, appStrengthLabel));

  fieldAppPin.addEventListener('input', (e) => { e.target.value = e.target.value.replace(/\D/g, '').slice(0, 6); });

  document.getElementById('app-inline-gen-btn').addEventListener('click', () => {
    fieldAppPassword.value = generatePassword({ length: 16, upper: true, lower: true, numbers: true, symbols: true });
    fieldAppPassword.type = 'text';
    updateStrengthBar(fieldAppPassword, appStrengthBar, appStrengthLabel);
  });

  fieldIdNumber.addEventListener('input', (e) => {
    if (fieldIdType.value === 'aadhaar') {
      // Group Aadhaar as 1234 5678 9012 while typing
      const digits = e.target.value.replace(/\D/g, '').slice(0, 12);
      e.target.value = digits.replace(/(\d{4})(?=\d)/g, '$1 ');
    } else {
      e.target.value = e.target.value.replace(/[^A-Za-z0-9 ./-]/g, '').toUpperCase();
    }
  });

  [fieldLoanAmount, fieldLoanRate, fieldLoanGold].forEach((input) => {
    input.addEventListener('input', (e) => {
      e.target.value = e.target.value.replace(/[^0-9.,]/g, '');
    });
  });

  fieldAcctIfsc.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 11);
    updateIfscHint();
  });

  fieldAcctMicr.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 9);
  });

  fieldAcctSwift.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/[^A-Za-z0-9]/g, '').toUpperCase().slice(0, 11);
  });

  // Database engine defaults, numeric port & strength bar
  fieldDbEngine.addEventListener('change', syncDbEngineFields);

  fieldDbPort.addEventListener('input', (e) => {
    e.target.value = e.target.value.replace(/\D/g, '').slice(0, 5);
  });

  fieldDbPassword.addEventListener('input', () => {
    updateStrengthBar(fieldDbPassword, dbStrengthBar, dbStrengthLabel);
  });

  document.getElementById('db-inline-gen-btn').addEventListener('click', () => {
    // URL-safe symbols only, so the password works unescaped in most connection strings
    const raw = generatePassword({ length: 20, upper: true, lower: true, numbers: true, symbols: false });
    const symbols = '-_.~';
    const chars = raw.split('');
    for (let i = 0; i < 3; i++) chars[randomInt(chars.length)] = symbols[randomInt(symbols.length)];
    fieldDbPassword.value = chars.join('');
    fieldDbPassword.type = 'text';
    updateStrengthBar(fieldDbPassword, dbStrengthBar, dbStrengthLabel);
  });

  // Inline Strong Password Generators
  document.getElementById('login-inline-gen-btn').addEventListener('click', () => {
    fieldPassword.value = generatePassword({
      length: 16,
      upper: true,
      lower: true,
      numbers: true,
      symbols: true
    });
    fieldPassword.type = 'text';
    updateStrengthBar(fieldPassword, loginStrengthBar, loginStrengthLabel);
  });

  document.getElementById('wifi-inline-gen-btn').addEventListener('click', () => {
    if (fieldSecurity.value === 'Open') return;
    fieldWifiPassword.value = generatePassword({
      length: 16,
      upper: true,
      lower: true,
      numbers: true,
      symbols: true
    });
    fieldWifiPassword.type = 'text';
    updateStrengthBar(fieldWifiPassword, wifiStrengthBar, wifiStrengthLabel);
  });

  // Modal Input Visibility Toggles
  document.querySelectorAll('[data-toggle-input]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const input = document.getElementById(btn.dataset.toggleInput);
      if (!input) return;
      input.type = input.type === 'password' ? 'text' : 'password';
    });
  });

  // Form Submit
  itemForm.addEventListener('submit', handleItemFormSubmit);

  // Vault Event Delegation (Categories + Groups + Cards)
  vaultContainer.addEventListener('click', (e) => {
    const addToCategoryBtn = e.target.closest('[data-action="add-to-category"]');
    if (addToCategoryBtn) {
      e.stopPropagation();
      openAddItemModal({
        category: addToCategoryBtn.dataset.category,
        type: addToCategoryBtn.dataset.defaultType
      });
      return;
    }

    const addToGroupBtn = e.target.closest('[data-action="add-to-group"]');
    if (addToGroupBtn) {
      e.stopPropagation();
      openAddItemModal({
        group: addToGroupBtn.dataset.groupName,
        scope: addToGroupBtn.dataset.groupScope,
        type: addToGroupBtn.dataset.groupType,
        category: addToGroupBtn.dataset.groupCategory
      });
      return;
    }

    const expandFromSubBtn = e.target.closest('[data-action="expand-category-from-sub"]');
    if (expandFromSubBtn) {
      const cat = expandFromSubBtn.dataset.category;
      const groupKey = expandFromSubBtn.dataset.groupKey;
      collapsedCategories.delete(cat);
      if (groupKey) collapsedGroups.delete(groupKey);
      saveCollapsedCategories();
      saveCollapsedGroups();
      renderVault();
      return;
    }

    const categoryHeader = e.target.closest('[data-action="toggle-category"]');
    if (categoryHeader) {
      const cat = categoryHeader.dataset.category;
      if (collapsedCategories.has(cat)) collapsedCategories.delete(cat);
      else collapsedCategories.add(cat);
      saveCollapsedCategories();
      renderVault();
      return;
    }

    const groupHeader = e.target.closest('[data-action="toggle-group"]');
    if (groupHeader) {
      const key = groupHeader.dataset.groupKey;
      if (collapsedGroups.has(key)) collapsedGroups.delete(key);
      else collapsedGroups.add(key);
      saveCollapsedGroups();
      renderVault();
      return;
    }

    const actionBtn = e.target.closest('[data-action]');
    if (!actionBtn) return;

    const card = actionBtn.closest('[data-item-id]');
    if (!card) return;

    const id = card.dataset.itemId;
    const item = items.find((i) => i.id === id);
    if (!item) return;

    const action = actionBtn.dataset.action;

    if (action === 'toggle-secret') {
      const secretKey = `${id}:${actionBtn.dataset.secret}`;
      if (revealedSecrets.has(secretKey)) revealedSecrets.delete(secretKey);
      else revealedSecrets.add(secretKey);
      renderVault();
    } else if (action === 'copy') {
      const field = actionBtn.dataset.field;
      const toastMap = {
        username: 'Username copied to clipboard',
        password: 'Password copied to clipboard',
        cardNumber: 'Card number copied to clipboard',
        cvv: 'CVV copied to clipboard',
        pin: 'ATM PIN copied to clipboard',
        title: 'WiFi SSID copied to clipboard',
        wifiPassword: 'WiFi password copied to clipboard',
        ipAddress: 'IP address copied to clipboard',
        gateway: 'Gateway copied to clipboard',
        secretKey: 'Password / key copied to clipboard',
        hostPort: 'Host copied to clipboard',
        database: 'Database name copied to clipboard',
        dbUser: 'Database username copied to clipboard',
        dbPassword: 'Database password copied to clipboard',
        connectionString: 'Connection string copied to clipboard',
        accountNumber: 'Account number copied to clipboard',
        accountSummary: 'Account details copied to clipboard',
        ifsc: 'IFSC code copied to clipboard',
        micr: 'MICR code copied to clipboard',
        swift: 'SWIFT / BIC copied to clipboard',
        customerId: 'Customer ID copied to clipboard',
        upiId: 'UPI ID copied to clipboard',
        docNumber: 'Document number copied to clipboard',
        idSummary: 'ID details copied to clipboard',
        appLogin: 'Login ID copied to clipboard',
        appPassword: 'App password copied to clipboard',
        appPin: 'App PIN copied to clipboard',
        appMobile: 'Mobile number copied to clipboard',
        appEmail: 'Email copied to clipboard',
        appRecovery: 'Recovery key copied to clipboard'
      };
      // Computed copy values; everything else copies the item field as-is
      const computed = {
        cardNumber: () => formatCardNumber(item.cardNumber),
        hostPort: () => getHostPort(item),
        connectionString: () => buildConnectionString(item, false),
        accountSummary: () => buildAccountSummary(item),
        idSummary: () => buildIdSummary(item)
      };
      const value = computed[field] ? computed[field]() : item[field];
      if (value) {
        copyToClipboard(value, toastMap[field] || 'Copied to clipboard');
      }
    } else if (action === 'favorite') {
      item.favorite = !item.favorite;
      saveItems();
      renderVault();
      showToast(item.favorite ? `Pinned "${item.title}" to Favorites` : `Removed "${item.title}" from Favorites`);
    } else if (action === 'edit') {
      openEditItemModal(item);
    } else if (action === 'delete') {
      setPendingDeleteId(item.id);
      deleteItemName.textContent = item.title;
      openModal(deleteModal);
    }
  });

  // Keyboard accessibility for category headers, sub-category summaries, and group headers
  vaultContainer.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    if (e.target.closest('button')) return;

    const expandFromSub = e.target.closest('[data-action="expand-category-from-sub"]');
    if (expandFromSub) {
      e.preventDefault();
      collapsedCategories.delete(expandFromSub.dataset.category);
      if (expandFromSub.dataset.groupKey) collapsedGroups.delete(expandFromSub.dataset.groupKey);
      saveCollapsedCategories();
      saveCollapsedGroups();
      renderVault();
      return;
    }

    const categoryHeader = e.target.closest('[data-action="toggle-category"]');
    if (categoryHeader) {
      e.preventDefault();
      const cat = categoryHeader.dataset.category;
      if (collapsedCategories.has(cat)) collapsedCategories.delete(cat);
      else collapsedCategories.add(cat);
      saveCollapsedCategories();
      renderVault();
      return;
    }

    const groupHeader = e.target.closest('[data-action="toggle-group"]');
    if (!groupHeader) return;
    e.preventDefault();
    const key = groupHeader.dataset.groupKey;
    if (collapsedGroups.has(key)) collapsedGroups.delete(key);
    else collapsedGroups.add(key);
    saveCollapsedGroups();
    renderVault();
  });

  // Confirm Delete
  confirmDeleteBtn.addEventListener('click', () => {
    if (!pendingDeleteId) return;
    const target = items.find((i) => i.id === pendingDeleteId);
    setItems(items.filter((i) => i.id !== pendingDeleteId));
    setPendingDeleteId(null);
    saveItems();
    renderVault();
    closeModal(deleteModal);
    if (target) showToast(`Deleted "${target.title}"`);
  });

  // Standalone Password Generator Modal
  document.getElementById('open-generator-btn').addEventListener('click', () => {
    closeSidebar();
    refreshGenerator();
    openModal(generatorModal);
  });

  document.getElementById('gen-refresh-btn').addEventListener('click', refreshGenerator);

  document.getElementById('gen-copy-btn').addEventListener('click', () => {
    copyToClipboard(genOutput.textContent, 'Generated password copied to clipboard');
  });

  document.getElementById('gen-copy-primary-btn').addEventListener('click', () => {
    copyToClipboard(genOutput.textContent, 'Generated password copied to clipboard');
  });

  genLength.addEventListener('input', refreshGenerator);

  [genUpper, genLower, genNumbers, genSymbols].forEach((cb) => {
    cb.addEventListener('change', () => ensureAtLeastOneOption(cb));
  });

  // Close Modals
  document.querySelectorAll('[data-close-modal]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = document.getElementById(btn.dataset.closeModal);
      if (target) closeModal(target);
    });
  });

  [itemModal, generatorModal, deleteModal, backupModal].forEach((modal) => {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal(modal);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeAllModals();
      closeSidebar();
    }
  });

}
