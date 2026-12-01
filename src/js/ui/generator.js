/**
 * Standalone password generator modal.
 */

import { evaluatePasswordStrength, generatePassword } from '../core/passwords.js';
import {
  genLength,
  genLengthVal,
  genLower,
  genNumbers,
  genOutput,
  genStrengthBar,
  genStrengthLabel,
  genSymbols,
  genUpper
} from './dom.js';
import { showToast } from './feedback.js';

export function refreshGenerator() {
  const length = parseInt(genLength.value, 10) || 16;
  genLengthVal.textContent = length;

  const password = generatePassword({
    length,
    upper: genUpper.checked,
    lower: genLower.checked,
    numbers: genNumbers.checked,
    symbols: genSymbols.checked
  });
  genOutput.textContent = password;

  const s = evaluatePasswordStrength(password);
  genStrengthBar.className = `h-full rounded-full transition-all duration-300 ${s.barClass}`;
  genStrengthBar.style.width = `${s.score}%`;
  genStrengthLabel.textContent = s.level;
  genStrengthLabel.className = `text-xs font-semibold min-w-[3.5rem] text-right ${s.textClass}`;
}

export function ensureAtLeastOneOption(changedCheckbox) {
  if (!genUpper.checked && !genLower.checked && !genNumbers.checked && !genSymbols.checked) {
    changedCheckbox.checked = true;
    showToast('At least one character type must be selected');
  }
  refreshGenerator();
}
