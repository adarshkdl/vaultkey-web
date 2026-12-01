/**
 * Storage keys, categories, category styles, filter titles and the Personal / Office vaults.
 */

export const STORAGE_ITEMS_KEY = 'vaultkey_v4_data';

export const STORAGE_COLLAPSED_KEY = 'vaultkey_v4_collapsed_groups';

export const STORAGE_COLLAPSED_CATS_KEY = 'vaultkey_v4_collapsed_cats';

export const STORAGE_VIEW_KEY = 'vaultkey_v4_view';

export const STORAGE_SCOPE_KEY = 'vaultkey_v4_scope';

// Theme: 'light' | 'dark' | 'auto'. Auto is dark from AUTO_DARK_FROM_HOUR until AUTO_DARK_UNTIL_HOUR
// (local time, 24h). The inline script in the page <head> repeats these values to avoid a flash.
export const STORAGE_THEME_KEY = 'vaultkey_v4_theme';

export const DEFAULT_THEME_MODE = 'auto';

export const AUTO_DARK_FROM_HOUR = 19;

export const AUTO_DARK_UNTIL_HOUR = 7;

// Top-bar colour per theme (browser theme-color; matches bg-white / its dark surface)
export const THEME_BAR_COLORS = { light: '#ffffff', dark: '#131c2e' };

// Personal / Office vaults. Items without a scope (older data) count as Personal.
export const SCOPES = {
  personal: { label: 'Personal', pill: 'bg-sky-50 text-sky-700 border border-sky-200/80', active: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200', countActive: 'bg-sky-600 text-white' },
  office: { label: 'Office', pill: 'bg-amber-50 text-amber-800 border border-amber-200/80', active: 'bg-amber-50 text-amber-800 ring-1 ring-amber-200', countActive: 'bg-amber-500 text-white' },
  all: { label: 'All', active: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200', countActive: 'bg-indigo-600 text-white' }
};

export const CATEGORY_ORDER = [
  'Social Media',
  'Banking / Finance',
  'ID Proofs',
  'Mail Accounts',
  'Web Logins',
  'App Accounts',
  'WiFi Credentials',
  'IP Config',
  'Database Connections'
];

// Default collapsed categories so users immediately see both Expanded (first 2)
// and Collapsed sub-category summary (remaining) views on first load.
export const DEFAULT_COLLAPSED_CATEGORIES = [
  'ID Proofs',
  'Mail Accounts',
  'Web Logins',
  'App Accounts',
  'WiFi Credentials',
  'IP Config',
  'Database Connections'
];

export const CATEGORY_STYLES = {
  'Social Media': {
    pill: 'bg-pink-50 text-pink-700 border border-pink-200/80',
    iconBg: 'bg-pink-100 text-pink-600',
    asset: 'assets/categories/social-media.svg',
    defaultType: 'login'
  },
  'Banking / Finance': {
    pill: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80',
    iconBg: 'bg-emerald-100 text-emerald-700',
    asset: 'assets/categories/banking-finance.svg',
    defaultType: 'card'
  },
  'ID Proofs': {
    pill: 'bg-orange-50 text-orange-700 border border-orange-200/80',
    iconBg: 'bg-orange-100 text-orange-700',
    asset: 'assets/categories/id-proofs.svg',
    defaultType: 'id'
  },
  'Mail Accounts': {
    pill: 'bg-rose-50 text-rose-700 border border-rose-200/80',
    iconBg: 'bg-rose-100 text-rose-600',
    asset: 'assets/categories/mail-accounts.svg',
    defaultType: 'login'
  },
  'Web Logins': {
    pill: 'bg-indigo-50 text-indigo-700 border border-indigo-200/80',
    iconBg: 'bg-indigo-100 text-indigo-700',
    asset: 'assets/categories/web-logins.svg',
    defaultType: 'login'
  },
  'App Accounts': {
    pill: 'bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200/80',
    iconBg: 'bg-fuchsia-100 text-fuchsia-700',
    asset: 'assets/categories/app-accounts.svg',
    defaultType: 'app'
  },
  'WiFi Credentials': {
    pill: 'bg-sky-50 text-sky-700 border border-sky-200/80',
    iconBg: 'bg-sky-100 text-sky-700',
    asset: 'assets/categories/wifi-credentials.svg',
    defaultType: 'wifi'
  },
  'IP Config': {
    pill: 'bg-violet-50 text-violet-700 border border-violet-200/80',
    iconBg: 'bg-violet-100 text-violet-700',
    asset: 'assets/categories/ip-config.svg',
    defaultType: 'ip'
  },
  'Database Connections': {
    pill: 'bg-teal-50 text-teal-700 border border-teal-200/80',
    iconBg: 'bg-teal-100 text-teal-700',
    asset: 'assets/categories/database-connections.svg',
    defaultType: 'db'
  }
};

export const FILTER_META = {
  all: {
    title: 'All Items',
    subtitle: 'All logins, app accounts, bank accounts, ATM cards, ID proofs, WiFi networks, IP configs, and database connections organized into smart groups.'
  },
  favorites: {
    title: 'Favorites',
    subtitle: 'Your pinned credentials, cards, networks, and server configurations.'
  },
  weak: {
    title: 'Weak Passwords',
    subtitle: 'Login accounts, WiFi networks, and database connections that should be updated with stronger passwords.'
  },
  'Social Media': {
    title: 'Social Media',
    subtitle: 'Personal and brand social profiles grouped by platform.'
  },
  'Banking / Finance': {
    title: 'Banking / Finance',
    subtitle: 'Bank accounts, ATM/payment cards, and online banking portals with quick masked access.'
  },
  'ID Proofs': {
    title: 'ID Proofs',
    subtitle: 'Aadhaar, PAN, Voter ID, driving licence, passport, and office ID cards with expiry reminders.'
  },
  'Mail Accounts': {
    title: 'Mail Accounts',
    subtitle: 'Personal, work, university, and recovery email accounts.'
  },
  'Web Logins': {
    title: 'Web Logins',
    subtitle: 'Developer tools, cloud workspaces, and streaming accounts.'
  },
  'App Accounts': {
    title: 'App Accounts',
    subtitle: 'Mobile app logins with sign-in method, app PIN / MPIN, and linked mobile number and email.'
  },
  'WiFi Credentials': {
    title: 'WiFi Credentials',
    subtitle: 'Home, guest, and office wireless networks with security types and passphrases.'
  },
  'IP Config': {
    title: 'IP Config',
    subtitle: 'Routers, NAS devices, and cloud server static IP and gateway configurations.'
  },
  'Database Connections': {
    title: 'Database Connections',
    subtitle: 'Database hosts, ports, credentials, and ready-to-copy connection strings.'
  }
};
