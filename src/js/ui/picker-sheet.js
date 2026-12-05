/**
 * Bottom sheet picker (a centred dialog on wider screens), used by the item form for Category and
 * Group Name. One sheet (#picker-sheet) is reused: openPickerSheet() fills it with options.
 *
 * Option: { value, label, iconHtml?, hint?, section?, selected?, test?(query) }  — `test` lets an
 * option match searches its label doesn't contain (e.g. "sbi" → State Bank of India).
 * With `search`, the sheet has a search box; with `allowCustom`, typing something that is not in
 * the list offers a "Use "…"" row, so a new value can be entered.
 */

import { escapeHtml } from '../core/utils.js';

const pickerSheet = document.getElementById('picker-sheet');

const pickerTitle = document.getElementById('picker-sheet-title');

const pickerSearchWrap = document.getElementById('picker-search-wrap');

const pickerSearch = document.getElementById('picker-search');

const pickerList = document.getElementById('picker-list');

const PICKER_CHECK_ICON = '<svg class="w-5 h-5 text-indigo-600 shrink-0" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7" /></svg>';

const PICKER_PLUS_ICON = '<span class="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center"><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4v16m8-8H4" /></svg></span>';

let pickerConfig = null;

let pickerRows = []; // what the list currently shows, indexed by data-pick-index

const pickerKey = (s) => String(s || '').trim().toLowerCase();

export function isPickerSheetOpen() {
  return !pickerSheet.classList.contains('hidden');
}

function renderPickerList() {
  const query = pickerConfig.search ? pickerSearch.value.trim() : '';
  const q = pickerKey(query);
  const matches = q
    ? pickerConfig.options.filter((o) => pickerKey(o.label).includes(q) || (o.test && o.test(query)))
    : pickerConfig.options;

  pickerRows = [];
  if (pickerConfig.allowCustom && q && !pickerConfig.options.some((o) => pickerKey(o.value) === q)) {
    pickerRows.push({ value: query, label: `Use "${query}"`, iconHtml: PICKER_PLUS_ICON, hint: pickerConfig.customHint || '' });
  }
  pickerRows.push(...matches);

  if (pickerRows.length === 0) {
    pickerList.innerHTML = `<p class="px-3 py-8 text-center text-sm text-slate-500">${escapeHtml(
      q ? 'No matches.' : (pickerConfig.emptyText || 'Nothing to choose from yet.')
    )}</p>`;
    return;
  }

  let lastSection = null;
  pickerList.innerHTML = pickerRows
    .map((row, index) => {
      let header = '';
      if (row.section && row.section !== lastSection) {
        header = `<p class="px-3 pt-3 pb-1 text-[11px] font-semibold uppercase tracking-wider text-slate-400">${escapeHtml(row.section)}</p>`;
      }
      lastSection = row.section || lastSection;
      const selected = Boolean(row.selected);
      return `${header}<button type="button" role="option" aria-selected="${selected}" data-pick-index="${index}" class="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
        selected ? 'bg-indigo-50' : 'hover:bg-slate-50 active:bg-slate-100'
      }">
        <span class="w-8 h-8 shrink-0 flex items-center justify-center">${row.iconHtml || ''}</span>
        <span class="flex-1 min-w-0">
          <span class="block text-[15px] sm:text-sm font-semibold truncate ${selected ? 'text-indigo-700' : 'text-slate-800'}">${escapeHtml(row.label)}</span>
          ${row.hint ? `<span class="block text-xs text-slate-500 truncate">${escapeHtml(row.hint)}</span>` : ''}
        </span>
        ${selected ? PICKER_CHECK_ICON : ''}
      </button>`;
    })
    .join('');
}

/**
 * Opens the sheet. config: { title, options, onPick(value), search?: { placeholder },
 * allowCustom?, customHint?, emptyText?, initialQuery?, returnFocus? (element), focusSearch? }
 */
export function openPickerSheet(config) {
  pickerConfig = config;
  pickerTitle.textContent = config.title;
  pickerSearchWrap.classList.toggle('hidden', !config.search);
  pickerSearch.value = config.initialQuery || '';
  pickerSearch.placeholder = (config.search && config.search.placeholder) || 'Search';
  renderPickerList();

  pickerSheet.classList.remove('hidden');
  pickerSheet.classList.add('flex');
  pickerList.scrollTop = 0;
  if (config.search && config.focusSearch) {
    setTimeout(() => pickerSearch.focus(), 60);
  } else {
    // Bring the current choice into view in long lists
    const current = pickerList.querySelector('[aria-selected="true"]');
    if (current) current.scrollIntoView({ block: 'center' });
  }
}

export function closePickerSheet() {
  if (!isPickerSheetOpen()) return;
  pickerSheet.classList.add('hidden');
  pickerSheet.classList.remove('flex');
  const returnFocus = pickerConfig && pickerConfig.returnFocus;
  pickerConfig = null;
  pickerRows = [];
  const touchScreen = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
  if (returnFocus && !touchScreen) returnFocus.focus();
}

function pickPickerRow(row) {
  const onPick = pickerConfig.onPick;
  closePickerSheet();
  onPick(row.value);
}

export function bindPickerSheet() {
  pickerList.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-pick-index]');
    if (!btn || !pickerConfig) return;
    const row = pickerRows[Number(btn.dataset.pickIndex)];
    if (row) pickPickerRow(row);
  });

  pickerSearch.addEventListener('input', () => {
    if (pickerConfig) renderPickerList();
  });

  pickerSearch.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' || !pickerConfig) return;
    e.preventDefault();
    const q = pickerKey(pickerSearch.value);
    if (!q) return;
    // Enter picks an exact match, otherwise the "Use …" row or the first match
    const exact = pickerConfig.options.find((o) => pickerKey(o.label) === q);
    const row = exact || pickerRows[0];
    if (row) pickPickerRow(row);
  });

  pickerSheet.addEventListener('click', (e) => {
    if (e.target === pickerSheet || e.target.closest('[data-picker-close]')) closePickerSheet();
  });

  // Escape (and the phone app's back button, which sends Escape) closes only the sheet, not the
  // form underneath. Capture on window runs before the document-level handler in events.js.
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isPickerSheetOpen()) {
      e.stopImmediatePropagation();
      e.preventDefault();
      closePickerSheet();
    }
  }, true);
}
