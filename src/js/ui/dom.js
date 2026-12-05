/**
 * Cached references to DOM elements (looked up once at start-up).
 */

export const sidebar = document.getElementById('sidebar');

export const sidebarBackdrop = document.getElementById('sidebar-backdrop');

export const openSidebarBtn = document.getElementById('open-sidebar-btn');

export const closeSidebarBtn = document.getElementById('close-sidebar-btn');

export const searchInput = document.getElementById('search-input');

export const clearSearchBtn = document.getElementById('clear-search-btn');

export const viewGroupedBtn = document.getElementById('view-grouped-btn');

export const viewFlatBtn = document.getElementById('view-flat-btn');

export const toggleExpandAllBtn = document.getElementById('toggle-expand-all-btn');

export const expandAllLabel = document.getElementById('expand-all-label');

export const viewTitle = document.getElementById('view-title');

export const viewSubtitle = document.getElementById('view-subtitle');

export const resultsCount = document.getElementById('results-count');

export const vaultContainer = document.getElementById('vault-container');

export const emptyState = document.getElementById('empty-state');

export const emptyTitle = document.getElementById('empty-title');

export const emptyMessage = document.getElementById('empty-message');

// Item Modal Elements
export const itemModal = document.getElementById('item-modal');

export const itemModalTitle = document.getElementById('item-modal-title');

export const itemForm = document.getElementById('item-form');

export const formError = document.getElementById('form-error');

export const fieldId = document.getElementById('field-id');

export const fieldType = document.getElementById('field-type');

export const fieldCategory = document.getElementById('field-category');

export const fieldGroup = document.getElementById('field-group');

export const fieldCategoryBtn = document.getElementById('field-category-btn');

export const fieldCategoryIcon = document.getElementById('field-category-icon');

export const fieldCategoryLabel = document.getElementById('field-category-label');

export const groupChipsWrapper = document.getElementById('group-chips-wrapper');

export const groupChipsLabel = document.getElementById('group-chips-label');

export const groupChips = document.getElementById('group-chips');

export const titleFieldLabel = document.getElementById('title-field-label');

export const fieldTitle = document.getElementById('field-title');

// Type-Specific Sections & Inputs
export const sectionLogin = document.getElementById('section-login');

export const fieldUsername = document.getElementById('field-username');

export const fieldPassword = document.getElementById('field-password');

export const fieldUrl = document.getElementById('field-url');

export const loginStrengthBar = document.getElementById('login-strength-bar');

export const loginStrengthLabel = document.getElementById('login-strength-label');

export const sectionCard = document.getElementById('section-card');

export const fieldCardholder = document.getElementById('field-cardholder');

export const fieldCardNumber = document.getElementById('field-card-number');

export const fieldExpiry = document.getElementById('field-expiry');

export const fieldCvv = document.getElementById('field-cvv');

export const fieldPin = document.getElementById('field-pin');

export const sectionWifi = document.getElementById('section-wifi');

export const fieldSecurity = document.getElementById('field-security');

export const fieldRouterIp = document.getElementById('field-router-ip');

export const fieldWifiPassword = document.getElementById('field-wifi-password');

export const wifiPassReq = document.getElementById('wifi-pass-req');

export const wifiStrengthBar = document.getElementById('wifi-strength-bar');

export const wifiStrengthLabel = document.getElementById('wifi-strength-label');

export const sectionIp = document.getElementById('section-ip');

export const fieldIpAddress = document.getElementById('field-ip-address');

export const fieldSubnet = document.getElementById('field-subnet');

export const fieldGateway = document.getElementById('field-gateway');

export const fieldDns = document.getElementById('field-dns');

export const fieldIpUser = document.getElementById('field-ip-user');

export const fieldIpSecret = document.getElementById('field-ip-secret');

export const fieldBank = document.getElementById('field-bank');

export const bankList = document.getElementById('bank-list');

export const fieldNetwork = document.getElementById('field-network');

export const networkDetected = document.getElementById('network-detected');

export const sectionDb = document.getElementById('section-db');

export const fieldDbEngine = document.getElementById('field-db-engine');

export const fieldDbHost = document.getElementById('field-db-host');

export const dbHostLabel = document.getElementById('db-host-label');

export const fieldDbPort = document.getElementById('field-db-port');

export const fieldDbName = document.getElementById('field-db-name');

export const fieldDbUser = document.getElementById('field-db-user');

export const fieldDbPassword = document.getElementById('field-db-password');

export const fieldDbOptions = document.getElementById('field-db-options');

export const dbStrengthBar = document.getElementById('db-strength-bar');

export const dbStrengthLabel = document.getElementById('db-strength-label');

export const sectionAccount = document.getElementById('section-account');

export const fieldAcctBank = document.getElementById('field-acct-bank');

export const fieldAcctType = document.getElementById('field-acct-type');

export const fieldAcctHolder = document.getElementById('field-acct-holder');

export const fieldAcctNumber = document.getElementById('field-acct-number');

export const fieldAcctIfsc = document.getElementById('field-acct-ifsc');

export const ifscDetected = document.getElementById('ifsc-detected');

export const fieldAcctBranch = document.getElementById('field-acct-branch');

export const fieldAcctMicr = document.getElementById('field-acct-micr');

export const fieldAcctSwift = document.getElementById('field-acct-swift');

export const fieldAcctCustomer = document.getElementById('field-acct-customer');

export const fieldAcctUpi = document.getElementById('field-acct-upi');

export const acctNumberLabel = document.getElementById('acct-number-label');

export const acctLoanFields = document.getElementById('acct-loan-fields');

export const acctGoldWeightWrap = document.getElementById('acct-gold-weight-wrap');

export const acctBankCodesRow = document.getElementById('acct-bank-codes-row');

export const acctUpiWrap = document.getElementById('acct-upi-wrap');

export const fieldLoanAmount = document.getElementById('field-loan-amount');

export const fieldLoanRate = document.getElementById('field-loan-rate');

export const fieldLoanDate = document.getElementById('field-loan-date');

export const fieldLoanDue = document.getElementById('field-loan-due');

export const fieldLoanGold = document.getElementById('field-loan-gold');

export const sectionApp = document.getElementById('section-app');

export const fieldAppPlatform = document.getElementById('field-app-platform');

export const fieldAppMethod = document.getElementById('field-app-method');

export const fieldAppLogin = document.getElementById('field-app-login');

export const appPasswordWrap = document.getElementById('app-password-wrap');

export const appPassReq = document.getElementById('app-pass-req');

export const fieldAppPassword = document.getElementById('field-app-password');

export const appStrengthBar = document.getElementById('app-strength-bar');

export const appStrengthLabel = document.getElementById('app-strength-label');

export const fieldAppPin = document.getElementById('field-app-pin');

export const fieldAppMobile = document.getElementById('field-app-mobile');

export const fieldAppEmail = document.getElementById('field-app-email');

export const fieldApp2fa = document.getElementById('field-app-2fa');

export const fieldAppRecovery = document.getElementById('field-app-recovery');

export const sectionId = document.getElementById('section-id');

export const fieldIdType = document.getElementById('field-id-type');

export const fieldIdNumber = document.getElementById('field-id-number');

export const idNumberLabel = document.getElementById('id-number-label');

export const idNumberHint = document.getElementById('id-number-hint');

export const fieldIdName = document.getElementById('field-id-name');

export const fieldIdDob = document.getElementById('field-id-dob');

export const fieldIdIssuer = document.getElementById('field-id-issuer');

export const fieldIdIssued = document.getElementById('field-id-issued');

export const fieldIdExpiry = document.getElementById('field-id-expiry');

export const idExpiryWrap = document.getElementById('id-expiry-wrap');

export const idDlWrap = document.getElementById('id-dl-wrap');

export const fieldIdClasses = document.getElementById('field-id-classes');

export const fieldNotes = document.getElementById('field-notes');

export const fieldFavorite = document.getElementById('field-favorite');

// Generator Modal Elements
export const generatorModal = document.getElementById('generator-modal');

export const genOutput = document.getElementById('gen-output');

export const genLength = document.getElementById('gen-length');

export const genLengthVal = document.getElementById('gen-length-val');

export const genUpper = document.getElementById('gen-upper');

export const genLower = document.getElementById('gen-lower');

export const genNumbers = document.getElementById('gen-numbers');

export const genSymbols = document.getElementById('gen-symbols');

export const genStrengthBar = document.getElementById('gen-strength-bar');

export const genStrengthLabel = document.getElementById('gen-strength-label');

// Delete Modal Elements
export const deleteModal = document.getElementById('delete-modal');

export const deleteItemName = document.getElementById('delete-item-name');

export const confirmDeleteBtn = document.getElementById('confirm-delete-btn');

// Backup & Restore Modal (wired in ui/backup.js)
export const backupModal = document.getElementById('backup-modal');

// Toast Elements
export const toastEl = document.getElementById('toast');

export const toastMessage = document.getElementById('toast-message');
