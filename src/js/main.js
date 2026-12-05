/**
 * Entry point: apply the theme, wire events, load saved state and render the vault.
 */

import { loadState } from './core/storage.js';
import { renderVault } from './ui/render-vault.js';
import { bindEvents } from './ui/events.js';
import { bindBackupEvents } from './ui/backup.js';
import { bindPickerSheet } from './ui/picker-sheet.js';
import { initTheme } from './ui/theme.js';

initTheme();
bindEvents();
bindBackupEvents();
bindPickerSheet();
loadState();

renderVault();
