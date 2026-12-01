/**
 * Mutable application state. Other modules read these live bindings and change them via the setters.
 */

import { DEFAULT_COLLAPSED_CATEGORIES } from '../config/constants.js';

export let items = [];

export let collapsedGroups = new Set();

export let collapsedCategories = new Set(DEFAULT_COLLAPSED_CATEGORIES);

export let viewMode = 'grouped'; // 'grouped' | 'flat'

export let activeFilter = 'all';

export let activeScope = 'all'; // 'all' | 'personal' | 'office'

export let searchQuery = '';

export const revealedSecrets = new Set();

export let pendingDeleteId = null;

export let showAllGroupChips = false;

// Setters (ES module imports are read-only outside this module)
export function setItems(value) {
  items = value;
}

export function setCollapsedGroups(value) {
  collapsedGroups = value;
}

export function setCollapsedCategories(value) {
  collapsedCategories = value;
}

export function setViewMode(value) {
  viewMode = value;
}

export function setActiveFilter(value) {
  activeFilter = value;
}

export function setActiveScope(value) {
  activeScope = value;
}

export function setSearchQuery(value) {
  searchQuery = value;
}

export function setPendingDeleteId(value) {
  pendingDeleteId = value;
}

export function setShowAllGroupChips(value) {
  showAllGroupChips = value;
}
