import { randomInt } from 'node:crypto';

// Tanpa 0/O/1/I/l — karakter yang gampang ketuker saat admin membacakan/mengetik ulang password
// ini ke pemilik akun secara manual.
const ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';

/**
 * Password reset acak per-panggilan (bukan konstanta tetap di seluruh sistem) — supaya window
 * pengambilalihan akun antara admin mereset password dan pemilik akun login pertama kali tidak
 * bisa dieksploitasi hanya dengan tahu/menebak satu nilai default yang sama untuk semua orang.
 */
export function generateRandomPassword(length = 12): string {
  let password = '';
  for (let i = 0; i < length; i++) {
    password += ALPHABET[randomInt(ALPHABET.length)];
  }
  return password;
}
