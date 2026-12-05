/**
 * Backup & Restore: exports the vault as an encrypted backup file and restores the vault from one.
 *
 * In a browser the file is downloaded / chosen with a normal file input. Inside the VaultKey phone
 * app, the app adds a `VaultKeyFiles` channel: 'save' (system save dialog), 'share' (share sheet)
 * and 'pick' (file picker). Requests are { id, op, ... } JSON; the app answers by calling
 * window.__vaultKeyFilesReply(id, { ok, result } | { ok: false, message }).
 */

import {
  BACKUP_FILE_EXTENSION,
  BACKUP_MIN_PASSPHRASE,
  backupCryptoAvailable,
  createBackupFile,
  openBackupFile,
  parseBackupFile
} from '../core/backup-file.js';
import { items, revealedSecrets, setItems } from '../core/state.js';
import { saveItems } from '../core/storage.js';
import { backupModal } from './dom.js';
import { closeModal, closeSidebar, openModal, showToast } from './feedback.js';
import { renderVault } from './render-vault.js';

const BACKUP_MAX_FILE_BYTES = 20 * 1024 * 1024;

const backupEl = (id) => document.getElementById(id);

let backupBusy = false;

let restoreEnvelope = null; // parsed backup file waiting for its passphrase

let restorePayload = null; // decrypted backup waiting for "Replace vault"

// ---- Phone app bridge -------------------------------------------------------------------------

let nativeFilesSeq = 0;

const nativeFilesPending = new Map();

function hasNativeFiles() {
  return Boolean(window.VaultKeyFiles && typeof window.VaultKeyFiles.postMessage === 'function');
}

window.__vaultKeyFilesReply = (id, reply) => {
  const pending = nativeFilesPending.get(id);
  if (!pending) return;
  nativeFilesPending.delete(id);
  if (reply && reply.ok) pending.resolve(reply.result);
  else pending.reject(new Error((reply && reply.message) || 'The app could not complete this.'));
};

function callNativeFiles(op, args) {
  return new Promise((resolve, reject) => {
    nativeFilesSeq += 1;
    const id = `f${nativeFilesSeq}`;
    nativeFilesPending.set(id, { resolve, reject });
    window.VaultKeyFiles.postMessage(JSON.stringify({ id, op, ...args }));
  });
}

// ---- Helpers ----------------------------------------------------------------------------------

const plural = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`;

function backupFileName() {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `vaultkey-backup-${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}-${pad(d.getHours())}${pad(d.getMinutes())}${BACKUP_FILE_EXTENSION}`;
}

function showBackupMessage(id, message) {
  const el = backupEl(id);
  el.textContent = message || '';
  el.classList.toggle('hidden', !message);
}

function downloadBackupText(fileName, text) {
  const url = URL.createObjectURL(new Blob([text], { type: 'application/octet-stream' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = fileName;
  link.className = 'hidden';
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}

function isValidBackupPayload(payload) {
  return Boolean(payload) && Array.isArray(payload.items) &&
    payload.items.every((item) => item && typeof item === 'object' && typeof item.id === 'string');
}

// ---- Modal state ------------------------------------------------------------------------------

function setBackupTab(tab) {
  document.querySelectorAll('[data-backup-tab]').forEach((btn) => {
    const active = btn.dataset.backupTab === tab;
    btn.setAttribute('aria-selected', String(active));
    btn.classList.toggle('bg-white', active);
    btn.classList.toggle('text-slate-900', active);
    btn.classList.toggle('shadow-sm', active);
    btn.classList.toggle('text-slate-500', !active);
    btn.classList.toggle('hover:text-slate-700', !active);
  });
  backupEl('backup-pane').classList.toggle('hidden', tab !== 'backup');
  backupEl('restore-pane').classList.toggle('hidden', tab !== 'restore');
  showBackupMessage('backup-error', '');
  showBackupMessage('restore-error', '');
}

function resetRestoreConfirm() {
  restorePayload = null;
  backupEl('restore-confirm').classList.add('hidden');
  backupEl('restore-cancel-btn').classList.add('hidden');
  backupEl('restore-pass').disabled = false;
  backupEl('restore-choose-btn').disabled = false;
  const btn = backupEl('restore-btn');
  btn.textContent = 'Unlock backup';
  btn.classList.remove('bg-rose-600', 'hover:bg-rose-700');
  btn.classList.add('bg-indigo-600', 'hover:bg-indigo-700');
}

function resetRestoreFile() {
  restoreEnvelope = null;
  backupEl('restore-file-name').textContent = 'Choose backup file';
  backupEl('restore-file-meta').textContent = `A ${BACKUP_FILE_EXTENSION} file made with Back up`;
  backupEl('restore-file-input').value = '';
}

export function openBackupModal(tab = 'backup') {
  closeSidebar();
  resetRestoreConfirm();
  resetRestoreFile();
  backupModal.querySelectorAll('input[type="password"]').forEach((input) => { input.value = ''; });
  backupEl('backup-item-count').textContent = plural(items.length, 'item');

  const native = hasNativeFiles();
  backupEl('backup-save-label').textContent = native ? 'Save to phone' : 'Download backup file';
  backupEl('backup-share-btn').classList.toggle('hidden', !native);
  backupEl('backup-share-btn').classList.toggle('inline-flex', native);

  setBackupTab(tab);
  openModal(backupModal);
  if (!backupCryptoAvailable()) {
    showBackupMessage('backup-error', 'Encrypted backups need a secure page (https). Open VaultKey from its https address.');
  }
}

function setBackupBusy(busy, label) {
  backupBusy = busy;
  ['backup-save-btn', 'backup-share-btn', 'restore-btn', 'restore-choose-btn'].forEach((id) => {
    backupEl(id).disabled = busy;
  });
  if (label) backupEl('backup-save-label').textContent = label;
}

// ---- Back up ----------------------------------------------------------------------------------

async function runBackup(mode) {
  if (backupBusy) return;
  showBackupMessage('backup-error', '');
  const pass = backupEl('backup-pass').value;
  const confirmPass = backupEl('backup-pass-confirm').value;
  if (!backupCryptoAvailable()) {
    showBackupMessage('backup-error', 'Encrypted backups need a secure page (https).');
    return;
  }
  if (pass.length < BACKUP_MIN_PASSPHRASE) {
    showBackupMessage('backup-error', `Use a passphrase of at least ${BACKUP_MIN_PASSPHRASE} characters.`);
    backupEl('backup-pass').focus();
    return;
  }
  if (pass !== confirmPass) {
    showBackupMessage('backup-error', 'The two passphrases do not match.');
    backupEl('backup-pass-confirm').focus();
    return;
  }

  const native = hasNativeFiles();
  const saveLabel = native ? 'Save to phone' : 'Download backup file';
  setBackupBusy(true, 'Encrypting…');
  try {
    const count = items.length;
    const content = await createBackupFile({ app: 'VaultKey', exportedAt: new Date().toISOString(), items }, pass);
    const fileName = backupFileName();
    let done = true;
    if (native) {
      backupEl('backup-save-label').textContent = mode === 'share' ? 'Sharing…' : 'Saving…';
      const result = await callNativeFiles(mode, { fileName, content });
      done = Boolean(result && result.done);
    } else {
      downloadBackupText(fileName, content);
    }
    if (done) {
      closeModal(backupModal);
      showToast(mode === 'share' ? `Backup of ${plural(count, 'item')} shared` : `Backup of ${plural(count, 'item')} saved`);
    }
  } catch (err) {
    showBackupMessage('backup-error', err.message || 'The backup could not be created.');
  } finally {
    setBackupBusy(false, saveLabel);
  }
}

// ---- Restore ----------------------------------------------------------------------------------

function loadRestoreFile(fileName, text) {
  resetRestoreConfirm();
  showBackupMessage('restore-error', '');
  try {
    restoreEnvelope = parseBackupFile(text);
  } catch (err) {
    resetRestoreFile();
    showBackupMessage('restore-error', `${fileName || 'That file'}: ${err.message}`);
    return;
  }
  const created = new Date(restoreEnvelope.createdAt);
  const when = Number.isNaN(created.getTime())
    ? ''
    : ` · backed up ${created.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}, ${created.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' })}`;
  const count = Number.isInteger(restoreEnvelope.itemCount) ? plural(restoreEnvelope.itemCount, 'item') : 'Encrypted backup';
  backupEl('restore-file-name').textContent = fileName || 'Backup file';
  backupEl('restore-file-meta').textContent = `${count}${when}`;
  backupEl('restore-pass').focus();
}

async function chooseRestoreFile() {
  if (backupBusy) return;
  if (!hasNativeFiles()) {
    backupEl('restore-file-input').click();
    return;
  }
  setBackupBusy(true);
  try {
    const picked = await callNativeFiles('pick', {});
    if (picked) loadRestoreFile(picked.fileName, picked.content);
  } catch (err) {
    showBackupMessage('restore-error', err.message || 'The file could not be opened.');
  } finally {
    setBackupBusy(false);
  }
}

async function unlockRestore() {
  showBackupMessage('restore-error', '');
  if (!restoreEnvelope) {
    showBackupMessage('restore-error', 'Choose a backup file first.');
    return;
  }
  const pass = backupEl('restore-pass').value;
  if (!pass) {
    showBackupMessage('restore-error', 'Enter the passphrase used for this backup.');
    backupEl('restore-pass').focus();
    return;
  }
  if (!backupCryptoAvailable()) {
    showBackupMessage('restore-error', 'Encrypted backups need a secure page (https).');
    return;
  }

  const btn = backupEl('restore-btn');
  setBackupBusy(true);
  btn.textContent = 'Unlocking…';
  let payload = null;
  try {
    payload = await openBackupFile(restoreEnvelope, pass);
  } finally {
    setBackupBusy(false);
    btn.textContent = 'Unlock backup';
  }
  if (!payload) {
    showBackupMessage('restore-error', 'Wrong passphrase, or the file is damaged.');
    backupEl('restore-pass').select();
    return;
  }
  if (!isValidBackupPayload(payload)) {
    showBackupMessage('restore-error', 'This backup does not contain VaultKey items.');
    return;
  }

  restorePayload = payload;
  backupEl('restore-confirm-text').textContent =
    `Replace the ${plural(items.length, 'item')} on this device with the ${plural(payload.items.length, 'item')} in this backup? This cannot be undone.`;
  backupEl('restore-confirm').classList.remove('hidden');
  backupEl('restore-cancel-btn').classList.remove('hidden');
  backupEl('restore-pass').disabled = true;
  backupEl('restore-choose-btn').disabled = true;
  btn.textContent = 'Replace vault';
  btn.classList.remove('bg-indigo-600', 'hover:bg-indigo-700');
  btn.classList.add('bg-rose-600', 'hover:bg-rose-700');
}

function applyRestore() {
  const restored = restorePayload.items.map((item) => ({ ...item }));
  setItems(restored);
  revealedSecrets.clear();
  saveItems();
  renderVault();
  closeModal(backupModal);
  showToast(`Restored ${plural(restored.length, 'item')} from backup`);
}

// ---- Events -----------------------------------------------------------------------------------

export function bindBackupEvents() {
  backupEl('open-backup-btn').addEventListener('click', () => openBackupModal('backup'));

  document.querySelectorAll('[data-backup-tab]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!backupBusy) setBackupTab(btn.dataset.backupTab);
    });
  });

  backupEl('backup-pane').addEventListener('submit', (e) => {
    e.preventDefault();
    runBackup('save');
  });

  backupEl('backup-share-btn').addEventListener('click', () => runBackup('share'));

  backupEl('restore-choose-btn').addEventListener('click', chooseRestoreFile);

  backupEl('restore-file-input').addEventListener('change', async (e) => {
    const file = e.target.files && e.target.files[0];
    if (!file) return;
    if (file.size > BACKUP_MAX_FILE_BYTES) {
      resetRestoreFile();
      showBackupMessage('restore-error', `${file.name}: this file is too large to be a VaultKey backup.`);
      return;
    }
    loadRestoreFile(file.name, await file.text());
  });

  backupEl('restore-pane').addEventListener('submit', (e) => {
    e.preventDefault();
    if (backupBusy) return;
    if (restorePayload) applyRestore();
    else unlockRestore();
  });

  backupEl('restore-cancel-btn').addEventListener('click', () => {
    resetRestoreConfirm();
    backupEl('restore-pass').focus();
  });
}
