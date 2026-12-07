/**
 * Resolves which brand logo / sign-in URL applies to an item, IFSC → bank, card number → network.
 * Brand lookups are memoised: the same inputs are resolved once per session.
 */

import {
  BANK_BRANDS,
  BRAND_LOGIN_URLS,
  BRAND_SETS,
  CARD_NETWORKS,
  IFSC_BANK_CODES,
  SELF_HOSTED_BRANDS
} from '../config/brands.js';
import { formatDomain, normalizeKey } from '../core/utils.js';

/** Returns the BANK_BRANDS entry for an IFSC code's bank prefix, if known. */
export function getBankFromIfsc(ifsc) {
  const id = IFSC_BANK_CODES[String(ifsc || '').trim().toUpperCase().slice(0, 4)];
  return id ? BANK_BRANDS.find((b) => b.id === id) || null : null;
}

export function getBrandLoginUrl(brand) {
  if (!brand || SELF_HOSTED_BRANDS.has(brand.id)) return '';
  if (BRAND_LOGIN_URLS[brand.id]) return BRAND_LOGIN_URLS[brand.id];
  return brand.domains && brand.domains[0] ? `https://${brand.domains[0]}` : '';
}

/**
 * Resolves a brand icon for an item in a branded category.
 * Lookup order: explicit field (bank / engine) → group name → website domain
 * → email domain (mail only) → title.
 */
// Brand lookups run for every card, group header and chip on every render, so results are
// cached by the exact inputs that decide the brand. Brand tables never change at runtime.
const brandCache = new Map();
const BRAND_CACHE_LIMIT = 5000;

export function getBrand(category, item = {}) {
  const set = BRAND_SETS[category];
  if (!set) return null;
  const key = [
    category,
    set.explicitField ? item[set.explicitField] : '',
    set.brands === BANK_BRANDS ? item.ifsc : '',
    item.group,
    item.url,
    set.useEmailDomain ? item.username : '',
    item.title
  ].map((v) => v || '').join('\u0001');
  if (brandCache.has(key)) return brandCache.get(key);
  const result = resolveBrand(set, item);
  if (brandCache.size >= BRAND_CACHE_LIMIT) brandCache.clear();
  brandCache.set(key, result);
  return result;
}

/** Icon path for a brand in a set: its own `icon` file if it has one, otherwise <id>.svg. */
export function getBrandIconSrc(set, brand) {
  return `${set.dir}${brand.icon || `${brand.id}.svg`}`;
}

function resolveBrand(set, item) {

  const byText = (text) => {
    const key = normalizeKey(text);
    return key ? set.brands.find((b) => b.id === key || b.match.test(key)) : null;
  };
  const byDomain = (domain) => {
    const host = normalizeKey(domain);
    return host ? set.brands.find((b) => b.domains.some((d) => host === d || host.endsWith('.' + d))) : null;
  };
  const username = item.username || '';
  const emailDomain = set.useEmailDomain && /@[^@\s]+\.[^@\s]+$/.test(username) ? username.split('@').pop() : '';

  const brand =
    (set.explicitField && byText(item[set.explicitField])) ||
    (set.brands === BANK_BRANDS && getBankFromIfsc(item.ifsc)) ||
    byText(item.group) ||
    byDomain(formatDomain(item.url)) ||
    byDomain(emailDomain) ||
    byText(item.title);
  return brand ? { ...brand, src: getBrandIconSrc(set, brand) } : null;
}

/** A group shows a brand logo only if its name is a brand, or every item agrees on one. */
export function getGroupBrand(category, groupName, groupItems) {
  const named = getBrand(category, { group: groupName });
  if (named) return named;
  const brands = groupItems.map((i) => getBrand(category, i));
  return brands.length > 0 && brands.every((b) => b && b.id === brands[0].id) ? brands[0] : null;
}

/** Detects the card network from the IIN/BIN prefix of the card number. */
export function detectCardNetwork(cardNumber) {
  const d = String(cardNumber || '').replace(/\D/g, '');
  if (!d) return '';
  const p4 = parseInt(d.slice(0, 4), 10);
  if (/^4/.test(d)) return 'visa';
  if (/^3[47]/.test(d)) return 'amex';
  if (/^5[1-5]/.test(d) || (d.length >= 4 && p4 >= 2221 && p4 <= 2720)) return 'mastercard';
  if (/^6011/.test(d)) return 'discover';
  if (/^(508|60|652[12]|8[12])/.test(d)) return 'rupay';
  if (/^(64[4-9]|65)/.test(d)) return 'discover';
  if (/^35(2[89]|[3-8])/.test(d)) return 'jcb';
  if (/^(30[0-5]|3095|36|3[89])/.test(d)) return 'diners';
  if (/^62/.test(d)) return 'unionpay';
  if (/^(50|5[6-8]|6304|6759|676|639)/.test(d)) return 'maestro';
  return '';
}

export function getCardNetwork(item) {
  const id = CARD_NETWORKS[item.network] ? item.network : detectCardNetwork(item.cardNumber);
  return id ? { id, name: CARD_NETWORKS[id], src: `assets/cards/${id}.svg` } : null;
}
