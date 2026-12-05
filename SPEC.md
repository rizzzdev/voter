# 📌 Project Spec: Sistem E-Voting Sekolah (OSIS & Pemilihan Internal)

> **Catatan revisi (2026-09-12)**: dokumen ini disinkronkan ulang dengan implementasi aktual di
> `src/` dan `prisma/schema.prisma`, menggantikan draf V1 awal. Beberapa item yang dulu tercatat
> "Out-of-Scope (Add-On)" di §8 sudah benar-benar dibangun dan dipakai — lihat §8 untuk daftar
> final apa yang sudah live vs. yang masih murni rencana. Sejarah tahapan pembangunan tetap ada
> di `STATUS.md`.

## 1. Problem Statement & Core Job-To-Be-Done
- **Track**: Track 1: Standard Track (3–7 Hari, Multi-Role, Multi-Entity, Full Hexagonal Pipeline)
- **Target Pengguna & Role**:
  - `VOTER` : Murid/Siswa (`STUDENT`), Guru (`TEACHER`), Tenaga Kependidikan (`STAFF`), dan Tamu/Komite (`OTHER`).
  - `ADMIN` : Panitia Pemilihan / Guru Pembina (memiliki hak penuh atas konfigurasi sistem serta hak suara jika terdaftar di DPT).
- **Masalah Utama**:
  - Pelaksanaan pemilihan ketua OSIS / perwakilan sekolah konvensional sangat lambat, rekapitulasi suara memakan waktu berjam-jam hingga malam hari.
  - Sering terjadi surat suara rusak atau tidak sah karena dicoblos lebih dari satu paslon.
  - Murid memegang HP namun belum ada platform digital yang aman, anti-kecurangan, dan menjamin asas LUBER (Langsung, Umum, Bebas, Rahasia) dan JURDIL (Jujur dan Adil).
  - Akun pemilih hasil import massal rentan dibajak jika password default tidak dipaksa diganti sejak awal.
  - Panitia kesulitan membagikan kredensial ke ratusan siswa per rombel tanpa sistem slip siap cetak, serta panik jika siswa lupa password di TPS pada Hari-H.
  - Di TPS fisik, memasukkan username & password satu per satu di HP masing-masing pemilih lebih lambat dibanding memberi tiap orang satu token pendek sekali pakai.
- **Core Job-To-Be-Done**:
  - *"Software ini dibuat agar panitia dan pemilih (siswa/guru/staf) dapat menyelenggarakan dan mengikuti pemilihan secara digital dari perangkat masing-masing, dengan jaminan 1 pemilih = 1 suara sah yang terverifikasi, surat suara rahasia (anonymous ballot), kewajiban ganti password awal dengan proteksi helpdesk panitia, rekapitulasi otomatis real-time (dengan visibilitas terkontrol), distribusi slip akun/token per kelas, dan export berita acara resmi tanpa kertas."*

---

## 2. Route Architecture & Navigation Layout
Pola rute menggunakan folder eksplisit statis per role (tanpa dynamic parameter `[role]`). Guard
akses (role `ADMIN`, dan wajib-ganti-password untuk voter) ditegakkan terpusat di
`src/routes/admin/+layout.server.ts` dan `src/routes/voter/+layout.server.ts` — bukan lagi
diulang manual di setiap `+page.server.ts` — sehingga rute baru yang ditambahkan di bawah
`/admin/*` atau `/voter/*` otomatis terlindungi tanpa perlu menyalin ulang pengecekan itu.

### A. Rute Publik & Autentikasi
- `/` : Landing page sarana kampanye paslon pemilihan yang ditandai `isFeatured` (fallback ke pemilihan aktif terbaru), menampilkan nomor urut, foto, visi, misi, proker, countdown timer batas voting, dan tombol interaktif *"Masuk untuk Vote"* atau Profile Card jika telah login. Dicache singkat (TTL 15–20 detik) karena menerima trafik anonim.
- `/auth/login` : Halaman login username & password (voter maupun admin) dengan proteksi sliding window rate limiting (5 percobaan gagal/menit).
- `/auth/token` : **(Add-on, sudah live)** Login alternatif untuk voter tanpa username/password — cukup token numerik 6 digit per-DPT yang dibagikan panitia (mis. via slip cetak atau tautan `?token=...`). Diarahkan ke `/voter/vote`, bukan dashboard biasa.
- `/auth/register` : **(Add-on, sudah live)** Pembuatan akun mandiri terbatas, dikunci di belakang `REGISTRATION_SECRET` (env var khusus, TERPISAH dari `SESSION_SECRET` — lihat SECURITY_AUDIT.md #2) yang harus diketikkan admin/panitia — bukan pendaftaran publik terbuka. Divalidasi ulang di server dengan constant-time compare setiap submit, plus rate limit percobaan gagal. Role hasil registrasi mandiri SELALU `VOTER`, hard-coded di server dan tidak pernah dibaca dari form data (lihat SECURITY_AUDIT.md #1) — pembuatan akun `ADMIN` hanya lewat `/admin/users`.
- `/auth/change-password` : Halaman ganti password wajib (diakses otomatis jika `mustChangePassword = true`). Akses ke bilik suara diblokir sebelum password baru disetel.
- `/auth/logout` : Endpoint pembersihan sesi (menghapus secure HttpOnly session cookie).

### B. Rute Voter (`/voter/...`)
- `/voter/dashboard` : Ringkasan status hak suara pemilih, countdown waktu pemilihan, banner status ganti password, dan grafik hasil (hanya tampil jika `resultVisibility === 'PUBLIC'` atau pemilihan telah `CLOSED`).
- `/voter/elections` : Daftar pemilihan aktif di mana pemilih terdaftar sebagai DPT (*eligible*).
- `/voter/elections/[id]` : Bilik suara digital (*Digital Ballot Box*) — preview kandidat (tipe `INDIVIDUAL` atau `PAIRED`), modal konfirmasi 2-langkah dengan foto paslon besar, dan tombol coblos final. Terkunci otomatis jika waktu pemilihan telah usai (*auto-lock*, lihat `isElectionVotingOpen` di §7).
- `/voter/elections/[id]/results` : **(Add-on, sudah live)** Halaman hasil khusus voter, hanya terbuka jika `resultVisibility === 'PUBLIC'` atau pemilihan `CLOSED` — dulunya cuma ada di panel admin.
- `/voter/history` : Tanda terima digital resmi (bukti kriptografis bahwa suara telah disalurkan tanpa membuka kandidat yang dipilih).
- `/voter/vote` : **(Add-on, sudah live)** Destinasi khusus alur login token — tanpa sidebar (layout-reset), langsung grid kandidat untuk *satu* pemilihan yang tersimpan di `Session.electionId`. Setelah coblos, sesi TIDAK langsung ditutup: voter melihat modal "Piagam Tanda Partisipasi" (nama, hash surat suara, waktu) dulu, baru menutup sesi secara manual/otomatis 5 detik setelah modal ditutup. Sesi hasil login token dikunci di `hooks.server.ts` supaya hanya bisa menyentuh rute ini (+ `/auth/token`, `/auth/logout`, `/uploads/*`) — tidak bisa pindah ke halaman voter/admin lain lewat ubah URL manual.

### C. Rute Admin / Panitia (`/admin/...`)
- `/admin/dashboard` : Dashboard analitik turn-out pemilih (% partisipasi global, per `userType`, per `group` rombel/divisi, jumlah suara masuk, dan countdown aktif).
- `/admin/elections` : Manajemen pemilihan (CRUD data pemilihan, switch `resultVisibility`, status `DRAFT`/`ACTIVE`/`PAUSED`/`CLOSED`/`ARCHIVED`, tanggal mulai & selesai, dan menandai pemilihan sebagai sorotan utama landing page via `isFeatured`).
- `/admin/elections/[id]/candidates` : Kelola kandidat pemilihan (pilih tipe `INDIVIDUAL`/`PAIRED`, nomor urut, nama ketua/wakil, upload foto paslon dengan orientasi banner potret/lanskap, visi, misi, proker).
- `/admin/elections/[id]/eligibility` : Kelola DPT per pemilihan — filter `hasVoted`/`userType`/`group`, generate & reset token login per baris (termasuk reset massal), import DPT via Excel/CSV (menautkan user yang sudah ada, bukan membuat akun baru), export DPT ke Excel, hapus massal baris yang belum coblos.
- `/admin/elections/[id]/eligibility/ballot-slips` : **(Add-on, sudah live)** Export PDF slip token siap potong per pemilih, sekelas dengan slip akun di `/admin/users`.
- `/admin/elections/[id]/debate` : **(Add-on, sudah live)** "Ruang kontrol" debat live — timer terbuka (Redis-backed, tahan reload, alarm loop sampai dihentikan) dan tombol acak pertanyaan debat per kategori.
- `/admin/elections/[id]/debate-questions` : **(Add-on, sudah live)** CRUD bank kategori & pertanyaan debat per pemilihan.
- `/admin/elections/[id]/results` : Rekapitulasi perolehan suara paslon secara live (auto-poll 5 detik saat pemilihan `ACTIVE`), persentase turn-out per `userType`/`group`, dan tombol **Export PDF Berita Acara Resmi** (dokumen PDF sungguhan, bertanda tangan, bukan stub teks).
- `/admin/users` : Manajemen pengguna (Siswa, Guru, Staf, Komite) — status `ACTIVE`/`INACTIVE` (nonaktifkan = cabut grup + putus semua sesi + cabut baris DPT yang belum coblos, sekaligus & massal), import massal DPT via Excel, **tombol Reset Password 1-Klik**, dan **Export Slip Akun Siap Cetak per Rombel/Unit**.
- `/admin/audit-logs` : Log audit sistem anti-fraud (waktu, IP, user-agent, aktor, aksi perubahan) — baca & filter saja, belum ada tombol export (lihat §8, kandidat fitur berikutnya).
- `/admin/settings` : **(Add-on, sudah live)** Konfigurasi integrasi WhatsApp Blast (Fonnte API key + template pesan default), dengan indikator status koneksi device WhatsApp langsung dari provider.

---

## 3. Data Entities, Soft Delete & Actor Attribution
Seluruh entitas domain mematuhi konvensi:
- Nama model singular PascalCase ➔ Nama tabel database plural `snake_case`.
- Field model camelCase ➔ Kolom database `snake_case`.
- Seluruh mutasi data mengimplementasikan **Soft Delete** (`deletedAt @db.Timestamptz(3)`) dan **Actor Attribution** (`createdBy`, `updatedBy`, `deletedBy`) — kecuali `VoteBallot` (surat suara anonim, tidak boleh punya jejak aktor sama sekali) dan `AuditLog` (catatan sejarah, tidak pernah dihapus/diubah).
- Nilai field unik menggunakan **Partial Unique Index** (`WHERE deleted_at IS NULL`, atau kondisi lain bila didokumentasikan per-field di bawah).
- Seluruh Enum database didefinisikan dalam Bahasa Inggris dan dipetakan ke Bahasa Indonesia di UI.

### 1. Entitas `User` (Tabel: `users`)
- `id` : `String @id @default(uuid())`
- `username` : `String` — **Partial Unique Index** (`WHERE deleted_at IS NULL`)
- `passwordHash` : `String` (Hashed menggunakan **bcrypt**, cost factor 12 — lihat §7 untuk detail & alasan revisi dari rencana awal)
- `fullName` : `String`
- `userType` : `Enum UserType` (`STUDENT`, `TEACHER`, `STAFF`, `OTHER`)
- `group` : `String?` — **nullable**: dikosongkan otomatis saat user dinonaktifkan (`status = INACTIVE`), diisi ulang manual oleh admin saat diaktifkan kembali (bukan direstorasi otomatis)
- `role` : `Enum UserRole` (`ADMIN`, `VOTER`)
- `status` : `Enum UserStatus` (`ACTIVE`, `INACTIVE`) `@default(ACTIVE)` — **(Add-on, sudah live)**. Menonaktifkan user mengeksekusi 3 efek sekaligus: kosongkan `group`, putus semua `Session` aktif miliknya, dan cabut (`softDelete`) baris `VoterEligibility` miliknya yang belum `hasVoted` (baris yang sudah memilih dibiarkan sebagai jejak audit).
- `mustChangePassword` : `Boolean @default(true)`
- `phone` : `String?` — format `628xxxxxxxxx` dinormalisasi saat input, dipakai khusus untuk fitur WA Blast (§8)
- `createdAt` / `updatedAt` / `deletedAt @db.Timestamptz(3)`, `createdBy` / `updatedBy` / `deletedBy`

### 2. Entitas `Session` (Tabel: `sessions`)
- `id` : `String @id @default(uuid())`
- `token` : `String @unique`
- `userId` : `String` (Foreign Key ➔ `users.id` ON DELETE CASCADE)
- `role` : `Enum UserRole`
- `electionId` : `String?` (Foreign Key ➔ `elections.id` ON DELETE SET NULL) — **(Add-on, sudah live)**. Diisi hanya untuk sesi hasil login token (`/auth/token`), menandai satu pemilihan spesifik yang berlaku untuk sesi itu sehingga `/voter/vote` tidak perlu menebak dari daftar DPT pemilih (yang bisa mengikuti lebih dari satu pemilihan). Sesi normal (username/password) selalu `null` di sini.
- `expiresAt` : `DateTime @db.Timestamptz(3)`
- `createdAt` : `DateTime @default(now()) @db.Timestamptz(3)`

### 3. Entitas `Election` (Tabel: `elections`)
- `id` : `String @id @default(uuid())`
- `title` : `String` (Contoh: "Pemilihan Ketua & Wakil Ketua OSIS 2026/2027")
- `description` : `String? @db.Text`
- `bannerUrl` : `String?`
- `startDate` / `endDate` : `DateTime @db.Timestamptz(3)`
- `candidateType` : `Enum CandidateType` (`INDIVIDUAL`, `PAIRED`) `@default(PAIRED)` — level election, bukan per-kandidat
- `status` : `Enum ElectionStatus` (`DRAFT`, `ACTIVE`, `PAUSED`, `CLOSED`, `ARCHIVED`)
- `resultVisibility` : `Enum ResultVisibility` (`PUBLIC`, `ADMIN_ONLY_UNTIL_CLOSED`) `@default(ADMIN_ONLY_UNTIL_CLOSED)`
- `isFeatured` : `Boolean @default(false)` — **(Add-on, sudah live)**. Sorotan utama landing page `/`. Invarian "tepat 1 baris `true`, tidak pernah 0 atau lebih dari 1" ditegakkan dua lapis: partial unique index DB (`WHERE is_featured = true`) + `ElectionService` (auto-feature pemilihan pertama yang dibuat, `setFeatured` sebagai satu-satunya jalan pindah sorotan secara atomik, dan `softDelete` ditolak untuk pemilihan yang sedang menjadi sorotan).
- `waBlastTemplate` : `String? @db.Text` — **(Add-on, sudah live)**. Redaksi WA Blast khusus pemilihan ini; kosong berarti pakai `WaBlastSetting.defaultTemplate`.
- Audit Timestamps & Actor Attribution seperti standar di atas.

### 4. Entitas `Candidate` (Tabel: `candidates`)
- `id` : `String @id @default(uuid())`
- `electionId` : `String` (Foreign Key ➔ `elections.id`)
- `candidateNumber` : `Int` (Nomor Urut: 1, 2, 3...)
- `name` : `String` (Nama Calon Ketua / Calon Tunggal)
- `viceName` : `String?` (Nama Calon Wakil Ketua, wajib jika election `PAIRED`, `null` jika `INDIVIDUAL`)
- `photoUrl` : `String?`
- `bannerOrientation` : `Enum BannerOrientation?` (`portrait`, `landscape` — **huruf kecil**, sengaja berbeda dari konvensi enum lain di skema ini agar tetap kompatibel dengan literal string yang sudah dipakai di puluhan titik kode TS/Svelte sebelum kolom ini ada). Nullable — baris lama sebelum kolom ini ditambahkan fallback ke derivasi dari `candidateType` (`PAIRED→landscape`, `INDIVIDUAL→portrait`) hanya saat kolom kosong; baris baru selalu menyimpan pilihan admin secara eksplisit.
- `vision` / `mission` / `workPrograms` : `String @db.Text`
- Audit Timestamps & Actor Attribution seperti standar di atas.
- **Partial Unique Index**: `[electionId, candidateNumber]` (`WHERE deleted_at IS NULL`)

### 5. Entitas `VoterEligibility` (Tabel: `voter_eligibilities`)
Menentukan hak pilih user pada suatu pemilihan (DPT):
- `id` : `String @id @default(uuid())`
- `electionId` : `String` (Foreign Key ➔ `elections.id`)
- `userId` : `String` (Foreign Key ➔ `users.id`)
- `token` : `String?` — **(Add-on, sudah live)**. Token numerik 6 digit untuk login `/auth/token`. Nullable untuk backward compatibility (baris DPT lama tanpa token tetap valid). **Bukan unik secara global** — hanya unik di antara baris yang belum `hasVoted` (partial unique index `WHERE has_voted = false AND deleted_at IS NULL`): begitu pemiliknya coblos, kombinasi digitnya sengaja dilepas kembali ke pool dan bisa dipakai ulang pemilih lain (ruang 6 digit = 1.000.000 kombinasi), sementara nilai lama tetap tersimpan di baris itu sebagai jejak audit. `findByToken` selalu memprioritaskan baris aktif (belum coblos) atas baris yang sudah coblos jika keduanya kebetulan berbagi nilai token yang sama.
- `hasVoted` : `Boolean @default(false)`
- `votedAt` : `DateTime? @db.Timestamptz(3)`
- Audit Timestamps & Actor Attribution seperti standar di atas.
- **Partial Unique Index**: `[electionId, userId]` (`WHERE deleted_at IS NULL`)
- Baris yang `hasVoted = true` tidak bisa direset tokennya maupun dihapus (soft delete) lewat jalur manapun — demi integritas jejak audit pemilu.

### 6. Entitas `VoteBallot` (Tabel: `vote_ballots`) — **Secret Ballot Standard (LUBER)**
> 🛡️ **Pemisahan Kerahasiaan Pilihan (Zero Linkability)**:
> Tabel `VoteBallot` **TIDAK MEMILIKI kolom `userId`**. Pemilih hanya ditandai `hasVoted = true` dan `votedAt = NOW()` pada `VoterEligibility`. Pilihan kandidat disimpan murni terpisah di `VoteBallot`. Transaksi ini dieksekusi secara **atomik (Prisma `$transaction`)**. Siapapun, termasuk admin basis data, tidak dapat mengaitkan identitas pemilih dengan kandidat pilihannya. Diverifikasi lewat pengujian otomatis (lihat §7).
- `id` : `String @id @default(uuid())`
- `electionId` : `String` (Foreign Key ➔ `elections.id`)
- `candidateId` : `String` (Foreign Key ➔ `candidates.id`)
- `ballotHash` : `String @unique` (Hash kriptografis unik verifikasi surat suara, prefiks `VOTE-`)
- `votedAt` : `DateTime @default(now()) @db.Timestamptz(3)`

### 7. Entitas `AuditLog` (Tabel: `audit_logs`)
- `id` : `String @id @default(uuid())`
- `userId` : `String?` (Aktor pelaku, nullable jika sistem otomatis / anonim)
- `action` : `String` — daftar aktual yang sudah dipakai di kode (superset dari draf V1 awal): `LOGIN`, `LOGIN_TOKEN`, `PASSWORD_CHANGED`, `PASSWORD_RESET_BY_ADMIN`, `VOTE_CAST`, `ELECTION_CREATED`, `ELECTION_UPDATED`, `ELECTION_DELETED`, `ELECTION_SET_FEATURED`, `CANDIDATE_CREATED`, `CANDIDATE_UPDATED`, `USER_CREATED`, `USER_UPDATED`, `USER_STATUS_UPDATED`, `USER_BULK_STATUS_UPDATED`, `USER_BULK_GROUP_UPDATED`, `USER_SELF_REGISTERED_VIA_SECRET`, `DPT_IMPORTED`, `DPT_EXCEL_IMPORTED`, `DPT_BULK_REGISTERED`, `DPT_BULK_REMOVED`, `DPT_TOKEN_RESET`, `DPT_TOKEN_RESET_ALL`, `BALLOT_SLIPS_EXPORTED`, `REPORT_EXPORTED`, `DEBATE_QUESTION_CATEGORY_CREATED/UPDATED/DELETED`, `DEBATE_QUESTION_CREATED/UPDATED/DELETED/DRAWN/UNMARKED_USED`, `DEBATE_TIMER_STARTED/STOPPED`, `WA_BLAST_SENT`, `WA_BLAST_SETTING_UPDATED`.
- `details` : `Json?` (Metadata perubahan nilai)
- `ipAddress` / `userAgent` : `String?`
- `createdAt` : `DateTime @default(now()) @db.Timestamptz(3)`

### 8. Entitas `DebateQuestionCategory` & `DebateQuestion` (Tabel: `debate_question_categories`, `debate_questions`) — **(Add-on, sudah live)**
Bank pertanyaan debat per pemilihan, admin-only, tanpa rute publik. Kategori 1:N Pertanyaan, keduanya soft-deletable. `DebateQuestion.isUsed`/`usedAt` ditandai saat diacak (`draw`) oleh panitia lewat `ORDER BY RANDOM() ... FOR UPDATE SKIP LOCKED` (aman dari dua admin menekan "acak" bersamaan), dan bisa di-*unmark* jika salah pencet. Timer sesi debat terbuka (durasi, mulai/berhenti) disimpan di **Redis** (`debate-timer:<electionId>`, key JSON — bukan tabel Postgres), bukan Prisma, karena sifatnya transient per sesi.

### 9. Entitas `WaBlastSetting` (Tabel: `wa_blast_settings`) — **(Add-on, sudah live)**
Baris tunggal (`id` selalu `"singleton"`) menyimpan API key provider WhatsApp (Fonnte) dan template pesan default, dikonfigurasi dari `/admin/settings`. Dipakai untuk mengirim pengingat WhatsApp ke pemilih (nomor `User.phone`) yang belum `hasVoted` dari halaman DPT pemilihan.

### 10. Pemetaan Enum (Database English ➔ UI Indonesian)
- `UserType`: `STUDENT`→"Siswa / Murid", `TEACHER`→"Guru / Tenaga Pendidik", `STAFF`→"Staf / Tenaga Kependidikan", `OTHER`→"Lainnya / Komite / Tamu"
- `UserRole`: `ADMIN`→"Panitia / Administrator", `VOTER`→"Pemilih"
- `UserStatus`: `ACTIVE`→"Aktif", `INACTIVE`→"Nonaktif"
- `ElectionStatus`: `DRAFT`→"Draf", `ACTIVE`→"Sedang Berlangsung", `PAUSED`→"Dijeda", `CLOSED`→"Selesai / Ditutup", `ARCHIVED`→"Diarsipkan"
- `ResultVisibility`: `PUBLIC`→"Publik Real-time", `ADMIN_ONLY_UNTIL_CLOSED`→"Hanya Admin (Hingga Selesai)"
- `CandidateType`: `INDIVIDUAL`→"Perorangan / Tunggal", `PAIRED`→"Pasangan Calon (Ketua & Wakil)"
- `BannerOrientation`: `portrait`→"Potret (Vertikal)", `landscape`→"Lanskap (Horizontal)"

---

## 4. Query, Filter & Pagination Specification
- **Searchable Fields**:
  - `User`: `username`, `fullName`, `group`
  - `Election`: `title`
  - `Candidate`: `name`, `viceName`
  - `AuditLog`: `action`, `ipAddress`
- **Filterable Fields**:
  - `User`: `role`, `userType`, `group`, `mustChangePassword`, `status` (Add-on)
  - `Election`: `status`, `resultVisibility`, rentang tanggal `startDate`/`endDate`
  - `Candidate`: `candidateType`
  - `VoterEligibility`: `hasVoted` (Sudah / Belum), `userType`, `group`
  - `AuditLog`: `action`, rentang waktu `createdAt`
- **Default Pagination**:
  - `page`: default 1
  - `limit`: default 10 (opsi: 10, 25, 50 data per halaman)
  - `sortBy`: `createdAt DESC`

---

## 5. Async Batch Tasks & Lifecycle (`TaskLifecyclePort`)
- **Task Type**: `EXCEL_VOTER_IMPORT` (Import Massal Akun Pemilih dari File Excel `.xlsx` / `.csv`)
- **Format Template Excel**:
  - Kolom: `username` | `fullName` | `userType` (`STUDENT`/`TEACHER`/`STAFF`/`OTHER`) | `group` | `defaultPassword`
- **Lifecycle States**: `PENDING` ➔ `PROCESSING` ➔ `COMPLETED` / `FAILED`
- **UI Feedback**: Reactive Progress Bar dengan interval polling 2 detik hingga seluruh baris selesai diproses. Setiap akun baru otomatis diset `mustChangePassword = true`.
- **Terpisah dari import DPT per-pemilihan**: `/admin/elections/[id]/eligibility`'s import hanya **menautkan** user yang sudah ada (kolom `username` saja) ke DPT election tertentu — tidak membuat akun `User` baru. Jangan disamakan meski nama fiturnya mirip ("import DPT").

---

## 6. File Storage & Upload Specification (`FileStoragePort`)
- **Kebutuhan**: Upload foto kandidat paslon dan banner pemilihan.
- **Format Didukung**: `.jpg`, `.jpeg`, `.png`, `.webp`
- **Batas Ukuran Maksimal**: 5MB per file.
- **Tujuan Penyimpanan**: Local Disk Server `/app/uploads` dengan penamaan UUID aman (`[uuid].[ext]`) guna mencegah serangan Path Traversal.

---

## 7. Security & Infrastructure Baseline
- **Database & Cache Target**: Dedicated DB `voter_db` pada instance PostgreSQL (`DATABASE_URL`) dan Redis (`REDIS_URL`) — dipakai untuk rate limiter (sliding window) **dan** state timer debat terbuka (§3.8).
- **Autentikasi & Kriptografi**:
  - **bcrypt, cost factor 12** (`BunPasswordHasherAdapter`, `src/lib/security/bun-hasher.adapter.ts`) — dipakai identik di dev maupun production, tidak ada jalur `Bun.password`/Argon2id terpisah lagi. *(Revisi dari rencana awal di draf V1, yang menyebut Argon2id — implementasi final memilih bcrypt; tidak ada dampak keamanan, keduanya algoritma password-hashing modern yang direkomendasikan OWASP.)*
  - `verify()` hanya mengenali format hash bcrypt (`$2a$`/`$2b$`/`$2y$`); format lain (termasuk kosong) **gagal tertutup** (fail-closed) dan dicatat sebagai peringatan — bukan dicoba dibandingkan mentah, guna mencegah kelas bug account-takeover. Diverifikasi lewat pengujian otomatis (`tests/security/hasher.test.ts`).
  - Manajemen sesi menggunakan **Secure HttpOnly Cookie** (`httpOnly: true`, `secure: true` di production, `sameSite: 'lax'`).
- **Zero-Credential Echo**: Dilarang keras mengembalikan password mentah pada `fail()` form actions saat validasi gagal.
- **Guard Terpusat**: Pengecekan role `ADMIN` untuk seluruh `/admin/*` dan pengecekan wajib-login + `mustChangePassword` untuk seluruh `/voter/*` (kecuali `/voter/vote`, yang punya model auth token-nya sendiri) ditegakkan sekali di `+layout.server.ts` masing-masing subtree, bukan diulang manual di setiap halaman — rute baru otomatis terlindungi.
- **Mandatory Password Change Guard**: Server-side hook memblokir akses bilik suara `/voter/elections/[id]` dan me-redirect ke `/auth/change-password` selama `mustChangePassword === true`.
- **Anti-Double Vote Concurrency Defense**: Update status `hasVoted` memakai `updateMany({ where: { id, hasVoted: false } })` **di dalam** Prisma interactive transaction (bukan `update` tanpa syarat) — PostgreSQL mengunci & mengevaluasi ulang kondisi ini sebelum commit, jadi dua `castVote()` paralel untuk voter yang sama diserialize dan yang kedua otomatis gagal (`count === 0`). Diverifikasi lewat pengujian otomatis: `tests/adapters/ballot.test.ts` (invarian sequential, adapter in-memory) **dan** `tests/adapters/prisma-ballot-race.test.ts` (dua `castVote()` benar-benar konkuren lewat `Promise.allSettled`, langsung terhadap `PrismaBallotAdapter` + Postgres asli).
- **Result Visibility Guard**: Data rekapitulasi suara diblokir di tingkat server loader jika `resultVisibility === 'ADMIN_ONLY_UNTIL_CLOSED'` dan pemilihan belum berstatus `CLOSED`.
- **Auto-Lock Guard**: `isElectionVotingOpen()` (`src/lib/modules/common/election-voting-window.ts`) — satu-satunya sumber kebenaran dipakai oleh `loginWithToken`, `/voter/vote`'s load, dan `castVote` — memvalidasi status `ACTIVE` **dan** waktu sekarang berada di antara `startDate`/`endDate` (batas eksklusif). Jika waktu lewat, mutasi vote otomatis ditolak. Diverifikasi lewat pengujian otomatis (`tests/modules/election-voting-window.test.ts`).
- **Rate Limiting**: Sliding window Redis (fallback in-memory otomatis jika Redis unreachable) pada `/auth/login` (maksimal 5 percobaan **gagal**/menit), `/auth/token`, `/auth/register`, dan `/api/*` secara umum.
- **Automated Test Suite**: `bun test` (lihat direktori `tests/`) — mencakup hasher password, invarian anti-double-vote & zero-linkability surat suara, invarian token DPT (keunikan, reuse setelah coblos, larangan reset/hapus baris yang sudah coblos), dan batas jendela waktu voting. Dijalankan sebagai bagian dari `bun run verify:all`.
- **Required Environment Variables**:
  - `DATABASE_URL` (Koneksi database PostgreSQL terisolasi `voter_db`)
  - `REDIS_URL` (Koneksi cache/rate limit/timer debat; default `redis://localhost:6379` jika tidak diset)
  - `SESSION_SECRET` (Kunci kriptografi cookie sesi, min 32 karakter — juga menurunkan kunci enkripsi secret-box DB)
  - `REGISTRATION_SECRET` (Secret key gate `/auth/register`, min 16 karakter — **wajib berbeda** dari `SESSION_SECRET`, lihat SECURITY_AUDIT.md #2)
  - `UPLOAD_DIR` (Direktori penyimpanan file upload, default `./uploads`/`/app/uploads`)
  - `NODE_ENV` (`development` | `production` | `test`)
  - `ADDRESS_HEADER` / `XFF_DEPTH` (Produksi, dibaca langsung oleh adapter-node — WAJIB `X-Forwarded-For` / `1` di belakang Traefik, kalau tidak semua rate limiter per-IP kolaps jadi satu limiter global, lihat SECURITY_AUDIT.md #3)

Password "Reset Password 1-Klik" admin kini **acak per-panggilan** (`generateRandomPassword()` di `src/lib/server/password.ts`), bukan konstanta env — menutup window pengambilalihan akun lewat nilai default yang bisa ditebak/diketahui semua orang (lihat SECURITY_AUDIT.md #6). Password baru ditampilkan sekali ke admin lewat pesan sukses form, admin bertanggung jawab menyampaikannya ke pemilik akun.

---

## 8. Tabel Batasan Fitur (Scope Isolation)

### Sudah live (V1 wajib + seluruh Add-on yang sudah dibangun)
| Fitur |
| :--- |
| Landing page kampanye paslon aktif dinamis & countdown, dengan pemilihan sorotan (`isFeatured`) |
| Autentikasi Username & Password (bcrypt cost 12) |
| **Login token per-DPT tanpa username/password (`/auth/token` → `/voter/vote`)** |
| **Pembuatan akun mandiri terbatas via secret key (`/auth/register`)** |
| Alur wajib ganti password awal sebelum vote |
| Bilik suara responsif mobile dengan modal konfirmasi 2-langkah |
| Dukungan kandidat `INDIVIDUAL` dan `PAIRED`, termasuk orientasi banner potret/lanskap per kandidat |
| Pilihan grup kontekstual sesuai `userType` |
| Kontrol visibilitas hasil (`PUBLIC` vs `ADMIN_ONLY_UNTIL_CLOSED`), termasuk halaman hasil khusus voter |
| Import massal DPT via Excel dengan template resmi, plus export DPT & template import |
| Tombol 1-klik "Reset Password ke Default" di panel admin |
| Export slip akun kredensial siap potong per kelas/unit, **dan slip token per-DPT** |
| Export PDF Berita Acara Rekapitulasi Suara resmi bertanda tangan (dokumen PDF nyata) |
| Audit Log komprehensif seluruh aktivitas sistem |
| **Status user Aktif/Nonaktif dengan cascade cabut grup + sesi + DPT belum coblos** |
| **Modal "Piagam Tanda Partisipasi" pasca-coblos** |
| **Timer debat terbuka (Redis, tahan reload) + bank pertanyaan debat teracak per kategori** |
| **Integrasi WhatsApp Blast (Fonnte) untuk pengingat ke pemilih yang belum coblos** |

### Masih Out-of-Scope (Add-On / V-berikutnya, belum dibangun)
| Fitur |
| :--- |
| Login SSO Google / Microsoft OAuth2 |
| Biometric / Face recognition camera selfie |
| Multi-round runoff voting berjenjang |
| Live streaming debat paslon di aplikasi (timer & bank pertanyaan sudah ada, video streaming belum) |
| Export berita acara ke Microsoft Word custom |
| Notifikasi push PWA service worker |
| Integrasi scanner kartu e-KTP / RFID fisik |
| Pendaftaran mandiri pemilih umum tanpa approval sama sekali (yang ada saat ini masih digerbangi secret key panitia) |
| Sistem forum diskusi / komentar terbuka |

---

## 9. Definition of Done (DoD) V1
- [x] Checklist kelengkapan routes sesuai pola eksplisit role (`/`, `/auth/...`, `/voter/...`, `/admin/...`).
- [x] Checklist kepatuhan soft delete timestamptz, actor attribution, & partial unique index pada seluruh mutasi entitas.
- [x] Checklist pengujian pagination, search, dan filter kontekstual (`userType` & `group`).
- [x] Checklist pengujian progress tracking import massal data pemilih via Excel.
- [x] Checklist keamanan OWASP (bcrypt, zero-credential echo, rate limit, secret ballot zero-linkability, dan mandatory password change guard) — sebagian ditegakkan lewat pengujian otomatis (`bun test`), bukan cuma verifikasi manual sesaat.
- [x] Checklist pengujian auto-lock countdown timer dan proteksi visibilitas hasil.
- [x] `STATUS.md` berhasil dibuat dengan Port Parity Registry terisi lengkap.

---

## 10. Klausul Penambahan Fitur (Scope Defense)
- Seluruh spesifikasi pada dokumen ini telah disepakati untuk rilis V1, dan direvisi mengikuti apa yang benar-benar dibangun sebagai Add-on (§8).
- Permintaan fitur baru di luar tabel "Sudah live" dan "Masih Out-of-Scope" di §8 (misalnya scanner RFID, streaming video, atau perubahan format data di luar template Excel yang disepakati) akan diperhitungkan sebagai Add-on terpisah dengan penyesuaian timeline dan biaya pengerjaan.
