/**
 * Renders the vault: category sections, groups, sidebar counts, toolbar and vault switcher.
 */

import { CATEGORY_ORDER, FILTER_META, SCOPES } from '../config/constants.js';
import { escapeHtml, normalizeKey } from '../core/utils.js';
import {
  BANK_GLYPH_PATH,
  CHEVRON_RIGHT_ICON,
  DB_GLYPH_PATH,
  ID_GLYPH_PATH,
  PHONE_GLYPH_PATH,
  PLUS_ICON,
  renderBrandIcon,
  renderCategoryIcon,
  renderChevron
} from './icons.js';
import {
  activeFilter,
  activeScope,
  collapsedCategories,
  collapsedGroups,
  items,
  searchQuery,
  viewMode
} from '../core/state.js';
import {
  emptyMessage,
  emptyState,
  emptyTitle,
  expandAllLabel,
  resultsCount,
  toggleExpandAllBtn,
  vaultContainer,
  viewFlatBtn,
  viewGroupedBtn,
  viewSubtitle,
  viewTitle
} from './dom.js';
import { getGroupBrand } from '../services/brand-resolver.js';
import {
  buildGroups,
  getCategoryStyle,
  getFilteredItems,
  getScope,
  getScopedItems,
  isWeakItem
} from '../domain/items.js';
import { renderItemCard } from './render-items.js';

export function getGroupVisual(groupName, groupItems, category) {
  const key = normalizeKey(groupName);

  const brand = getGroupBrand(category, groupName, groupItems);
  if (brand) return { bgClass: 'bg-transparent', iconSvg: renderBrandIcon(brand) };

  const allCards = groupItems.every((i) => i.type === 'card');
  const allWifi = groupItems.every((i) => i.type === 'wifi');
  const allIp = groupItems.every((i) => i.type === 'ip');
  const allDb = groupItems.every((i) => i.type === 'db');
  const allAccounts = groupItems.every((i) => i.type === 'account');
  const allIds = groupItems.every((i) => i.type === 'id');
  const allApps = groupItems.every((i) => i.type === 'app');

  if (allApps) {
    return {
      bgClass: 'bg-fuchsia-100 text-fuchsia-700',
      iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="${PHONE_GLYPH_PATH}" /></svg>`
    };
  }

  if (allIds) {
    return {
      bgClass: 'bg-orange-100 text-orange-700',
      iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="${ID_GLYPH_PATH}" /></svg>`
    };
  }

  if (allAccounts) {
    return {
      bgClass: 'bg-emerald-100 text-emerald-700',
      iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="${BANK_GLYPH_PATH}" /></svg>`
    };
  }

  if (allDb || category === 'Database Connections') {
    return {
      bgClass: 'bg-teal-100 text-teal-700',
      iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="${DB_GLYPH_PATH}" /></svg>`
    };
  }

  if (allCards || key.includes('atm') || key.includes('card')) {
    return {
      bgClass: 'bg-emerald-100 text-emerald-700',
      iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" /></svg>`
    };
  }
  if (allWifi || key.includes('wifi')) {
    return {
      bgClass: 'bg-sky-100 text-sky-700',
      iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M8.111 16.404a5.5 5.5 0 017.778 0M12 20h.01m-7.08-7.071c3.904-3.905 10.236-3.905 14.141 0M1.394 9.393c5.857-5.857 15.355-5.857 21.213 0" /></svg>`
    };
  }
  if (allIp || category === 'IP Config') {
    return {
      bgClass: 'bg-violet-100 text-violet-700',
      iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" /></svg>`
    };
  }
  if (category === 'Mail Accounts' || key.includes('gmail') || key.includes('outlook') || key.includes('mail')) {
    return {
      bgClass: 'bg-rose-100 text-rose-600',
      iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>`
    };
  }
  if (category === 'Social Media') {
    return {
      bgClass: 'bg-pink-100 text-pink-600',
      iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" /></svg>`
    };
  }
  if (key.includes('github')) {
    return {
      bgClass: 'bg-slate-800 text-white',
      iconSvg: `<svg class="w-5 h-5" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" /></svg>`
    };
  }

  const style = getCategoryStyle(category);
  const initial = (groupName || '?').trim().charAt(0).toUpperCase();
  return {
    bgClass: style.iconBg,
    iconSvg: `<span class="text-base font-bold leading-none">${escapeHtml(initial)}</span>`
  };
}

export function getGroupCountLabel(groupItems) {
  const count = groupItems.length;
  if (groupItems.every((i) => i.type === 'card')) return `${count} ${count === 1 ? 'card' : 'cards'}`;
  if (groupItems.every((i) => i.type === 'wifi')) return `${count} ${count === 1 ? 'network' : 'networks'}`;
  if (groupItems.every((i) => i.type === 'ip')) return `${count} ${count === 1 ? 'config' : 'configs'}`;
  if (groupItems.every((i) => i.type === 'db')) return `${count} ${count === 1 ? 'connection' : 'connections'}`;
  if (groupItems.every((i) => i.type === 'account')) return `${count} ${count === 1 ? 'account' : 'accounts'}`;
  if (groupItems.every((i) => i.type === 'app')) return `${count} ${count === 1 ? 'app' : 'apps'}`;
  if (groupItems.every((i) => i.type === 'id')) return `${count} ${count === 1 ? 'document' : 'documents'}`;
  if (groupItems.every((i) => i.type === 'login')) return `${count} ${count === 1 ? 'account' : 'accounts'}`;
  return `${count} ${count === 1 ? 'item' : 'items'}`;
}

/** Highlights the selected vault and shows how many items each vault holds. */
export function updateScopeSwitcher() {
  const scopeCounts = {
    all: items.length,
    personal: items.filter((i) => getScope(i) === 'personal').length,
    office: items.filter((i) => getScope(i) === 'office').length
  };
  document.querySelectorAll('#scope-switcher [data-scope]').forEach((btn) => {
    const scope = btn.dataset.scope;
    const isActive = scope === activeScope;
    btn.className =
      'scope-btn flex-1 min-w-0 sm:flex-none inline-flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-4 py-2 rounded-lg text-sm font-semibold whitespace-nowrap transition-colors ' +
      (isActive ? SCOPES[scope].active : 'text-slate-500 hover:text-slate-800 hover:bg-slate-50');
    btn.setAttribute('aria-selected', String(isActive));
    const badge = btn.querySelector('[data-scope-count]');
    badge.textContent = scopeCounts[scope];
    badge.className =
      'scope-count text-xs font-semibold px-1.5 py-0.5 rounded-full min-w-[1.5rem] text-center ' +
      (isActive ? SCOPES[scope].countActive : 'bg-slate-100 text-slate-500');
  });
}

export function updateSidebarCountsAndActiveState() {
  // Sidebar counts follow the selected Personal / Office vault
  const scoped = getScopedItems();
  const counts = {
    all: scoped.length,
    favorites: scoped.filter((i) => i.favorite).length,
    weak: scoped.filter((i) => isWeakItem(i)).length
  };
  CATEGORY_ORDER.forEach((cat) => {
    counts[cat] = scoped.filter((i) => i.category === cat).length;
  });

  Object.keys(counts).forEach((key) => {
    const badge = document.querySelector(`[data-count="${key}"]`);
    if (badge) badge.textContent = counts[key];
  });

  updateScopeSwitcher();

  document.querySelectorAll('.nav-filter-btn').forEach((btn) => {
    const filterKey = btn.dataset.filter;
    const isActive = filterKey === activeFilter;
    const badge = btn.querySelector('[data-count]');

    if (isActive) {
      btn.className = 'nav-filter-btn w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-semibold bg-indigo-600/20 text-white border border-indigo-500/30 transition-colors';
      if (badge) {
        badge.className = filterKey === 'weak' && counts.weak > 0
          ? 'text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-500 text-white'
          : 'text-xs font-semibold px-2 py-0.5 rounded-full bg-indigo-500 text-white';
      }
    } else {
      btn.className = 'nav-filter-btn w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium text-slate-300 hover:bg-slate-800/80 hover:text-white border border-transparent transition-colors';
      if (badge) {
        badge.className = filterKey === 'weak' && counts.weak > 0
          ? 'text-xs font-semibold px-2 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30'
          : 'text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-800 text-slate-400';
      }
    }
  });
}

export function updateToolbarState(visibleGroups, visibleCategories) {
  const activeViewClass = 'flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all bg-white text-indigo-700 shadow-sm';
  const inactiveViewClass = 'flex-1 sm:flex-initial inline-flex items-center justify-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-slate-500 hover:text-slate-800';

  viewGroupedBtn.className = viewMode === 'grouped' ? activeViewClass : inactiveViewClass;
  viewFlatBtn.className = viewMode === 'flat' ? activeViewClass : inactiveViewClass;
  viewGroupedBtn.setAttribute('aria-pressed', String(viewMode === 'grouped'));
  viewFlatBtn.setAttribute('aria-pressed', String(viewMode === 'flat'));

  const groups = visibleGroups || [];
  const cats = visibleCategories || [];
  const hasTargets = viewMode === 'grouped' && (cats.length > 0 || groups.length > 0);

  toggleExpandAllBtn.classList.toggle('hidden', !hasTargets);
  toggleExpandAllBtn.classList.toggle('inline-flex', hasTargets);
  if (!hasTargets) return;

  let allCollapsed;
  if (cats.length > 0) {
    allCollapsed = cats.every((cat) => collapsedCategories.has(cat));
    toggleExpandAllBtn.title = allCollapsed ? 'Expand all categories' : 'Collapse all categories';
  } else {
    allCollapsed = groups.every((g) => collapsedGroups.has(g.key));
    toggleExpandAllBtn.title = allCollapsed ? 'Expand all groups' : 'Collapse all groups';
  }
  expandAllLabel.textContent = allCollapsed ? 'Expand All' : 'Collapse All';
}

export function renderGroup(group, options = {}) {
  const isExpanded = !collapsedGroups.has(group.key);
  const visual = getGroupVisual(group.name, group.items, group.category);
  const style = getCategoryStyle(group.category);
  const weakCount = group.items.filter(isWeakItem).length;
  const groupType = group.items[0] ? group.items[0].type : style.defaultType;

  return `
    <section class="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm shadow-slate-200/40">
      <div
        data-action="toggle-group"
        data-group-key="${escapeHtml(group.key)}"
        role="button"
        tabindex="0"
        aria-expanded="${isExpanded}"
        class="flex items-center gap-3 px-4 py-3 cursor-pointer select-none hover:bg-slate-50/80 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
      >
        <div class="w-9 h-9 rounded-xl ${visual.bgClass} flex items-center justify-center shrink-0">${visual.iconSvg}</div>
        <div class="min-w-0 flex-1">
          <div class="flex items-center gap-2 flex-wrap">
            <h3 class="text-sm font-bold text-slate-900 truncate">${escapeHtml(group.name)}</h3>
            ${options.showCategory ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold ${style.pill}">${escapeHtml(group.category)}</span>` : ''}
            ${weakCount > 0 ? `<span class="inline-flex items-center px-2 py-0.5 rounded-full text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200/80">${weakCount} weak</span>` : ''}
          </div>
          <p class="text-xs text-slate-500">${getGroupCountLabel(group.items)}</p>
        </div>
        <button
          type="button"
          data-action="add-to-group"
          data-group-name="${escapeHtml(group.name)}"
          data-group-type="${escapeHtml(groupType)}"
          data-group-category="${escapeHtml(group.category)}"
          data-group-scope="${group.items[0] ? getScope(group.items[0]) : 'personal'}"
          class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-indigo-600 hover:text-indigo-700 hover:bg-indigo-50 transition-colors shrink-0"
          title="Add item to ${escapeHtml(group.name)}"
        >
          ${PLUS_ICON}<span class="hidden sm:inline">Add</span>
        </button>
        ${renderChevron(isExpanded)}
      </div>
      ${isExpanded ? `
        <div class="px-4 pb-4 pt-1 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
          ${group.items.map((item) => renderItemCard(item, { showIcon: false })).join('')}
        </div>` : ''}
    </section>`;
}

export function renderCategorySection(category, categoryItems) {
  const isExpanded = !collapsedCategories.has(category);
  const style = getCategoryStyle(category);
  const groups = buildGroups(categoryItems);
  const count = categoryItems.length;

  const body = isExpanded
    ? `<div class="px-3 sm:px-4 pb-4 space-y-3">${groups.map((g) => renderGroup(g)).join('')}</div>`
    : `<div class="px-3 sm:px-4 pb-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
        ${groups.map((g) => {
          const visual = getGroupVisual(g.name, g.items, g.category);
          return `
            <div
              data-action="expand-category-from-sub"
              data-category="${escapeHtml(category)}"
              data-group-key="${escapeHtml(g.key)}"
              role="button"
              tabindex="0"
              title="Open ${escapeHtml(g.name)}"
              class="flex items-center gap-3 p-3 rounded-xl bg-white border border-slate-200 hover:border-indigo-300 hover:shadow-sm cursor-pointer transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
            >
              <div class="w-9 h-9 rounded-lg ${visual.bgClass} flex items-center justify-center shrink-0">${visual.iconSvg}</div>
              <div class="min-w-0 flex-1">
                <p class="text-sm font-semibold text-slate-800 truncate">${escapeHtml(g.name)}</p>
                <p class="text-xs text-slate-500">${getGroupCountLabel(g.items)}</p>
              </div>
              <span class="text-slate-300">${CHEVRON_RIGHT_ICON}</span>
            </div>`;
        }).join('')}
      </div>`;

  return `
    <section class="rounded-2xl border border-slate-200/80 bg-slate-100/60">
      <div
        data-action="toggle-category"
        data-category="${escapeHtml(category)}"
        role="button"
        tabindex="0"
        aria-expanded="${isExpanded}"
        class="flex items-center gap-3 px-4 py-3.5 cursor-pointer select-none rounded-2xl hover:bg-slate-100 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300"
      >
        ${renderCategoryIcon(category, 'w-10 h-10')}
        <div class="min-w-0 flex-1">
          <h2 class="text-base font-bold text-slate-900 truncate">${escapeHtml(category)}</h2>
          <p class="text-xs text-slate-500">${count} ${count === 1 ? 'item' : 'items'} · ${groups.length} ${groups.length === 1 ? 'group' : 'groups'}${isExpanded ? '' : ' · collapsed'}</p>
        </div>
        <button
          type="button"
          data-action="add-to-category"
          data-category="${escapeHtml(category)}"
          data-default-type="${escapeHtml(style.defaultType)}"
          class="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-slate-600 bg-white border border-slate-200 hover:text-indigo-700 hover:border-indigo-200 transition-colors shrink-0"
          title="Add item to ${escapeHtml(category)}"
        >
          ${PLUS_ICON}<span class="hidden sm:inline">Add</span>
        </button>
        ${renderChevron(isExpanded)}
      </div>
      ${body}
    </section>`;
}

export function getEmptyStateCopy() {
  if (searchQuery.trim()) {
    return {
      title: 'No matching items',
      message: `Nothing matches "${searchQuery.trim()}". Try a different search term or filter.`
    };
  }
  if (activeFilter === 'favorites') {
    return { title: 'No favorites yet', message: 'Tap the star on any item to pin it here for quick access.' };
  }
  if (activeFilter === 'weak') {
    return { title: 'No weak passwords', message: 'All your logins and WiFi networks use strong passwords. Nice work!' };
  }
  const vault = activeScope === 'all' ? '' : `${SCOPES[activeScope].label} `;
  if (activeFilter !== 'all') {
    return { title: `No ${vault}${activeFilter} items yet`, message: 'Add your first item to this category to get started.' };
  }
  if (vault) {
    return { title: `Your ${vault}vault is empty`, message: `Add an item and choose "${SCOPES[activeScope].label}" as its vault.` };
  }
  return { title: 'Your vault is empty', message: 'Add a login, ATM card, WiFi network, or IP config to get started.' };
}

export function renderVault() {
  const filtered = getFilteredItems();
  updateSidebarCountsAndActiveState();

  const meta = FILTER_META[activeFilter] || { title: activeFilter, subtitle: '' };
  viewTitle.textContent = activeScope === 'all' ? meta.title : `${SCOPES[activeScope].label} · ${meta.title}`;
  viewSubtitle.textContent = meta.subtitle;

  if (filtered.length === 0) {
    vaultContainer.innerHTML = '';
    vaultContainer.classList.add('hidden');
    emptyState.classList.remove('hidden');
    const copy = getEmptyStateCopy();
    emptyTitle.textContent = copy.title;
    emptyMessage.textContent = copy.message;
    resultsCount.textContent = 'Showing 0 items';
    updateToolbarState([], []);
    return;
  }

  vaultContainer.classList.remove('hidden');
  emptyState.classList.add('hidden');

  const itemLabel = `${filtered.length} ${filtered.length === 1 ? 'item' : 'items'}`;

  if (viewMode === 'flat') {
    vaultContainer.innerHTML = `
      <div class="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        ${filtered.map((item) => renderItemCard(item, { showContext: true })).join('')}
      </div>`;
    resultsCount.textContent = `Showing ${itemLabel}`;
    updateToolbarState([], []);
    return;
  }

  const groups = buildGroups(filtered);
  resultsCount.textContent = `Showing ${itemLabel} in ${groups.length} ${groups.length === 1 ? 'group' : 'groups'}`;

  if (activeFilter === 'all') {
    // Category sections in a fixed order, followed by any custom categories
    const extraCats = Array.from(new Set(filtered.map((i) => i.category)))
      .filter((cat) => !CATEGORY_ORDER.includes(cat));
    const visibleCats = CATEGORY_ORDER.concat(extraCats)
      .filter((cat) => filtered.some((i) => i.category === cat));

    vaultContainer.innerHTML = visibleCats
      .map((cat) => renderCategorySection(cat, filtered.filter((i) => i.category === cat)))
      .join('');
    updateToolbarState(groups, visibleCats);
    return;
  }

  const showCategory = activeFilter === 'favorites' || activeFilter === 'weak';
  vaultContainer.innerHTML = groups.map((g) => renderGroup(g, { showCategory })).join('');
  updateToolbarState(groups, []);
}
