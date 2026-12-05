import crypto from 'node:crypto';
import { getServerEnv } from './env.schema';

/**
 * Enkripsi simetris AES-256-GCM untuk secret yang disimpan di DB (mis. Fonnte API key), supaya
 * tidak tersimpan sebagai plaintext. Key diturunkan dari SESSION_SECRET yang sudah wajib ada &
 * bervalidasi (>=32 char) — sengaja tidak menambah env var baru khusus untuk ini.
 */

const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 12;

let cachedKey: Buffer | null = null;

function getKey(): Buffer {
  if (!cachedKey) {
    cachedKey = crypto.createHash('sha256').update(getServerEnv().SESSION_SECRET).update(':wa-blast-secret-box').digest();
  }
  return cachedKey;
}

export function encryptSecret(plaintext: string): string {
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, getKey(), iv);
  const encrypted = Buffer.concat([cipher.update(plaintext, 'utf8'), cipher.final()]);
  const authTag = cipher.getAuthTag();
  return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted.toString('hex')}`;
}

export function decryptSecret(ciphertext: string): string {
  const [ivHex, authTagHex, encryptedHex] = ciphertext.split(':');
  if (!ivHex || !authTagHex || !encryptedHex) {
    throw new Error('Format ciphertext tidak valid');
  }

  const decipher = crypto.createDecipheriv(ALGORITHM, getKey(), Buffer.from(ivHex, 'hex'));
  decipher.setAuthTag(Buffer.from(authTagHex, 'hex'));
  const decrypted = Buffer.concat([decipher.update(Buffer.from(encryptedHex, 'hex')), decipher.final()]);
  return decrypted.toString('utf8');
}
