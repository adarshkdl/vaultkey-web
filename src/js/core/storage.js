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
import { DEFAULT_ITEMS } from '../data/demo-items.js';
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

export function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_ITEMS_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        setItems(parsed);
      }
    }
  } catch (err) {
    setItems([]);
  }

  if (!items || items.length === 0) {
    setItems(DEFAULT_ITEMS.map((item) => ({ ...item })));
  }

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
