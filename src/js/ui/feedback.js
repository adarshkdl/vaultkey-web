/**
 * Toasts, clipboard, modals and the mobile sidebar.
 */

import { setPendingDeleteId } from '../core/state.js';
import {
  backupModal,
  deleteModal,
  generatorModal,
  itemModal,
  sidebar,
  sidebarBackdrop,
  toastEl,
  toastMessage
} from './dom.js';

export let toastTimer = null;

/**
 * Copies text reliably inside iframes using document.execCommand('copy').
 */
export function copyToClipboard(text, successMessage) {
  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.className = 'fixed -top-full left-0 opacity-0';
    document.body.appendChild(textarea);
    textarea.select();
    textarea.setSelectionRange(0, textarea.value.length);
    const copied = document.execCommand('copy');
    document.body.removeChild(textarea);

    showToast(copied ? successMessage : 'Unable to copy automatically');
  } catch (err) {
    showToast('Unable to copy automatically');
  }
}

export function showToast(message) {
  toastMessage.textContent = message;
  toastEl.classList.remove('opacity-0', 'translate-y-3');
  toastEl.classList.add('opacity-100', 'translate-y-0');

  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.remove('opacity-100', 'translate-y-0');
    toastEl.classList.add('opacity-0', 'translate-y-3');
  }, 2300);
}

export function openSidebar() {
  sidebar.classList.remove('-translate-x-full');
  sidebarBackdrop.classList.remove('hidden');
}

export function closeSidebar() {
  sidebar.classList.add('-translate-x-full');
  sidebarBackdrop.classList.add('hidden');
}

export function openModal(modal) {
  modal.classList.remove('hidden');
  modal.classList.add('flex');
  document.body.classList.add('overflow-hidden');
}

export function closeModal(modal) {
  modal.classList.add('hidden');
  modal.classList.remove('flex');
  if (modal === deleteModal) setPendingDeleteId(null);
  // Backup passphrases never stay in the page after the dialog closes.
  if (modal === backupModal) modal.querySelectorAll('input').forEach((input) => { input.value = ''; });
  const anyOpen = [itemModal, generatorModal, deleteModal, backupModal].some((m) => !m.classList.contains('hidden'));
  if (!anyOpen) document.body.classList.remove('overflow-hidden');
}

export function closeAllModals() {
  [itemModal, generatorModal, deleteModal, backupModal].forEach((modal) => {
    if (!modal.classList.contains('hidden')) closeModal(modal);
  });
}
