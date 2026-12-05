/**
 * Encrypted backup files (Web Crypto). The vault is encrypted with AES-GCM 256 using a key derived
 * from the user's backup passphrase by PBKDF2-SHA-256. Nothing about the passphrase or key is kept;
 * the same passphrase is needed to restore the file.
 *
 * File contents (JSON):
 *   { format: 'vaultkey-backup', version: 1, createdAt, itemCount,
 *     kdf: { name: 'PBKDF2', hash: 'SHA-256', iterations, salt },
 *     cipher: { name: 'AES-GCM', iv }, data }            (salt / iv / data are base64)
 * itemCount and createdAt are shown before the passphrase is entered; they are not secret.
 */

export const BACKUP_FILE_FORMAT = 'vaultkey-backup';

export const BACKUP_FILE_EXTENSION = '.vkbackup';

export const BACKUP_MIN_PASSPHRASE = 8;

const BACKUP_KDF_ITERATIONS = 600000;

const backupTextEncoder = new TextEncoder();

const backupTextDecoder = new TextDecoder();

function bytesToBase64(bytes) {
  const arr = new Uint8Array(bytes);
  let binary = '';
  for (let i = 0; i < arr.length; i += 0x8000) {
    binary += String.fromCharCode.apply(null, arr.subarray(i, i + 0x8000));
  }
  return btoa(binary);
}

function base64ToBytes(b64) {
  const binary = atob(b64);
  const out = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) out[i] = binary.charCodeAt(i);
  return out;
}

/** Web Crypto needs a secure context (https, file:// or the app's WebView). */
export function backupCryptoAvailable() {
  return Boolean(window.crypto && window.crypto.subtle);
}

async function deriveBackupKey(passphrase, salt, iterations) {
  const base = await crypto.subtle.importKey('raw', backupTextEncoder.encode(passphrase), 'PBKDF2', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'PBKDF2', hash: 'SHA-256', salt, iterations },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    ['encrypt', 'decrypt']
  );
}

/** Encrypts { items, ... } and returns the backup file's text. */
export async function createBackupFile(payload, passphrase) {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const key = await deriveBackupKey(passphrase, salt, BACKUP_KDF_ITERATIONS);
  const data = await crypto.subtle.encrypt({ name: 'AES-GCM', iv }, key, backupTextEncoder.encode(JSON.stringify(payload)));
  return JSON.stringify({
    format: BACKUP_FILE_FORMAT,
    version: 1,
    createdAt: new Date().toISOString(),
    itemCount: payload.items.length,
    kdf: { name: 'PBKDF2', hash: 'SHA-256', iterations: BACKUP_KDF_ITERATIONS, salt: bytesToBase64(salt) },
    cipher: { name: 'AES-GCM', iv: bytesToBase64(iv) },
    data: bytesToBase64(data)
  });
}

/** Parses and sanity-checks a backup file's text. Throws if it is not a VaultKey backup. */
export function parseBackupFile(text) {
  let env;
  try {
    env = JSON.parse(text);
  } catch (err) {
    env = null;
  }
  const iterations = env && env.kdf && env.kdf.iterations;
  const ok = env && env.format === BACKUP_FILE_FORMAT && env.version === 1 &&
    env.cipher && typeof env.cipher.iv === 'string' && typeof env.data === 'string' &&
    typeof env.kdf.salt === 'string' && Number.isInteger(iterations) &&
    iterations >= 10000 && iterations <= 10000000;
  if (!ok) throw new Error('This is not a VaultKey backup file.');
  return env;
}

/** Decrypts a parsed backup. Returns the payload, or null if the passphrase is wrong. */
export async function openBackupFile(env, passphrase) {
  try {
    const key = await deriveBackupKey(passphrase, base64ToBytes(env.kdf.salt), env.kdf.iterations);
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: base64ToBytes(env.cipher.iv) }, key, base64ToBytes(env.data));
    return JSON.parse(backupTextDecoder.decode(plain));
  } catch (err) {
    return null;
  }
}
