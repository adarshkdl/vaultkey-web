/**
 * Password strength scoring and the secure random password generator.
 */

import { randomInt } from './utils.js';

/**
 * Evaluates password strength for Login Accounts and WiFi Credentials.
 */
// Strength is recalculated for every login on every render (sidebar counts, Weak filter, pills),
// so results are cached per password string. The cache lives only in memory and is never saved.
const strengthCache = new Map();
const STRENGTH_CACHE_LIMIT = 2000;

export function evaluatePasswordStrength(password) {
  if (strengthCache.has(password)) return strengthCache.get(password);
  const result = scorePassword(password);
  if (strengthCache.size >= STRENGTH_CACHE_LIMIT) strengthCache.clear();
  strengthCache.set(password, result);
  return result;
}

function scorePassword(password) {
  if (!password) {
    return {
      level: 'Empty',
      score: 0,
      barClass: 'bg-slate-300',
      textClass: 'text-slate-400',
      pillClass: 'bg-slate-100 text-slate-500'
    };
  }

  let score = 0;
  const len = password.length;

  if (len >= 8) score += 20;
  if (len >= 12) score += 20;
  if (len >= 16) score += 10;
  if (/[a-z]/.test(password)) score += 12;
  if (/[A-Z]/.test(password)) score += 13;
  if (/[0-9]/.test(password)) score += 12;
  if (/[^A-Za-z0-9]/.test(password)) score += 13;

  if (len < 8 || /^(password|123456|qwerty|admin|letmein|backup123|guest1234)/i.test(password)) {
    score = Math.min(score, 30);
  }

  score = Math.min(100, score);

  if (score >= 75) {
    return {
      level: 'Strong',
      score,
      barClass: 'bg-emerald-500',
      textClass: 'text-emerald-600',
      pillClass: 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
    };
  }
  if (score >= 45) {
    return {
      level: 'Medium',
      score,
      barClass: 'bg-amber-500',
      textClass: 'text-amber-600',
      pillClass: 'bg-amber-50 text-amber-700 border border-amber-200/80'
    };
  }
  return {
    level: 'Weak',
    score: Math.max(score, 20),
    barClass: 'bg-rose-500',
    textClass: 'text-rose-600',
    pillClass: 'bg-rose-50 text-rose-700 border border-rose-200/80'
  };
}

export function generatePassword(options) {
  const sets = [];
  if (options.upper) sets.push('ABCDEFGHIJKLMNOPQRSTUVWXYZ');
  if (options.lower) sets.push('abcdefghijklmnopqrstuvwxyz');
  if (options.numbers) sets.push('0123456789');
  if (options.symbols) sets.push('!@#$%^&*()-_=+[]{}?');
  if (sets.length === 0) sets.push('abcdefghijklmnopqrstuvwxyz');

  const allChars = sets.join('');
  const chars = [];

  sets.forEach((set) => chars.push(set[randomInt(set.length)]));
  while (chars.length < options.length) {
    chars.push(allChars[randomInt(allChars.length)]);
  }
  for (let i = chars.length - 1; i > 0; i--) {
    const j = randomInt(i + 1);
    [chars[i], chars[j]] = [chars[j], chars[i]];
  }
  return chars.join('');
}
