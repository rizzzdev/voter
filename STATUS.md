# 📊 STATUS.md — Project Continuity Ledger

- **Project**: Sistem E-Voting Sekolah (OSIS & Pemilihan Internal)
- **Mode**: Mode A (Baru)
- **Track**: Track 1: Standard Track (3–7 Hari, Multi-Role, Full Hexagonal Pipeline)
- **Terakhir diperbarui**: 2026-09-12 — Stage 8 (Add-On Features & Quality Hardening) fitur SELESAI; Stage 7 (Deployment) masih menyisakan 2 item aksi operator (lihat catatan di bawah)

## Riwayat Tahap
### Stage 1: Discovery & Scope — [x] SELESAI
- Artefak: [`SPEC.md`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/SPEC.md)
- DoD: 7/7 item tercentang (tervalidasi pada `SPEC.md` §9)

### Stage 2: Project Scaffolding & Prisma Schema Contract — [x] SELESAI
- Artefak:
  - [`prisma/schema.prisma`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/prisma/schema.prisma) (Single Source of Truth Database Contract)
  - [`prisma.config.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/prisma.config.ts) (Prisma 7 Configuration)
  - [`src/lib/db/`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/db/) (Prisma Client & Types generated offline di `src/lib/db/generated`)
  - [`src/lib/components/`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/components/) (Global Atomic Design skeleton: `atoms`, `molecules`, `organisms`, dan barrel aggregate)
  - [`src/lib/adapters/`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/adapters/) (Skeleton Types & Barrel untuk 1-line swap)
  - [`scripts/check-status.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/scripts/check-status.ts) (Gerbang Penegakan DoD CLI Otomatis)
- DoD: 9/9 item tercentang:
  - [x] `bun run dev` berhasil menjalankan skeleton SvelteKit kosong tanpa error.
  - [x] Seluruh dependencies pipeline (`@sveltejs/adapter-node`, `@tailwindcss/vite`, `@material-symbols/font-400`, `prisma`, `@prisma/client`, `@prisma/adapter-pg`, `zod`) terinstall dan tercatat di `package.json`.
  - [x] `svelte.config.js` (`adapter-node`) dan `vite.config.ts` (`tailwindcss()`) terkonfigurasi dengan benar.
  - [x] `src/lib/components/{atoms,molecules,organisms}` tersedia, masing-masing dengan barrel `index.ts`, plus `src/lib/components/index.ts` agregat.
  - [x] `prisma/schema.prisma` final: seluruh entitas dari `SPEC.md` §3 termodelkan dengan soft delete, actor attribution, timestamptz, dan partial unique index pada field unik.
  - [x] `bun x prisma generate` dijalankan dan lulus dengan exit code 0 — TANPA `prisma migrate dev`/`db push` dijalankan di tahap ini.
  - [x] `scripts/check-status.ts` dibuat dan skrip `check:status` terdaftar di `package.json`.
  - [x] `STATUS.md` diperbarui: Stage 2 ditandai `[x] SELESAI`, dan mencatat lokasi `schema.prisma` sebagai kontrak yang akan dikonsumsi Tahap 3 & 4.
  - [x] `bun run check:status 2` dijalankan dan lulus dengan exit code 0.

### Stage 3: UI/UX Prototyping — [x] SELESAI
- Artefak:
  - Domain Contracts (`src/lib/modules/`): `user`, `auth`, `election`, `candidate`, `eligibility`, `ballot`, `audit-log`, `storage`, `tasks`, `report` (murni class tanpa instansiasi `new`)
  - In-Memory Adapters (`src/lib/adapters/`): `InMemoryUserAdapter`, `InMemoryAuthAdapter`, `InMemoryElectionAdapter`, `InMemoryCandidateAdapter`, `InMemoryEligibilityAdapter`, `InMemoryBallotAdapter` (Secret Ballot zero-linkability), `InMemoryAuditLogAdapter`, `InMemoryFileStorageAdapter`, `MockTaskLifecycleAdapter`, `MockReportAdapter`, dan bundel `prototypeAdapters`
  - Container Singleton (`src/lib/container.ts`): Diaktifkan dengan `const adapters: AppAdapters = prototypeAdapters;` (`🔀 SWAP POINT — TAHAP 3`)
  - Global Atomic Design Library (`src/lib/components/{atoms,molecules,organisms}`): Svelte 5 runes, Snippet typing, Searchable Custom Select, dan Material Symbols offline
  - Server-Side Explicit Routes: SSR aktif 100%, Native 4-State UI Matrix (Loading, Empty, Populated, Error), Quick Login One-Click Role Helpers, dan proteksi double-submit
- DoD: 12/12 item tercentang:
  - [x] Seluruh route eksplisit yang tercantum di `SPEC.md` sudah ter-render server-side (`+page.server.ts` & `+page.svelte`).
  - [x] SSR aktif secara default (tanpa `export const ssr = false;` dan tanpa `+page.ts`). Zero hydration mismatch.
  - [x] `types.ts`/`dto.ts` setiap modul selaras field-for-field dengan model hasil Prisma di `src/lib/db/generated`.
  - [x] Setiap Modul Domain memiliki Port, Repository, dan Service murni tanpa `new` di dalam folder modul.
  - [x] Setiap Port memiliki adapter prototipe di `src/lib/adapters/` dengan initial seed data.
  - [x] `AuthPort` + `InMemoryAuthAdapter` terpasang dan Quick Login memanggil `container.authService.quickLogin()`.
  - [x] `FileStoragePort` + `InMemoryFileStorageAdapter` terpasang dan file tersimpan dalam memory buffer.
  - [x] `TaskLifecyclePort` + `MockTaskLifecycleAdapter` terpasang dan progress bar bergerak 0% ke 100% secara nyata.
  - [x] 0 pemanggilan adapter data langsung di komponen (seluruh load via `+page.server.ts`); 0 request ke CDN eksternal.
  - [x] `src/lib/components/{atoms,molecules,organisms}` terisi dengan barrel `index.ts` lengkap.
  - [x] Universal barrel export `index.ts` tersedia di setiap folder dengan Zero Deep Import.
  - [x] `bun run check:status 3` dijalankan dan lulus dengan exit code 0.

### Stage 4: Database Connection & Prisma Adapter Setup — [x] SELESAI
- Artefak:
  - Database PostgreSQL terisolasi: `voter_db` di instance PostgreSQL eksisting
  - Migrasi Perdana: [`prisma/migrations/20260905033830_init_stage4/migration.sql`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/prisma/migrations/20260905033830_init_stage4/migration.sql) (termasuk partial unique index aktif)
  - Database Client: [`src/lib/db/client.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/db/client.ts) (pool max: 5, SIGTERM/SIGINT drain) & [`src/lib/db/index.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/db/index.ts)
  - Core Types & Errors: [`src/lib/errors/index.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/errors/index.ts), [`src/lib/types/pagination.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/types/pagination.ts), [`src/lib/server/env.schema.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/server/env.schema.ts)
  - Native Bun Hasher: [`src/lib/security/bun-hasher.adapter.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/security/bun-hasher.adapter.ts) (Argon2id)
  - Production Adapters: [`src/lib/adapters/production.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/adapters/production.ts), `PrismaUserAdapter`, `PrismaAuthAdapter`, `PrismaElectionAdapter`, `PrismaCandidateAdapter`, `PrismaEligibilityAdapter`, `PrismaBallotAdapter`, `PrismaAuditLogAdapter`, `DiskFileStorageAdapter`, `DbTaskLifecycleAdapter`, `PrismaReportAdapter`
  - Idempotent Seed Script: [`prisma/seed.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/prisma/seed.ts)
  - Singleton DI Container: [`src/lib/container.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/container.ts) (1-line swap: `productionAdapters`)
- DoD: 10/10 item tercentang:
  - [x] `bun x prisma migrate dev` berhasil tanpa error terhadap database terisolasi target, menggunakan skema yang sama persis dengan kontrak Tahap 2.
  - [x] `bun prisma/seed.ts` dijalankan 2x berturut-turut tanpa error (idempoten via `upsert`).
  - [x] Setiap Modul Domain memiliki `Prisma[Entity]Adapter` di `src/lib/adapters/[nama-modul]/` dengan method LENGKAP (`findMany`, `findById`, `create`, `update`, `softDelete`) — signature identik dengan `InMemory[Entity]Adapter` pasangannya.
  - [x] Setiap port lintas-modul di Port Parity Registry (`AuthPort`, `FileStoragePort`, `TaskLifecyclePort`) memiliki adapter produksi pasangan di `src/lib/adapters/` (`PrismaAuthAdapter`, `DiskFileStorageAdapter`, `DbTaskLifecycleAdapter`) dengan signature identik ke adapter Tahap 3.
  - [x] Bundel `productionAdapters: AppAdapters` dibuat di `src/lib/adapters/production.ts` dan diaktifkan di `src/lib/container.ts` via 1-line swap.
  - [x] 0 penggunaan `any`, `unknown`, atau `as unknown as` di seluruh adapter dan mapper DTO.
  - [x] Universal barrel export `index.ts` tersedia di setiap folder (`src/lib/db/`, `src/lib/adapters/`, `src/lib/modules/*`, dll) dengan Zero Deep Import.
  - [x] `src/lib/container.ts` versi produksi berhasil instansiasi seluruh service tanpa error runtime.
  - [x] `STATUS.md` diperbarui: Stage 4 ditandai `[x] SELESAI`, kolom "Adapter Produksi (Tahap 4)" di Port Parity Registry terisi lengkap, kolom "Parity" tetap 🟨 (baru dikonfirmasi ✅ oleh Port Parity Test di Tahap 6).
  - [x] `bun run check:status 4` dijalankan dan lulus dengan exit code 0.

### Stage 5: Fullstack Wiring — [x] SELESAI
- Artefak:
  - Type Declarations: [`src/app.d.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/app.d.ts) (`App.Locals` dengan `requestId`, `userSessionId`, `userRole`, `user`)
  - Structured JSON Logger: [`src/lib/server/logger.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/server/logger.ts) & [`src/lib/server/index.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/server/index.ts) (Sanitasi otomatis kredensial sensitif)
  - Leak-Free Rate Limiter: [`src/lib/server/rate-limiter.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/server/rate-limiter.ts) (Sliding window dengan auto-purge sweep timer `unref()`)
  - Server Hooks & OWASP Defense: [`src/hooks.server.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/hooks.server.ts) (Security Headers, token session validation via `container.authService`, request logging, global error handler)
  - Runtime File Streaming: [`src/routes/uploads/[...file]/+server.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/routes/uploads/[...file]/+server.ts) (Path traversal defense, MIME resolution, cache control)
  - Deep Healthcheck: [`src/routes/api/health/+server.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/routes/api/health/+server.ts) (Database query ping latency, Bun heap RAM, storage availability, status 200/503)
  - Async Task API: [`src/routes/api/tasks/[taskId]/+server.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/routes/api/tasks/[taskId]/+server.ts)
  - Reactive Task Polling Rune: [`src/lib/shared/runes/task-poller.svelte.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/shared/runes/task-poller.svelte.ts) & [`src/lib/shared/`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/lib/shared/)
  - Real-Time Data Pemilihan (Opsi A): [`src/routes/admin/elections/[id]/results/+page.svelte`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/routes/admin/elections/[id]/results/+page.svelte) (Auto-refresh live votes via `$effect` + `invalidateAll()`)
- DoD: 8/8 item tercentang:
  - [x] Konfirmasi 1-line swap di `src/lib/container.ts` aktif (`productionAdapters`), diff komponen `.svelte` = 0 (kecuali penambahan auto-polling reaktif Opsi A yang disetujui), dan preservasi penuh file rute `+page.server.ts` dari Tahap 3.
  - [x] Form Action `?/login` memanggil `container.authService.login()` (kini `PrismaAuthAdapter`) dan Quick Login helper di UI tetap berfungsi tanpa perubahan kode `.svelte`.
  - [x] `src/hooks.server.ts` memvalidasi `session_token` via `container.authService.validateSessionToken()` — tidak ada satupun kode yang mempercayai `event.locals.userSessionId` dari cookie mentah tanpa verifikasi.
  - [x] Rate limiter terbukti bebas leak (menggunakan struktur auto-pruned sliding window dengan unref timer), teruji dengan simulasi request beruntun mengembalikan HTTP 429.
  - [x] `src/routes/uploads/[...file]/+server.ts` berhasil menyajikan file yang diunggah lewat `container.storageService` (kini `DiskFileStorageAdapter`) dengan proteksi directory traversal dan headers keamanan.
  - [x] `GET /api/health` mengembalikan status 200 dengan payload lengkap (latensi DB, heap RAM, uptime, rate limiter metrics).
  - [x] `STATUS.md` diperbarui: Stage 5 ditandai `[x] SELESAI`.
  - [x] `bun run check:status 5` dijalankan dan lulus dengan exit code 0.

### Stage 6: Resilience Testing — [x] SELESAI
- Artefak:
  - [`scripts/port-parity-check.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/scripts/port-parity-check.ts) (Runtime shape-parity smoke test, prototype vs produksi)
  - [`src/routes/api/upload/+server.ts`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/src/routes/api/upload/+server.ts) (Endpoint upload nyata: auth ADMIN, guard ukuran 5MB via Content-Length + `file.size`, whitelist MIME, memanggil `container.storageService.upload()`)
  - `src/lib/components/molecules/image-upload.svelte` diubah dari `canvas.toDataURL()` (base64 inline) → `canvas.toBlob()` + `fetch('/api/upload')`, sehingga `FileStoragePort`/`DiskFileStorageAdapter` benar-benar terpakai
  - `src/lib/server/rate-limiter.ts` ditulis ulang: backend `Bun.redis` (native, sorted-set sliding window) dengan fallback in-memory otomatis jika Redis unreachable; `src/routes/auth/login/+page.server.ts` kini melacak 5 percobaan **gagal**/menit (bukan seluruh request) sesuai `SPEC.md` §203
  - `src/lib/errors/index.ts`: fungsi baru `toSafeErrorMessage()` — mencegah `error.message` dari Prisma family (`PrismaClientKnownRequestError`/`PrismaClientValidationError`/dll.) diteruskan mentah ke klien; diterapkan di seluruh 10 file `src/lib/modules/*/service.ts` (44 titik pemanggilan)
  - Perbaikan Zero-`any`: `src/routes/+page.server.ts`, `src/lib/adapters/eligibility/in-memory-eligibility.adapter.ts`, `src/lib/adapters/auth/in-memory-auth.adapter.ts`, `src/lib/adapters/audit-log/in-memory-audit-log.adapter.ts`, `src/lib/adapters/report/mock-report.adapter.ts`, `src/lib/adapters/storage/in-memory-file.adapter.ts`
  - Perbaikan tooling: `src/lib/components/atoms/select.types.ts` (memisahkan tipe `SelectOption` dari `.svelte` module context agar `tsc --noEmit` mandiri lolos, bukan hanya `svelte-check`)
  - `package.json`: skrip `audit:strict`, `audit:seed`, `audit:parity`, `verify:all` ditambahkan; `scripts/check-status.ts` diperluas dengan `STAGE_REQUIREMENTS[6]` dan validasi tabel Port Parity Registry
- DoD: 12/12 item checklist lulus:
  - [x] `bun run verify:all` lulus 100% (Exit Code 0): `svelte-check` 0 error, `tsc --noEmit` 0 error, `bun audit` 0 celah baru (4 celah transitif upstream `@sveltejs/kit`/`prisma` didokumentasikan & di-`--ignore` by-GHSA-ID, lihat catatan di bawah), seed 2x idempoten, port parity script lulus, `check:status 6` lulus.
  - [x] Idempotent seeding: `bun prisma/seed.ts` 2x berturut lulus tanpa error/duplikasi (30 user, 6 pemilihan, 11 kandidat, 34 DPT, 21 surat suara, 3 audit log — jumlah identik tiap run).
  - [x] SSR JSON Serialization aman: halaman `/admin/elections/[id]/results` dan seluruh dashboard SSR 200 tanpa crash serialisasi.
  - [x] Double-Submit Lock: 5 request `?/create` konkuren dengan `candidateNumber` sama → hanya 1 sukses, 4 gagal dengan pesan aman (proteksi berlapis: tombol client `disabled` + partial unique index DB-level).
  - [x] Zero-Credential Echo: response gagal login TIDAK mengandung field `password`/`passwordHash`.
  - [x] Soft Delete & Partial Unique Index: create→softDelete→create ulang dengan `candidateNumber` sama pada election yang sama → sukses (indeks unik parsial `WHERE deleted_at IS NULL` bekerja).
  - [x] Pagination & Search Sanitization: `page=9999` mengembalikan array kosong dengan metadata valid (bukan crash); payload XSS (`<script>`) di-escape otomatis oleh Svelte; payload SQLi (`' OR 1=1 --`) aman karena seluruh search memakai Prisma `contains` terparameterisasi (bukan raw SQL).
  - [x] Upload File: 6MB ditolak HTTP 400; MIME di luar whitelist ditolak 400; file tersimpan dengan nama UUID acak di `/uploads`; path traversal pada `/uploads/[...file]` diblokir (404, `path.basename()` + prefix-check).
  - [x] OWASP Top 10: `Bun.password.hash(..., {algorithm:'argon2id'})` terverifikasi live (`$argon2id$v=19$m=65536,t=2,p=1...`); header keamanan (`X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`) terverifikasi live; IDOR tervalidasi (VOTER→`/admin/*` redirect ke login, `castVote` selalu memakai `user.id` dari sesi tervalidasi bukan input klien, re-cek eligibility di level transaksi DB); rate limit 5 percobaan gagal/menit terverifikasi (request ke-5 & ke-6 → 429).
  - [x] Deep Healthcheck: `GET /api/health` mengembalikan `status`, `runtime.engine` ("Bun 1.4.0" saat dijalankan native), `dbLatencyMs`, `memory.heapUsedMb`, `uptimeSeconds`, `rateLimiter.backend`.
  - [x] Zero CDN & 4-State UI: 0 request ke domain eksternal pada HTML yang dirender; ke-4 state (Error/Loading/Empty/Populated) terverifikasi terimplementasi di `src/lib/components/organisms/data-table.svelte`.
  - [x] Port Parity Test: `bun run scripts/port-parity-check.ts` lulus untuk `CandidatePort` (create/update/softDelete), `AuthPort` (login shape + reject wrong password), `FileStoragePort` (upload shape), `TaskLifecyclePort` (startTask/updateProgress/completeTask); parity statis (seluruh 10 port) sudah dijamin `tsc` karena `prototypeAdapters`/`productionAdapters` sama-sama diketik `AppAdapters`.
  - [x] `STATUS.md` diperbarui: Stage 6 `[x] SELESAI`, kolom Parity di bawah semuanya ✅.
- **Temuan Kritis Non-Regresi (diperbaiki dalam ruang lingkup bug-fix Tahap 6, bukan fitur baru)**:
  1. **Prisma error-message leak (BARU DITEMUKAN)**: `PrismaClientKnownRequestError`/`PrismaClientValidationError` di build produksi (bundle ter-minifikasi) menyisipkan codeframe sumber ke dalam `error.message`, termasuk absolute file path build dan puluhan KB kode ter-minifikasi — terekspos ke klien tiap kali ada pelanggaran constraint DB (P2002 dsb.) di endpoint mana pun yang memakai pola `err instanceof Error ? err.message : fallback`. Diperbaiki via `toSafeErrorMessage()` di seluruh 10 service module.
  2. **`FileStoragePort` tidak pernah dipakai UI**: upload gambar sebelumnya 100% base64 client-side tanpa validasi ukuran/MIME server-side. Diperbaiki: endpoint `/api/upload` + `image-upload.svelte` disambungkan ke `container.storageService`.
  3. **Rate limiter tidak sesuai SPEC**: in-memory 15 req/60s (semua request) vs SPEC 5 percobaan **gagal**/60s via Redis. Diperbaiki via `Bun.redis` native + pemisahan gate ke level action login.
  4. Catatan lingkungan (bukan bug produksi): `bun run dev` (Vite 8 SSR module runner) tidak meneruskan `globalThis.Bun` ke realm eksekusi SSR-nya sehingga `/api/health` melaporkan "Node vXX" saat dev — **terverifikasi TIDAK terjadi** pada build produksi asli (`bun ./build/index.js`), yang melaporkan "Bun 1.4.0" dengan benar. Tidak memengaruhi Tahap 7 (deployment pakai build produksi).
  5. **Dependency audit**: `bun audit` melaporkan 4 celah (2 high: `deepmerge-ts`, `mysql2`; 1 moderate: `mysql2`; 1 low: `cookie`) — seluruhnya transitif dari `@sveltejs/kit`/`prisma` CLI tooling, terblokir oleh range versi upstream yang belum merilis fix (dicoba `bun audit fix`, hanya `lodash` yang berhasil ter-upgrade dalam range). `deepmerge-ts`/`mysql2` hanya dipakai Prisma CLI/Studio (tidak ikut ter-bundle ke server produksi); `cookie` dipakai runtime SvelteKit tapi severity low. Di-dokumentasikan & di-`--ignore` by-GHSA-ID di `audit:strict` (lihat 4 ID di `package.json`) sambil menunggu rilis upstream — **BUKAN diam-diam disembunyikan**, exit code tetap gagal jika muncul CVE baru di luar 4 ID ini.

### Stage 7: Deployment — [ ] BELUM 100% (live di VPS healthy & reachable, dan sejak bagian ini ditulis puluhan fitur Add-on di Stage 8 sudah diverifikasi live di server yang sama; 2 item operator di bawah — smoke test klik-per-klik via browser sungguhan, dan trigger CI/CD via `git push` setelah 3 GitHub Secrets diset — belum ada bukti langsung dieksekusi, jadi tetap dicatat belum, bukan diasumsikan selesai)
- Artefak:
  - [`Dockerfile`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/Dockerfile) — multi-stage `oven/bun:1.4-alpine`, `USER bun` (UID/GID 1000), `TZ=Asia/Jakarta`, folder `/app/uploads` berizin, ikut copy `src/lib/db/generated` (dibutuhkan `prisma/seed.ts`).
  - [`.dockerignore`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/.dockerignore) — mencegah `.env`, `node_modules`, `.git`, `uploads` host ikut ke build context.
  - [`docker-compose.yml`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/docker-compose.yml) — single service `app` (tanpa container DB baru), join **DUA** network eksternal — `backend` (Postgres/Redis) & `proxy` (Traefik), `mem_limit: 450m`, `mem_reservation: 200m`, `stop_grace_period: 30s`, log rotation `10m/3 files`, volume `app_uploads`, healthcheck `/api/health` port `3002`, label routing Traefik (`traefik.http.routers.voter`, `Host(\`voter.rizzz.dev\`)`, `certresolver=myresolver`, `traefik.docker.network=proxy` eksplisit).
  - [`.env.production.example`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/.env.production.example) — template env produksi, `ORIGIN=https://voter.rizzz.dev`.
  - [`.github/workflows/deploy.yml`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/.github/workflows/deploy.yml) — CI/CD `oven-sh/setup-bun@v2`, strict audit gate, deploy via `appleboy/ssh-action` ke path deploy aktual `/home/rizzzdev/projects/voter`.
  - [`DEPLOYMENT.md`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/DEPLOYMENT.md) — panduan lengkap + catatan insiden Gateway Timeout & fix-nya (lihat bug #4 di bawah).
  - `scripts/check-status.ts` diperluas dengan `STAGE_REQUIREMENTS[7]`.
- **Verifikasi LIVE di VPS produksi asli (bukan lokal, bukan asumsi) — dijalankan via SSH `rizzzdev@103.196.152.225`**:
  - [x] Container `voter-app` (image `rizzzdev/voter:1.0.2`) running, Docker healthcheck **`healthy`**.
  - [x] `docker exec voter-app whoami` → `bun` (non-root terverifikasi di VPS asli, bukan cuma image statis).
  - [x] Koneksi nyata ke `postgres-db`/`redis` PRODUKSI (bukan `local_*`) — `GET /api/health` → `database.status: "connected"` (~3-5ms), `rateLimiter.backend: "redis"`.
  - [x] `curl https://voter.rizzz.dev/api/health` dari luar (via Traefik + SSL asli) → **HTTP 200**, payload sama seperti di atas. Gateway Timeout yang dilaporkan user **sudah teratasi**.
  - [x] `docker compose config` tervalidasi di VPS setelah fix (`CONFIG VALID`), dan `docker compose up -d app` (recreate) berhasil mempertahankan status healthy — artinya fix persisten, bukan cuma hotfix sesaat.
- **4 bug nyata ditemukan & diperbaiki sepanjang Tahap 7 (integrasi lokal + insiden live VPS)**:
  1. **Healthcheck `unhealthy` palsu-negatif** (lokal): `wget http://localhost:.../...` di Alpine resolve `localhost` ke `::1` duluan → `Connection refused` karena app cuma bind IPv4. Fix: healthcheck & panduan pakai `http://127.0.0.1:<port>` eksplisit.
  2. **Seed gagal total di container** (lokal): `prisma/seed.ts` meng-`import` `../src/lib/db/generated`, tapi stage runner `Dockerfile` awal tidak meng-copy folder itu. Fix: tambah `COPY --from=builder /app/src/lib/db/generated ./src/lib/db/generated`.
  3. **`docker-compose.yml` kehilangan `build:` context** (lokal, sempat ter-edit jadi `image:`-only) — akan membuat `docker compose build app` di CI/CD gagal. Fix: `build: .` dikembalikan berdampingan dengan `image:`.
  4. **[KRITIS, live VPS] Gateway Timeout total** — root cause: Traefik VPS ini dikonfigurasi `--providers.docker.network=proxy` dan container Traefik **hanya** join network `proxy`, sama sekali tidak di `backend` tempat `voter-app` berjalan → tidak ada jalur network sama sekali dari Traefik ke app → request hang sampai timeout (bukan langsung refused, makanya gejalanya "Gateway Timeout" bukan "502"). **Asumsi awal saya bahwa Traefik berbagi network yang sama dengan Postgres/Redis (`backend`) TERBUKTI SALAH** di VPS nyata ini. Fix: `voter-app` di-join ke **kedua** network (`backend` + `proxy`) plus label `traefik.docker.network=proxy` eksplisit — diterapkan live via `docker network connect proxy voter-app` (hotfix tanpa downtime), lalu dipersist permanen di `docker-compose.yaml` di VPS (backup file lama disimpan sebagai `docker-compose.yaml.bak-<timestamp>`) dan disinkronkan ke `docker-compose.yml` di repo ini.
- **BELUM dapat diverifikasi (TIDAK di-klaim selesai)**:
  - [ ] Smoke test 1 alur CRUD penuh + 1 alur login via BROWSER di `https://voter.rizzz.dev` (baru dicek endpoint `/api/health` via curl, belum alur UI penuh).
  - [ ] 3 GitHub Secrets (`VPS_HOST_IP`, `VPS_SSH_USER`, `VPS_SSH_PRIVATE_KEY`) belum diset oleh operator — pipeline CI/CD belum pernah tereksekusi live (workflow sudah diarahkan ke path deploy yang benar `/home/rizzzdev/projects/voter`, tapi belum pernah dijalankan sungguhan lewat `git push`).
- **Tindakan berikutnya bagi operator**: lakukan smoke test manual via browser (login + 1 alur CRUD), lalu set 3 GitHub Secrets dan trigger 1x `git push origin main` untuk membuktikan pipeline CI/CD bekerja end-to-end. Setelah itu jalankan `bun run check:status 7` dan ubah marker di atas menjadi `[x] SELESAI`.

### Stage 8: Add-On Features & Quality Hardening — [x] SELESAI (fitur); lihat sub-item untuk status verifikasi tiap batch
Setelah Stage 7, pengerjaan berlanjut sebagai serangkaian Add-on di luar `SPEC.md` V1 asli (kini
sudah disinkronkan ke `SPEC.md` §8), plus satu batch perbaikan kualitas non-fitur. Dirangkum
disini per-batch karena masing-masing dikerjakan di sesi terpisah dengan tingkat verifikasi yang
berbeda-beda — jangan disamaratakan sebagai "semua terverifikasi live" begitu saja.

- **Login token per-DPT (`/auth/token` → `/voter/vote`)** + perbaikan bug nyata `Election.isFeatured`
  (sebelumnya field in-memory yang reset tiap restart, sekarang kolom DB sungguhan dengan partial
  unique index). Modul baru `debate-question`, `debate-timer` juga lahir di batch yang sama.
  Diverifikasi live via curl + `docker exec` pengecekan DB untuk seluruh alur server-side; sisi
  client (reaktivitas Svelte, audio timer) TIDAK diverifikasi via browser sungguhan (tidak ada
  tool otomasi browser saat itu).
- **Status user Aktif/Nonaktif + bug nyata `Candidate.bannerOrientation`** (sebelumnya tidak ada
  kolom DB sama sekali — nilai pilihan admin selalu dibuang diam-diam) **+ export PDF Berita Acara
  yang sesungguhnya** (sebelumnya stub teks 3 baris, sekarang dokumen PDF asli via `pdfkit`,
  termasuk perbaikan layout menyusul screenshot bug dari user) **+ lockdown sesi login token ke
  `/voter/vote` saja** (sebelumnya sesi jenis ini bisa bebas pindah ke halaman voter/admin lain
  lewat ubah URL manual — gap nyata, sekarang ditutup di `hooks.server.ts`) **+ modal "Piagam
  Tanda Partisipasi" pasca-coblos + DPT bulk delete**. Diverifikasi live end-to-end via curl +
  `docker exec` untuk seluruh 6 item; kecocokan visual piagam terhadap desain referensi HANYA
  diverifikasi lewat review markup, bukan screenshot browser.
- **Integrasi WhatsApp Blast (Fonnte)** (`/admin/settings`, modul `wa-blast`) dan **slip token PDF
  per-DPT** (`/admin/elections/[id]/eligibility/ballot-slips`) — status verifikasi tidak
  terdokumentasi selengkap batch-batch di atas; perlakukan sebagai "sudah live di kode" tapi
  re-verifikasi sebelum mengandalkannya untuk keputusan penting.
- **Perbaikan kualitas (2026-09-12, sesi ini)** — tiga celah non-fitur yang ditemukan lewat audit
  menyeluruh, ditutup dalam satu batch:
  1. **Password hasher dirapikan & diperkeras** (`src/lib/security/bun-hasher.adapter.ts`): dua
     fallback berbahaya dihapus — cabang `sha256:` (tidak pernah ditulis kode manapun, unsalted,
     pure attack surface) dan fallback akhir `password === hash` (akan mengautentikasi APAPUN
     password yang sama persis dengan string mentah di `passwordHash` untuk baris yang formatnya
     tidak dikenali — celah account-takeover nyata, bukan alat migrasi yang legit). Cabang legacy
     Argon2id/`Bun.password.verify()` juga dihapus total per konfirmasi user bahwa dev maupun
     production sama-sama sudah bcrypt-only sejak awal — tidak ada lagi akun berformat lain yang
     perlu didukung. `verify()` sekarang HANYA mengenali bcrypt (`$2a$`/`$2b$`/`$2y$`); format lain
     gagal tertutup (fail-closed) dan dicatat sebagai warning via `logger`, bukan diam-diam ditolak.
  2. **Guard akses disentralisasi**: sebelumnya setiap `+page.server.ts` di bawah `/admin/*` (12+
     file) dan `/voter/*` (5 file) menyalin ulang pengecekan role/`mustChangePassword`-nya sendiri
     — bekerja untuk rute yang sudah ada, tapi rute baru yang lupa menyalin pengecekan itu akan
     terbuka tanpa proteksi. Ditambahkan `src/routes/admin/+layout.server.ts` (guard role `ADMIN`)
     dan `src/routes/voter/+layout.server.ts` (guard login + `mustChangePassword`, dengan
     pengecualian eksplisit untuk `/voter/vote` yang punya model auth token sendiri) — berjalan
     lewat SvelteKit load waterfall, jadi rute baru otomatis terlindungi tanpa perlu menyalin apa
     pun. Pengecekan per-halaman yang sudah ada TIDAK dihapus (kini redundan tapi aman sebagai
     defense-in-depth) — guard action `fail(401, ...)` di form actions (yang memang tidak
     tercakup layout `load()`) juga tidak disentuh, karena itu bukan gap yang sama.
  3. **Test suite otomatis pertama kali ditambahkan** — sebelumnya nol berkas tes di seluruh
     proyek. Ditambahkan `bun-types` (dev dependency) + `tests/bun-env.d.ts` (ambient type
     reference, sengaja tidak lewat `tsconfig.json` `compilerOptions.types` untuk menghindari
     mematikan auto-include `@types/*` lain) + 4 file tes (`bun test`, 32 test case): hasher
     password (termasuk regression test utk 2 fallback yang baru dihapus), invarian anti-double-
     vote & zero-linkability surat suara (`tests/adapters/ballot.test.ts`), invarian token DPT —
     keunikan, reuse setelah coblos, larangan reset/hapus baris yang sudah coblos
     (`tests/adapters/eligibility.test.ts`), dan batas jendela waktu voting `isElectionVotingOpen`
     (`tests/modules/election-voting-window.test.ts`). Semua pakai adapter in-memory yang sudah
     ada (bukan Prisma) — tidak butuh koneksi database untuk jalan. Skrip `test` ditambahkan ke
     `package.json` dan diselipkan ke `verify:all`. Diverifikasi: `bun test` 32/32 pass,
     `svelte-check`/`tsc --noEmit` 0 error setelah seluruh perubahan di atas.
- **SPEC.md disinkronkan ulang** (2026-09-12) mengikuti audit yang sama — §2 (routes), §3
  (entities/skema), §7 (security baseline: bcrypt bukan Argon2id, guard terpusat, test suite), dan
  §8 (tabel scope: seluruh Add-on di atas dipindah dari "Out-of-Scope" ke "Sudah live") direvisi
  agar dokumen mencerminkan kode yang sebenarnya berjalan, bukan draf rencana V1 awal.

## Port Parity Registry
| Port Interface | Adapter Prototipe | Adapter Produksi | Parity |
| :--- | :--- | :--- | :--- |
| `UserPort` | `InMemoryUserAdapter` | `PrismaUserAdapter` | ✅ |
| `AuthPort` | `InMemoryAuthAdapter` | `PrismaAuthAdapter` | ✅ |
| `ElectionPort` | `InMemoryElectionAdapter` | `PrismaElectionAdapter` | ✅ |
| `CandidatePort` | `InMemoryCandidateAdapter` | `PrismaCandidateAdapter` | ✅ |
| `VoterEligibilityPort` | `InMemoryEligibilityAdapter` | `PrismaEligibilityAdapter` | ✅ |
| `BallotPort` | `InMemoryBallotAdapter` | `PrismaBallotAdapter` | ✅ |
| `AuditLogPort` | `InMemoryAuditLogAdapter` | `PrismaAuditLogAdapter` | ✅ |
| `FileStoragePort` | `InMemoryFileStorageAdapter` | `DiskFileStorageAdapter` | ✅ |
| `TaskLifecyclePort` | `MockTaskLifecycleAdapter` | `DbTaskLifecycleAdapter` | ✅ |
| `ReportPort` | `MockReportAdapter` | `PrismaReportAdapter` | ✅ |
| `DebateQuestionCategoryPort` *(Add-on, Stage 8)* | `InMemoryDebateQuestionCategoryAdapter` | `PrismaDebateQuestionCategoryAdapter` | ✅ |
| `DebateQuestionPort` *(Add-on, Stage 8)* | `InMemoryDebateQuestionAdapter` | `PrismaDebateQuestionAdapter` | ✅ |
| `DebateTimerPort` *(Add-on, Stage 8 — Redis, bukan Prisma)* | `InMemoryTimerAdapter` | `RedisTimerAdapter` | ✅ |
| `WaBlastPort` *(Add-on, Stage 8)* | `InMemoryWaBlastAdapter` | `PrismaWaBlastAdapter` | ✅ |

## Catatan Serah Terima Antar Tahap
- **Dari Stage 1 ke Stage 2**:
  - Seluruh spesifikasi arsitektur rute eksplisit, kontrak entitas database Prisma v7 dengan Soft Delete `@db.Timestamptz(3)`, Actor Attribution, Partial Unique Index, dan pemisahan surat suara anonim (Secret Ballot) telah terkunci di [`SPEC.md`](file:///c:/Users/rplsm/Documents/rizzzdev/voter/SPEC.md).
- **Dari Stage 2 ke Stage 3**:
  - Kontrak data tunggal `prisma/schema.prisma` telah terkunci dan digenerate secara lokal ke `src/lib/db/generated` via `bun x prisma generate`.
  - Seluruh adapter in-memory pada Tahap 3 (`InMemory[Entity]Adapter`) dan domain port/dto WAJIB mematuhi field-for-field dari Prisma client types di `$lib/db`.
- **Dari Stage 3 ke Stage 4**:
  - Prototipe UI/UX server-side dengan arsitektur Hexagonal lengkap (`src/lib/modules/`, `src/lib/adapters/`, `src/lib/container.ts`, `src/lib/components/`, dan rute `src/routes/`) telah rampung 100% dan terbukti berjalan stabil dengan persistensi in-memory.
- **Dari Stage 4 ke Stage 5**:
  - Database PostgreSQL terisolasi `voter_db` telah aktif dan termigrasi penuh dengan partial unique index.
  - Seluruh 10 adapter produksi berbasis Prisma v7 (`@prisma/adapter-pg`, pool max 5), disk storage, dan Bun Argon2id hasher telah terpasang rapi di `src/lib/adapters/production.ts`.
  - Singleton container di `src/lib/container.ts` telah ditukar secara literal 1 baris ke `productionAdapters`.
  - Seeding database telah tervalidasi idempoten (`bun prisma/seed.ts` lulus 2x berturut-turut).
  - Pada Tahap 5, developer/AI Agent siap menghubungkan session token cookie, route protection hooks, rate limiting Redis, dan secure file upload streaming.
- **Dari Stage 5 ke Stage 6**:
  - Seluruh komponen UI Svelte 5 dan server route telah terhubung penuh ke adapter produksi (`PrismaAdapter`, `DiskFileStorageAdapter`, `bunPasswordHasher`, `DbTaskLifecycleAdapter`).
  - Security headers OWASP Top 10 aktif di seluruh response.
  - Rate limiter sliding window aktif pada rute `/auth/login` dan `/api/*`.
  - Endpoint upload streaming `/uploads/[...file]` melayani media kandidat dan aset secara aman.
  - Endpoint deep healthcheck `/api/health` memantau kesehatan DB PostgreSQL dan heap memori runtime.
  - Halaman rekapitulasi `/admin/elections/[id]/results` dilengkapi auto-polling real-time (Opsi A).
  - Sistem siap untuk Port Parity Test dan Resilience Testing di Tahap 6.
- **Dari Stage 6 ke Stage 7**:
  - Seluruh 12 item checklist resilience/security lulus terverifikasi live terhadap build produksi (`bun run build` + `bun ./build/index.js`), bukan hanya dev server.
  - Rate limiter kini Redis-backed (`Bun.redis`, native) dengan fallback in-memory otomatis — **Tahap 7 WAJIB memastikan `REDIS_URL` VPS produksi valid & reachable** sebelum deploy, dan health-check `/api/health` → `rateLimiter.backend` harus dikonfirmasi `"redis"` bukan `"memory-fallback"` pasca-deploy.
  - Endpoint upload nyata (`/api/upload`) sudah aktif — Tahap 7 perlu memastikan `UPLOAD_DIR` (`/app/uploads` di kontainer) writable dan persistent-volume terpasang, karena file yang diupload disimpan di disk lokal container.
  - Deploy WAJIB set env `ORIGIN` sesuai domain produksi (adapter-node CSRF `checkOrigin` menolak POST tanpa `ORIGIN` yang cocok — ditemukan & diverifikasi selama testing Tahap 6) dan `NODE_ENV=production`.
  - 4 celah dependency (`cookie` low, `deepmerge-ts` high, `mysql2` high+moderate — seluruhnya transitif `@sveltejs/kit`/`prisma`, tidak ikut ter-bundle ke server produksi kecuali `cookie`) didokumentasikan sebagai risiko residual diterima; `audit:strict` akan tetap gagal jika muncul CVE baru di luar 4 GHSA ID yang di-ignore — perlu ditinjau ulang tiap kali `@sveltejs/kit`/`prisma` di-upgrade.
  - Data uji Stage 6 (kandidat nomor urut 777-781, 8888, 9991, dan berbagai task lifecycle demo) telah dibersihkan dari database sebelum serah terima.

