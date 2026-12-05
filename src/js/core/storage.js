/**
 * localStorage persistence for items and UI preferences.
 */

import {
  DEFAULT_COLLAPSED_CATEGORIES,
  STORAGE_COLLAPSED_CATS_KEY,
  STORAGE_COLLAPSED_KEY,
  STORAGE_ITEMS_KEY,
  STORAGE_SCOPE_KEY,
  STORAGE_VIEW_KEY
} from '../config/constants.js';
import { LEGACY_SAMPLE_ITEMS } from '../data/demo-items.js';
import {
  activeScope,
  collapsedCategories,
  collapsedGroups,
  items,
  setActiveScope,
  setCollapsedCategories,
  setCollapsedGroups,
  setItems,
  setViewMode,
  viewMode
} from './state.js';

/** JSON with sorted keys, so two items compare equal regardless of property order. */
function canonicalItemJson(value) {
  if (Array.isArray(value)) return `[${value.map(canonicalItemJson).join(',')}]`;
  if (value && typeof value === 'object') {
    return `{${Object.keys(value).sort().map((k) => `${JSON.stringify(k)}:${canonicalItemJson(value[k])}`).join(',')}}`;
  }
  return JSON.stringify(value);
}

/**
 * Removes the sample entries older versions added to new vaults, but only those still exactly as
 * shipped — anything the user added or edited is kept. Returns true if something was removed.
 */
function removeUntouchedSampleItems() {
  const samples = new Map(LEGACY_SAMPLE_ITEMS.map((item) => [item.id, canonicalItemJson(item)]));
  const kept = items.filter((item) => !(item && samples.has(item.id) && samples.get(item.id) === canonicalItemJson(item)));
  if (kept.length === items.length) return false;
  setItems(kept);
  return true;
}

export function loadState() {
  setItems([]);
  try {
    const raw = localStorage.getItem(STORAGE_ITEMS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) setItems(parsed);
    }
  } catch (err) {
    setItems([]);
  }

  if (removeUntouchedSampleItems()) saveItems();

  try {
    const savedScope = localStorage.getItem(STORAGE_SCOPE_KEY);
    if (savedScope === 'all' || savedScope === 'personal' || savedScope === 'office') setActiveScope(savedScope);
  } catch (err) {
    setActiveScope('all');
  }

  try {
    const rawCollapsed = localStorage.getItem(STORAGE_COLLAPSED_KEY);
    if (rawCollapsed) {
      const arr = JSON.parse(rawCollapsed);
      if (Array.isArray(arr)) setCollapsedGroups(new Set(arr));
    }
  } catch (err) {
    setCollapsedGroups(new Set());
  }

  try {
    const rawCollapsedCats = localStorage.getItem(STORAGE_COLLAPSED_CATS_KEY);
    if (rawCollapsedCats !== null) {
      const arr = JSON.parse(rawCollapsedCats);
      if (Array.isArray(arr)) setCollapsedCategories(new Set(arr));
    } else {
      setCollapsedCategories(new Set(DEFAULT_COLLAPSED_CATEGORIES));
    }
  } catch (err) {
    setCollapsedCategories(new Set(DEFAULT_COLLAPSED_CATEGORIES));
  }

  try {
    const savedView = localStorage.getItem(STORAGE_VIEW_KEY);
    if (savedView === 'grouped' || savedView === 'flat') {
      setViewMode(savedView);
    }
  } catch (err) {
    setViewMode('grouped');
  }
}

export function saveItems() {
  try {
    localStorage.setItem(STORAGE_ITEMS_KEY, JSON.stringify(items));
  } catch (err) {
    // Ignore storage quota errors
  }
}

export function saveCollapsedGroups() {
  try {
    localStorage.setItem(STORAGE_COLLAPSED_KEY, JSON.stringify(Array.from(collapsedGroups)));
  } catch (err) {
    // Ignore
  }
}

export function saveCollapsedCategories() {
  try {
    localStorage.setItem(STORAGE_COLLAPSED_CATS_KEY, JSON.stringify(Array.from(collapsedCategories)));
  } catch (err) {
    // Ignore
  }
}

export function saveScope() {
  try {
    localStorage.setItem(STORAGE_SCOPE_KEY, activeScope);
  } catch (err) {
    // Ignore
  }
}

export function saveViewMode() {
  try {
    localStorage.setItem(STORAGE_VIEW_KEY, viewMode);
  } catch (err) {
    // Ignore
  }
}
