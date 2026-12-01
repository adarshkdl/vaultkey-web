/**
 * Light / dark theme.
 *
 * The user picks Light, Dark or Auto in the sidebar. Auto is dark between AUTO_DARK_FROM_HOUR and
 * AUTO_DARK_UNTIL_HOUR (local time) and re-checks itself every hour and whenever the page becomes
 * visible again. Dark mode is the `dark` class on <html>; the colours behind it are generated in
 * tailwind.config.js. The inline script in the page <head> applies the saved theme before first
 * paint, so keep it in step with isDarkFor() here.
 *
 * In the VaultKey mobile app the resolved theme is also sent to the native shell (VaultKeyTheme
 * channel) so the status and navigation bars match.
 */

import {
  AUTO_DARK_FROM_HOUR,
  AUTO_DARK_UNTIL_HOUR,
  DEFAULT_THEME_MODE,
  STORAGE_THEME_KEY,
  THEME_BAR_COLORS
} from '../config/constants.js';

const THEME_MODES = ['light', 'dark', 'auto'];

const THEME_BTN_BASE = 'flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-xs font-semibold transition-colors';
const THEME_BTN_ACTIVE = `${THEME_BTN_BASE} bg-slate-700 text-white shadow-sm`;
const THEME_BTN_IDLE = `${THEME_BTN_BASE} text-slate-400 hover:text-white`;

let themeMode = DEFAULT_THEME_MODE;
let themeTimer = null;

/** True when the clock is inside the Auto dark window (handles windows that cross midnight). */
export function isNightTime(date = new Date()) {
  const hour = date.getHours();
  return AUTO_DARK_FROM_HOUR > AUTO_DARK_UNTIL_HOUR
    ? hour >= AUTO_DARK_FROM_HOUR || hour < AUTO_DARK_UNTIL_HOUR
    : hour >= AUTO_DARK_FROM_HOUR && hour < AUTO_DARK_UNTIL_HOUR;
}

function isDarkFor(mode) {
  return mode === 'dark' || (mode === 'auto' && isNightTime());
}

function formatHour(hour) {
  const h12 = hour % 12 || 12;
  return `${h12} ${hour < 12 ? 'AM' : 'PM'}`;
}

function applyTheme() {
  const dark = isDarkFor(themeMode);
  const root = document.documentElement;

  if (root.classList.contains('dark') !== dark) {
    // Switch instantly instead of letting every transition-colors element animate separately
    root.classList.add('vk-theme-switching');
    root.classList.toggle('dark', dark);
    requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove('vk-theme-switching')));
  }

  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', dark ? THEME_BAR_COLORS.dark : THEME_BAR_COLORS.light);

  // Native mobile shell (lib/main.dart in the VaultKey App project)
  if (window.VaultKeyTheme && typeof window.VaultKeyTheme.postMessage === 'function') {
    window.VaultKeyTheme.postMessage(dark ? 'dark' : 'light');
  }

  renderThemeControls();
}

function renderThemeControls() {
  document.querySelectorAll('[data-theme-mode]').forEach((btn) => {
    const active = btn.dataset.themeMode === themeMode;
    btn.className = active ? THEME_BTN_ACTIVE : THEME_BTN_IDLE;
    btn.setAttribute('aria-checked', String(active));
  });
  const hint = document.getElementById('theme-auto-hint');
  if (hint) {
    hint.textContent = themeMode === 'auto'
      ? `Dark ${formatHour(AUTO_DARK_FROM_HOUR)} – ${formatHour(AUTO_DARK_UNTIL_HOUR)}`
      : '';
  }
}

/** Re-check Auto at the start of every hour (the switch points are whole hours). */
function scheduleAutoCheck() {
  clearTimeout(themeTimer);
  themeTimer = null;
  if (themeMode !== 'auto') return;
  const now = new Date();
  const nextHour = new Date(now.getFullYear(), now.getMonth(), now.getDate(), now.getHours() + 1, 0, 1);
  themeTimer = setTimeout(() => {
    applyTheme();
    scheduleAutoCheck();
  }, nextHour - now);
}

export function setThemeMode(mode) {
  if (!THEME_MODES.includes(mode)) return;
  themeMode = mode;
  try {
    localStorage.setItem(STORAGE_THEME_KEY, mode);
  } catch (err) {
    // Storage unavailable (private mode): the choice lasts for this session only
  }
  applyTheme();
  scheduleAutoCheck();
}

export function initTheme() {
  try {
    const saved = localStorage.getItem(STORAGE_THEME_KEY);
    if (THEME_MODES.includes(saved)) themeMode = saved;
  } catch (err) {
    themeMode = DEFAULT_THEME_MODE;
  }

  const switcher = document.getElementById('theme-switcher');
  if (switcher) {
    switcher.addEventListener('click', (event) => {
      const btn = event.target.closest('[data-theme-mode]');
      if (btn) setThemeMode(btn.dataset.themeMode);
    });
  }

  // Timers are paused while a phone app / tab is in the background: re-check when it returns
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' && themeMode === 'auto') {
      applyTheme();
      scheduleAutoCheck();
    }
  });

  applyTheme();
  scheduleAutoCheck();
}
