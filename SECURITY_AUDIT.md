# Laporan Audit Keamanan — Voter

**Tanggal**: 2026-09-17
**Target**: `voter.rizzz.dev` (production) + source code lokal (`C:\Users\rplsm\Documents\rizzzdev\voter`)
**Metode**: Black-box testing (tanpa kredensial) pada domain live, dilanjutkan audit source code penuh setelah kepemilikan dikonfirmasi.
**Konteks saat audit**: Pemilihan "Pemilihan Presiden XI RPL Periode 2026/2027" sedang **aktif berjalan** (433 pemilih terdaftar, 47 sudah memilih).

> ⚠️ File ini berisi rincian kerentanan sistem produksi. Jangan commit ke repo publik / jangan share di luar tim yang berwenang menangani perbaikannya.

---

## 🔴 CRITICAL

### 1. Privilege Escalation — self-registrasi bisa membuat akun ADMIN
**Lokasi**: `src/routes/auth/register/+page.server.ts` (action `createUser`, baris ~94), `src/lib/modules/user/validator.ts` (`createUserSchema`, baris ~29)

```ts
const role = (formData.get('role') as UserRole) || 'VOTER';
```

`role` diambil langsung dari form data yang dikontrol client, dan `createUserSchema` mengizinkan `z.enum(['ADMIN', 'VOTER'])` tanpa membedakan jalur self-registrasi vs admin-panel. Siapa pun yang tahu secret key registrasi bisa mengirim `role=ADMIN` lewat devtools/curl dan langsung mendapat akun admin penuh.

**Konteks tambahan**: admin pertama sistem ini sebenarnya sudah dibuat lewat `prisma/seed.ts` (bukan lewat route ini), dan `/auth/register` didokumentasikan di `SPEC.md` sebagai fitur permanen ("Add-on, sudah live"), bukan mekanisme sekali pakai. Artinya kemampuan bikin ADMIN lewat route ini tidak pernah benar-benar dibutuhkan — murni risiko tanpa manfaat.

**Fix**: hard-code `role: 'VOTER'` di action `createUser` untuk jalur self-registrasi. Pembuatan admin baru (jika perlu) dilakukan lewat `/admin/users` yang sudah punya guard `role !== 'ADMIN'`.

---

### 2. Secret Reuse — secret key registrasi = SESSION_SECRET
**Lokasi**: `src/routes/auth/register/+page.server.ts` (`isValidSecret`, baris ~33), `src/lib/server/secret-box.ts` (baris ~17)

Secret key registrasi divalidasi dengan membandingkan langsung ke env var `SESSION_SECRET` — nilai yang sama juga dipakai menurunkan kunci AES-256-GCM untuk mengenkripsi secret lain di database (mis. API key Fonnte).

Karena secret ini harus disebar ke panitia/calon pendaftar agar self-registrasi bisa berfungsi, begitu bocor ke satu orang saja:
- Siapa pun bisa bikin akun ADMIN (lihat #1)
- Siapa pun bisa dekripsi secret WA Blast API key yang tersimpan terenkripsi di DB

**Fix**: buat env var terpisah, mis. `REGISTRATION_SECRET`, jangan reuse `SESSION_SECRET`. Rotasi `SESSION_SECRET` setelah perbaikan ini diterapkan.

---

### 3. Rate Limiter Kemungkinan Rusak di Production — berpotensi jadi tombol DoS untuk seluruh pemilih
**Lokasi**: `svelte.config.js` (adapter-node tanpa `ADDRESS_HEADER`/`XFF_DEPTH`), `docker-compose.yml` (deployment di belakang Traefik)

Tanpa env var `ADDRESS_HEADER`/`XFF_DEPTH` di `.env.production`, `event.getClientAddress()` di adapter-node mengembalikan IP internal Traefik — **sama untuk semua pengunjung** — bukan IP asli tiap voter.

Akibatnya, rate limiter per-IP di `/auth/login`, `/auth/token`, dan `/auth/register` (5 gagal/60 detik) menjadi rate limiter **global**: satu orang cukup salah password 5x dalam 60 detik untuk mengunci **SEMUA** voter lain agar tidak bisa login, selama serangan berlangsung. Ini risiko operasional serius untuk pemilihan yang sedang live.

**Fix**: set `ADDRESS_HEADER=X-Forwarded-For` dan `XFF_DEPTH=1` (sesuaikan dengan jumlah hop proxy) di `.env.production`, lalu verifikasi Traefik meneruskan IP asli client dengan benar. Uji ulang rate limiting dari 2 IP berbeda setelah perbaikan.

---

### 4. Secret Produksi Asli Tersimpan Plaintext & Lemah
**Lokasi**: `.env.production`

File berisi password database asli, `SESSION_SECRET` asli, dan `DEFAULT_RESET_PASSWORD="password123"` (salah satu password paling umum ditebak di dunia).

**Fix**: rotasi password database, `SESSION_SECRET`, dan ganti `DEFAULT_RESET_PASSWORD` ke nilai yang tidak umum — **lakukan ini terlepas dari status perbaikan lain**, karena nilai-nilai ini sempat terbaca ulang selama audit ini.

---

## 🟠 HIGH

### 5. Race Condition (Double-Voting) di Proses Pencoblosan
**Lokasi**: `src/lib/adapters/ballot/prisma-ballot.adapter.ts` (`castVote`, baris ~24-75)

Cek `eligibility.hasVoted` dilakukan di query terpisah **sebelum** transaksi database; update `hasVoted: true` di dalam transaksi hanya bersyarat `where: { id: eligibility.id }` (tanpa syarat `hasVoted: false`). Dua request bersamaan (double-click cepat, 2 tab, atau request paralel terskrip) bisa lolos cek awal secara bersamaan dan sama-sama berhasil vote — satu voter bisa memilih 2 kali.

> **Catatan penting**: `SPEC.md` mengklaim invarian ini "diverifikasi lewat pengujian otomatis (`tests/adapters/ballot.test.ts`)". Setelah dicek, test tersebut **hanya menguji percobaan vote kedua secara sequential**, dan berjalan di atas `InMemoryBallotAdapter` (mode prototype) — **bukan** `PrismaBallotAdapter` yang dipakai di production. Race condition sungguhan pada path production tidak pernah teruji.

**Fix**: ganti update jadi `updateMany({ where: { id, hasVoted: false }, data: {...} })` di dalam transaksi, cek `count === 0` → lempar error "sudah vote". Tambahkan test konkuren nyata (mis. `Promise.all` dua `castVote` paralel) yang menjalankan `PrismaBallotAdapter` terhadap database asli/testcontainer.

---

### 6. Window Pengambilalihan Akun Setelah Admin Reset Password
**Lokasi**: `DEFAULT_RESET_PASSWORD="password123"` dipakai untuk semua reset password admin

Meski `mustChangePassword: true` dipaksa setelah reset (baik), siapa pun yang tahu/menebak konvensi password default umum ini, dan tahu username target, bisa login duluan sebelum pemilik asli, lalu mengganti password dan mengambil alih akun.

**Fix**: generate password reset acak per-user (bukan konstanta tetap), atau kirim link reset satu-kali via jalur out-of-band.

---

## 🟡 MEDIUM

### 7. `/api/health` Publik Tanpa Autentikasi
**Lokasi**: `src/routes/api/health/+server.ts`

Membocorkan runtime engine (Bun 1.4.2), path filesystem internal (`/app/uploads`), status & latency koneksi database, backend rate limiter (Redis) — mempermudah fingerprinting stack untuk serangan lanjutan.

**Fix**: batasi akses ke IP internal/monitoring saja, atau wajibkan API key.

### 8. Over-Exposure Data Internal di SSR Payload
**Lokasi**: `load()` di halaman utama mengembalikan seluruh record Prisma

Data yang dikirim ke pengunjung anonim menyertakan `createdBy`/`updatedBy`/`deletedBy` (UUID akun admin) dan `waBlastTemplate`.

**Fix**: buat DTO eksplisit di `load()`, jangan `return` record DB mentah.

### 9. Token Bilik Suara Dikirim via Query String
**Lokasi**: `src/lib/modules/wa-blast/template.ts` (baris ~23) — `{link}` → `/voter/vote?token=...`

Token 6 digit (1.000.000 kombinasi) yang bersifat sensitif dikirim sebagai URL, berisiko ter-cache oleh link-preview WhatsApp, tersimpan di riwayat browser, dan log server/proxy.

**Fix**: pertimbangkan pola one-time-use dengan invalidasi setelah page pertama dibuka, atau minimal dokumentasikan risiko ini ke panitia.

### 10. Header Keamanan yang Hilang
**Lokasi**: `src/hooks.server.ts` (baris ~93-97)

Tidak ada `Strict-Transport-Security` maupun `Content-Security-Policy`.

**Fix**: tambahkan `Strict-Transport-Security: max-age=31536000; includeSubDomains; preload` dan CSP minimal (`default-src 'self'`, dst).

### 11. Validasi Upload Bergantung pada Input Client
**Lokasi**: `src/routes/api/upload/+server.ts` (baris ~36)

MIME type divalidasi dari header yang dikontrol client (`file.type`), ekstensi file tersimpan diambil dari nama file asli tanpa verifikasi isi (magic bytes). Endpoint ini admin-only sehingga dampak terbatas, tapi menjadi lebih berbahaya jika digabung dengan temuan #1 (attacker jadi admin dulu, lalu upload SVG berisi script).

**Fix**: validasi magic bytes file, jangan percaya `file.type` atau ekstensi dari nama file client.

### 12. Ruang Token Voting Relatif Kecil
**Lokasi**: `prisma/schema.prisma` (`VoterEligibility.token`)

Token 6 digit numerik (1.000.000 kombinasi) berpotensi *brute-forceable* terutama jika rate limiting per-IP gagal berfungsi (lihat #3) — bisa dipakai mengambil-alih giliran vote pemilih lain sebelum mereka memilih.

**Fix**: setelah #3 diperbaiki, evaluasi apakah ruang token perlu diperbesar atau ditambah proteksi lain (mis. token+expiry pendek).

---

## ✅ Yang Sudah Aman / Well-Implemented

- Password di-hash bcrypt cost 12, verifikasi format ketat (tanpa fallback plaintext/legacy hash)
- CSRF protection SvelteKit aktif & terverifikasi benar (menolak POST cross-site/cross-origin)
- Path traversal di `/uploads/[...file]` dicegah dengan benar (`path.basename` + strict prefix check)
- Constant-time comparison (`timingSafeEqual`) untuk secret key registrasi — logic-nya sendiri benar, hanya nilai yang dibandingkan salah (lihat #2)
- Visibilitas hasil pemilihan (`ADMIN_ONLY_UNTIL_CLOSED`) dienforce di server (`+page.server.ts`), bukan cuma disembunyikan di UI
- Desain rate limiter (sliding window Redis + in-memory fallback) sendiri solid — masalahnya murni di ekstraksi IP (#3), bukan algoritmanya
- Tidak ditemukan SQL injection, CORS misconfiguration, atau secret hardcoded di bundle JS client-side
- Sertifikat TLS valid (Let's Encrypt)
- Tidak ada user enumeration di pesan error login

---

## Di Luar Scope Audit Ini

Certificate transparency (crt.sh) menemukan subdomain lain di `rizzz.dev`, termasuk `dashboard-traefik.rizzz.dev` (merespons `401` — terproteksi, tapi publicly resolvable), `api.rizzz.dev`, `uangkost.rizzz.dev`, dll. Belum diuji karena otorisasi audit ini spesifik untuk proyek Voter.

---

## Urutan Perbaikan yang Disarankan

1. **Sekarang juga**: rotasi `SESSION_SECRET` & password DB (#4); hard-code `role: 'VOTER'` di action `createUser` registrasi (#1); pisahkan secret registrasi dari `SESSION_SECRET` (#2)
2. **Sebelum pemilihan berikutnya / secepatnya**: set `ADDRESS_HEADER`/`XFF_DEPTH` di adapter-node (#3) — paling krusial karena pemilihan sedang live
3. **Segera setelahnya**: fix race condition vote dengan conditional update (#5); ganti `DEFAULT_RESET_PASSWORD` (#6)
4. Sisanya (#7–#12) masuk backlog hardening
