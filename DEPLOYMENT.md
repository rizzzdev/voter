# Panduan Deployment — Tahap 7 (VPS 1 Core / 1GB RAM)

Domain: `voter.rizzz.dev` · Docker network DB/Redis: `backend` · Docker network Traefik: `proxy` · Path deploy aktual: `/home/rizzzdev/projects/voter` · Port aplikasi: `3002` · certresolver Traefik: `myresolver`

> **Insiden nyata & pelajaran penting (2026-09-05)**: Deploy pertama ke VPS menghasilkan **Gateway Timeout** di seluruh request. Root cause: Traefik di VPS ini dikonfigurasi dengan `--providers.docker.network=proxy` dan container Traefik **hanya** join network `proxy` — sama sekali tidak berada di network `backend` tempat `voter-app`/Postgres/Redis berjalan. Traefik tidak punya jalur network sama sekali ke `voter-app`, sehingga tiap request hang di level TCP sampai timeout (bukan langsung refused — makanya gejalanya "Gateway Timeout", bukan "502 Bad Gateway"). **Fix wajib**: container aplikasi harus join **KEDUA** network — `backend` (untuk akses Postgres/Redis) **dan** `proxy` (agar Traefik bisa route ke sana) — plus label eksplisit `traefik.docker.network=proxy` supaya Traefik tidak menebak (defaultnya kalau ambigu, Traefik cuma warning lalu asal pilih network pertama, dan bisa salah pilih diam-diam). **Sebelum deploy di VPS mana pun, WAJIB cek dulu**: `docker inspect <container_traefik> --format '{{.Config.Cmd}}'` untuk lihat flag `--providers.docker.network=<nama>` yang sebenarnya dipakai Traefik, JANGAN asumsikan sama dengan network DB.

## 1. Inisialisasi Server dari Nol

### 1.1 Swap Memory 2GB (wajib untuk VPS 1GB RAM)
```bash
sudo fallocate -l 2G /swapfile
sudo chmod 600 /swapfile
sudo mkswap /swapfile
sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
free -h   # verifikasi swap 2.0G muncul
```

### 1.2 Firewall UFW
```bash
sudo ufw allow OpenSSH
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
sudo ufw enable
sudo ufw status
```

### 1.3 Docker Engine
```bash
curl -fsSL https://get.docker.com | sudo sh
sudo usermod -aG docker $USER
# re-login agar group berlaku
```

### 1.4 Network `backend` (DB/Redis) & `proxy` (Traefik) — app WAJIB join keduanya
```bash
docker network ls | grep -E 'backend|proxy'

# jika container Postgres/Redis eksisting BELUM tergabung ke network backend:
docker network connect backend postgres-db
docker network connect backend redis

# Cek network yang benar-benar dipakai Traefik (JANGAN asumsi = backend):
docker inspect <nama_container_traefik> --format '{{.Config.Cmd}}' | tr ' ' '\n' | grep providers.docker.network
```
Container Postgres & Redis produksi bernama `postgres-db` dan `redis` (sesuai `DOCKER_DATABASE_URL`/`DOCKER_REDIS_URL` di `.env.example`). Container Traefik di VPS ini pakai network **`proxy`** (bukan `backend`) — karena itu `docker-compose.yaml` men-declare `app` di **kedua** network sekaligus (`backend` + `proxy`) dengan label `traefik.docker.network=proxy` eksplisit (sedangkan `db-init` hanya butuh `backend`).

### 1.5 Clone Repository & Permission Folder Upload
```bash
sudo mkdir -p /home/$USER/projects/voter
git clone <url-repo-anda> /home/$USER/projects/voter
cd /home/$USER/projects/voter

# volume uploads akan dibuat otomatis oleh docker compose (named volume `voter_uploads_volume`),
# tapi jika Anda memilih bind-mount host folder, jalankan:
sudo mkdir -p uploads
sudo chown -R 1000:1000 uploads   # UID 1000 = user `bun` di container
```

### 1.6 Environment Produksi
```bash
cp .env.example .env
chmod 600 .env
nano .env   # isi blok Environment Aplikasi (SESSION_SECRET min 32 char acak,
            # REGISTRATION_SECRET beda dari SESSION_SECRET!) & blok Environment Deployment:
            # DOCKERHUB_USERNAME, DOMAIN_NAME=voter.rizzz.dev, DOCKER_DATABASE_URL,
            # DOCKER_REDIS_URL, ORIGIN=https://voter.rizzz.dev,
            # ADDRESS_HEADER=X-Forwarded-For, XFF_DEPTH=1 (WAJIB — tanpa ini rate limiter
            # per-IP jadi satu limiter global untuk semua pemilih, lihat SECURITY_AUDIT.md #3)
```

### 1.7 Traefik (Reverse Proxy + Auto-SSL — Docker Label Provider)
Panduan ini mengasumsikan **Traefik sudah berjalan sebagai reverse proxy eksisting** di VPS (sama seperti Postgres & Redis), dengan Docker provider aktif. Aplikasi **tidak** menerbitkan file konfigurasi Traefik baru — routing sepenuhnya didefinisikan lewat `labels:` di `docker-compose.yaml` (lihat service `app`), yang secara otomatis terdeteksi oleh Traefik selama container berada di network yang di-watch Traefik (`proxy` di VPS ini, lihat catatan insiden di atas).

Checklist verifikasi sebelum deploy (WAJIB, bukan opsional — ini yang menyebabkan Gateway Timeout di deploy pertama):
```bash
# 1. Network apa yang benar-benar dipakai Traefik?
docker inspect <nama_container_traefik> --format '{{.Config.Cmd}}'
# cari --providers.docker.network=<nama> di outputnya

# 2. Entrypoint & certresolver apa yang tersedia?
# (dari command yang sama, cari --entrypoints.*.address dan --certificatesresolvers.*.acme)

# 3. Setelah app running, cek log Traefik untuk error/warning terkait service ini
docker logs <nama_container_traefik> --tail 100 | grep -i voter
```
Jika muncul warning `Could not find network named "X" for container` di log Traefik, itu tandanya container app TIDAK join network yang di-watch Traefik — tambahkan network tersebut ke `networks:` service `app` di `docker-compose.yaml`.

Jika Traefik **belum** terpasang sama sekali di VPS ini, install dulu (contoh minimal, sesuaikan dengan kebijakan Anda sendiri — di luar cakupan Tahap 7 karena Traefik dianggap infrastruktur bersama seperti Postgres/Redis):
```bash
docker network create proxy   # jika belum ada
docker run -d --name traefik --restart always \
  --network proxy \
  -p 80:80 -p 443:443 \
  -v /var/run/docker.sock:/var/run/docker.sock:ro \
  -v traefik-certs:/letsencrypt \
  traefik:v3 \
  --providers.docker=true --providers.docker.exposedbydefault=false \
  --providers.docker.network=proxy \
  --entrypoints.web.address=:80 --entrypoints.websecure.address=:443 \
  --certificatesresolvers.myresolver.acme.tlschallenge=true \
  --certificatesresolvers.myresolver.acme.email=<email-anda> \
  --certificatesresolvers.myresolver.acme.storage=/letsencrypt/acme.json
```
Pastikan DNS untuk `voter.rizzz.dev` sudah menunjuk ke IP VPS ini — Traefik akan otomatis menerbitkan sertifikat Let's Encrypt saat router `voter` pertama kali aktif.

## 2. Build/Pull, Migrasi & Jalankan (Manual — First Deploy)
```bash
cd /home/$USER/projects/voter
docker compose pull   # atau `docker compose build` jika build langsung di VPS
docker compose run --rm db-init
docker compose up -d --no-deps --remove-orphans app
docker compose ps
```

## 3. Verifikasi Non-Root & Healthcheck
```bash
docker exec voter_app whoami                                       # harus mencetak: bun
docker exec voter_app curl -sf http://127.0.0.1:3002/api/health    # cek langsung di dalam container (gunakan 127.0.0.1 agar Alpine tidak resolve ::1 dulu)
curl -s https://voter.rizzz.dev/api/health | jq .                  # cek lewat Traefik (setelah label terdeteksi + SSL terbit)
```
Karena `ports:` tidak dipublikasikan ke host (routing sepenuhnya lewat Traefik di network `proxy`), `curl http://localhost:3002` dari host VPS tidak akan berfungsi — gunakan `docker exec` untuk cek internal atau `https://voter.rizzz.dev` untuk cek end-to-end lewat Traefik.

Pastikan `DOCKER_REDIS_URL` (atau `REDIS_URL`) valid dan Redis reachable dari network `backend` (cek log container bila muncul warning fallback ke memory).

## 4. CI/CD Otomatis (GitHub Actions)
Tambahkan 7 secrets di repo GitHub (**Settings → Secrets and variables → Actions**):
- `DOCKERHUB_USERNAME`
- `DOCKERHUB_TOKEN`
- `VPS_HOST`
- `VPS_PORT`
- `VPS_USERNAME`
- `VPS_SSH_KEY` (private key yang public key pasangannya sudah ada di `~/.ssh/authorized_keys` VPS)
- `VPS_PROJECT_PATH` (mis. `/home/rizzzdev/projects/voter`)

Setelah secrets diset, setiap `git push origin main` akan otomatis: verifikasi (`prisma generate`, `svelte-kit sync`, `audit:strict`, `test`, `check:status 6`) → build & push Docker image ke Docker Hub → SSH ke VPS → `docker compose pull` → `docker compose run --rm db-init` → `docker compose up -d --no-deps --remove-orphans app` → verifikasi status healthcheck container (lihat `.github/workflows/ci.yml`).

## 5. Smoke Test Live Production
1. Buka `https://voter.rizzz.dev/auth/login`, uji 1 alur login (mis. Quick Login admin atau kredensial hasil seed).
2. Uji 1 alur CRUD penuh (mis. create kandidat → muncul di listing → edit → soft delete).
3. `curl -I https://voter.rizzz.dev` → pastikan header keamanan (`X-Frame-Options`, dst.) muncul.
4. `curl https://voter.rizzz.dev/api/health` → `status: "healthy"`, `database.status: "connected"`, `rateLimiter.backend: "redis"`.

## 6. Disaster Recovery — Rollback Cepat
```bash
cd /home/$USER/projects/voter
git log --oneline -5          # cari commit stabil sebelumnya
git checkout <commit-hash>
docker compose build app
docker compose up -d --no-deps app
```
Karena tidak ada container database di stack ini, rollback aplikasi tidak pernah menyentuh data Postgres/Redis eksisting.

Rollback config (bukan kode): backup compose file otomatis tersimpan sebagai `docker-compose.yaml.bak-<timestamp>` setiap kali file production di-edit — restore dengan `cp docker-compose.yaml.bak-<timestamp> docker-compose.yaml && docker compose up -d app`.
