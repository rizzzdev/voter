import { PrismaClient } from '../src/lib/db/generated';
import { PrismaPg } from '@prisma/adapter-pg';
import { Pool } from 'pg';
import bcrypt from 'bcrypt';

const connectionString =
  process.env.DATABASE_URL ||
  'postgresql://postgres:nightwitch96@localhost:5433/voter_db?schema=public';

const pool = new Pool({
  connectionString,
  max: 5
});

const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const BCRYPT_COST_FACTOR = 12;

async function hashPassword(pwd: string): Promise<string> {
  return await bcrypt.hash(pwd, BCRYPT_COST_FACTOR);
}

async function main(): Promise<void> {
  console.log('🌱 Memulai Idempotent Database Seeding (Bun 1.4+ & Prisma v7)...');

  // 1. Password Hashes (bcrypt, cost factor 12)
  const adminHash = await hashPassword('Admin123!');
  const muridHash = await hashPassword('Murid123!');
  const guruHash = await hashPassword('Guru123!');
  const stafHash = await hashPassword('Staf123!');

  // 2. Users Seeding (30 Users)
  const users = [
    // Admins
    { id: 'user-admin-1', username: 'admin', passwordHash: adminHash, fullName: 'Fauzan Akbar, S.Pd', userType: 'STAFF' as const, group: 'Panitia Inti KPU', role: 'ADMIN' as const, mustChangePassword: false },
    { id: 'user-admin-2', username: 'admin.sekretariat', passwordHash: adminHash, fullName: 'Lestari Anggraini, S.Kom', userType: 'STAFF' as const, group: 'Sekretariat KPU', role: 'ADMIN' as const, mustChangePassword: false },
    // Murid (20 Murid)
    { id: 'user-murid-1', username: 'murid.arief', passwordHash: muridHash, fullName: 'Arief Pratama', userType: 'STUDENT' as const, group: 'XII MIPA 1', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-2', username: 'murid.dinda', passwordHash: muridHash, fullName: 'Dinda Lestari', userType: 'STUDENT' as const, group: 'XII MIPA 1', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-3', username: 'murid.bima', passwordHash: muridHash, fullName: 'Bima Arya Wibowo', userType: 'STUDENT' as const, group: 'XII MIPA 2', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-4', username: 'murid.cantika', passwordHash: muridHash, fullName: 'Cantika Putri Utami', userType: 'STUDENT' as const, group: 'XII IPS 1', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-5', username: 'murid.fatur', passwordHash: muridHash, fullName: 'Fathurrahman Al-Ghifari', userType: 'STUDENT' as const, group: 'XII IPS 2', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-6', username: 'murid.zahra', passwordHash: muridHash, fullName: 'Zahra Salsabila', userType: 'STUDENT' as const, group: 'XI MIPA 1', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-7', username: 'murid.rehan', passwordHash: muridHash, fullName: 'Reyhan Saputra', userType: 'STUDENT' as const, group: 'XI MIPA 2', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-8', username: 'murid.tiara', passwordHash: muridHash, fullName: 'Tiara Maharani', userType: 'STUDENT' as const, group: 'XI IPS 1', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-9', username: 'murid.rendy', passwordHash: muridHash, fullName: 'Rendy Oktavian', userType: 'STUDENT' as const, group: 'XI IPS 2', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-10', username: 'murid.annisa', passwordHash: muridHash, fullName: 'Annisa Maulida', userType: 'STUDENT' as const, group: 'X-1', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-11', username: 'murid.bagas', passwordHash: muridHash, fullName: 'Bagas Priyanto', userType: 'STUDENT' as const, group: 'X-2', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-12', username: 'murid.clara', passwordHash: muridHash, fullName: 'Clara Angelica', userType: 'STUDENT' as const, group: 'X-3', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-13', username: 'murid.dicky', passwordHash: muridHash, fullName: 'Dicky Wahyudi', userType: 'STUDENT' as const, group: 'X-4', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-14', username: 'murid.elisa', passwordHash: muridHash, fullName: 'Elisa Novita', userType: 'STUDENT' as const, group: 'X-5', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-15', username: 'murid.fachri', passwordHash: muridHash, fullName: 'Fachri Alamsyah', userType: 'STUDENT' as const, group: 'XI MIPA 3', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-16', username: 'murid.gina', passwordHash: muridHash, fullName: 'Gina Fitriyani', userType: 'STUDENT' as const, group: 'XI IPS 3', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-17', username: 'murid.hafidz', passwordHash: muridHash, fullName: 'Hafidz Nugroho', userType: 'STUDENT' as const, group: 'XII MIPA 3', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-18', username: 'murid.intan', passwordHash: muridHash, fullName: 'Intan Permatasari', userType: 'STUDENT' as const, group: 'XII IPS 3', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-19', username: 'murid.johan', passwordHash: muridHash, fullName: 'Johan Christian', userType: 'STUDENT' as const, group: 'X-6', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-murid-20', username: 'murid.keisha', passwordHash: muridHash, fullName: 'Keisha Putri Azzahra', userType: 'STUDENT' as const, group: 'XI MIPA 1', role: 'VOTER' as const, mustChangePassword: false },
    // Guru (5 Guru)
    { id: 'user-guru-1', username: 'guru.budi', passwordHash: guruHash, fullName: 'Drs. Budi Santoso, M.Pd', userType: 'TEACHER' as const, group: 'Guru MIPA', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-guru-2', username: 'guru.hartono', passwordHash: guruHash, fullName: 'Dra. Sri Hartono, M.Hum', userType: 'TEACHER' as const, group: 'Guru Bahasa & Seni', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-guru-3', username: 'guru.wijaya', passwordHash: guruHash, fullName: 'Rahmat Wijaya, S.Pd', userType: 'TEACHER' as const, group: 'Guru Olahraga & Kesehatan', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-guru-4', username: 'guru.endang', passwordHash: guruHash, fullName: 'Endang Sulastri, S.Kom', userType: 'TEACHER' as const, group: 'Guru Informatika', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-guru-5', username: 'guru.dewi', passwordHash: guruHash, fullName: 'Dewi Anggraini, S.Psi', userType: 'TEACHER' as const, group: 'Guru Bimbingan Konseling', role: 'VOTER' as const, mustChangePassword: false },
    // Staf (3 Staf)
    { id: 'user-staf-1', username: 'staf.siti', passwordHash: stafHash, fullName: 'Siti Rahmawati, S.E.', userType: 'STAFF' as const, group: 'Tata Usaha', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-staf-2', username: 'staf.agus', passwordHash: stafHash, fullName: 'Agus Supriyadi, A.Md', userType: 'STAFF' as const, group: 'Laboratorium & IT', role: 'VOTER' as const, mustChangePassword: false },
    { id: 'user-staf-3', username: 'staf.nurul', passwordHash: stafHash, fullName: 'Nurul Hidayah, S.I.Pust', userType: 'STAFF' as const, group: 'Perpustakaan', role: 'VOTER' as const, mustChangePassword: false }
  ];

  for (const u of users) {
    await prisma.user.upsert({
      where: { id: u.id },
      update: {
        username: u.username,
        fullName: u.fullName,
        userType: u.userType,
        group: u.group,
        role: u.role,
        mustChangePassword: u.mustChangePassword
      },
      create: {
        id: u.id,
        username: u.username,
        passwordHash: u.passwordHash,
        fullName: u.fullName,
        userType: u.userType,
        group: u.group,
        role: u.role,
        mustChangePassword: u.mustChangePassword
      }
    });
  }
  console.log(`✅ ${users.length} pengguna berhasil di-upsert.`);

  // 3. Elections Seeding (6 Elections)
  const elections = [
    {
      id: 'elec-osis-2026',
      title: 'Pemilihan Ketua & Wakil Ketua OSIS Periode 2026/2027',
      description: 'Pemilihan umum tahunan kepengurusan OSIS SMA Negeri 1 untuk periode masa bakti 2026/2027.',
      bannerUrl: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=1200&auto=format&fit=crop&q=80',
      startDate: new Date(Date.now() - 24 * 3600 * 1000),
      endDate: new Date(Date.now() + 3 * 24 * 3600 * 1000),
      candidateType: 'PAIRED' as const,
      status: 'ACTIVE' as const,
      resultVisibility: 'PUBLIC' as const
    },
    {
      id: 'elec-mpk-2026',
      title: 'Pemilihan Ketua Majelis Perwakilan Kelas (MPK) 2026/2027',
      description: 'Pemilihan langsung Ketua MPK sebagai lembaga legislatif murid pengawal aspirasi kelas.',
      bannerUrl: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=1200&auto=format&fit=crop&q=80',
      startDate: new Date(Date.now() - 18 * 3600 * 1000),
      endDate: new Date(Date.now() + 4 * 24 * 3600 * 1000),
      candidateType: 'INDIVIDUAL' as const,
      status: 'ACTIVE' as const,
      resultVisibility: 'PUBLIC' as const
    },
    {
      id: 'elec-pramuka-2026',
      title: 'Pemilihan Pradana Putra & Putri Gugus Depan Pramuka 2026/2027',
      description: 'Musyawarah Penegak untuk memilih Pradana Putra dan Pradana Putri Ambalan.',
      bannerUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&auto=format&fit=crop&q=80',
      startDate: new Date(Date.now() - 36 * 3600 * 1000),
      endDate: new Date(Date.now() + 2 * 24 * 3600 * 1000),
      candidateType: 'PAIRED' as const,
      status: 'ACTIVE' as const,
      resultVisibility: 'PUBLIC' as const
    },
    {
      id: 'elec-rohis-2026',
      title: 'Pemilihan Ketua Kerohanian Islam & Aksi Sosial (Rohis) 2026/2027',
      description: 'Pemilihan Ketua Rohis untuk memimpin kegiatan dakwah dan kajian keislaman ramah pelajar.',
      bannerUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&auto=format&fit=crop&q=80',
      startDate: new Date(Date.now() - 12 * 3600 * 1000),
      endDate: new Date(Date.now() + 5 * 24 * 3600 * 1000),
      candidateType: 'INDIVIDUAL' as const,
      status: 'ACTIVE' as const,
      resultVisibility: 'ADMIN_ONLY_UNTIL_CLOSED' as const
    },
    {
      id: 'elec-futsal-2026',
      title: 'Pemilihan Kapten & Manajer Tim Futsal Sekolah 2026',
      description: 'Pemilihan internal kepemimpinan skuad futsal sekolah jelang kompetisi piala bergilir antarsekolah.',
      bannerUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&auto=format&fit=crop&q=80',
      startDate: new Date(Date.now() + 5 * 24 * 3600 * 1000),
      endDate: new Date(Date.now() + 8 * 24 * 3600 * 1000),
      candidateType: 'PAIRED' as const,
      status: 'DRAFT' as const,
      resultVisibility: 'ADMIN_ONLY_UNTIL_CLOSED' as const
    },
    {
      id: 'elec-osis-2025',
      title: 'Arsip Pemilihan Ketua & Wakil Ketua OSIS Periode 2025/2026',
      description: 'Arsip rekapitulasi data pemilihan umum kepengurusan OSIS masa bakti 2025/2026 yang telah selesai.',
      bannerUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=80',
      startDate: new Date(Date.now() - 365 * 24 * 3600 * 1000),
      endDate: new Date(Date.now() - 362 * 24 * 3600 * 1000),
      candidateType: 'PAIRED' as const,
      status: 'CLOSED' as const,
      resultVisibility: 'PUBLIC' as const
    }
  ];

  for (const e of elections) {
    await prisma.election.upsert({
      where: { id: e.id },
      update: {
        title: e.title,
        description: e.description,
        bannerUrl: e.bannerUrl,
        startDate: e.startDate,
        endDate: e.endDate,
        candidateType: e.candidateType,
        status: e.status,
        resultVisibility: e.resultVisibility
      },
      create: {
        id: e.id,
        title: e.title,
        description: e.description,
        bannerUrl: e.bannerUrl,
        startDate: e.startDate,
        endDate: e.endDate,
        candidateType: e.candidateType,
        status: e.status,
        resultVisibility: e.resultVisibility
      }
    });
  }
  console.log(`✅ ${elections.length} agenda pemilihan berhasil di-upsert.`);

  // 4. Candidates Seeding
  const candidates = [
    // OSIS 2026
    {
      id: 'cand-01',
      electionId: 'elec-osis-2026',
      candidateNumber: 1,
      name: 'Fajar Nugraha',
      viceName: 'Raisa Amalia',
      photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
      vision: 'Mewujudkan kepengurusan yang aspiratif, berkarakter santun, dan adaptif.',
      mission: JSON.stringify(['Mengoptimalkan saluran aspirasi berbasis web responsif.', 'Menyelenggarakan festival seni, sains, dan olahraga.', 'Memperkuat solidaritas antar angkatan.']),
      workPrograms: JSON.stringify(['Pekan Kreativitas Terbuka', 'Layanan Digital E-Aspirasi', 'Gerakan Kampanye Hijau'])
    },
    {
      id: 'cand-02',
      electionId: 'elec-osis-2026',
      candidateNumber: 2,
      name: 'Dimas Aditya',
      viceName: 'Sarah Salsabila',
      photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
      vision: 'Menciptakan iklim yang inklusif, kolaboratif, dan berprestasi.',
      mission: JSON.stringify(['Memperbanyak ruang kolaborasi lintas komunitas.', 'Menjalin kemitraan alumni untuk bimbingan karier.', 'Mendorong program kantin sehat.']),
      workPrograms: JSON.stringify(['Turnamen Kolaborasi Antar Angkatan', 'Forum Tematik Kepemimpinan Muda', 'Program Mentorship Sahabat Sebaya'])
    },
    {
      id: 'cand-03',
      electionId: 'elec-osis-2026',
      candidateNumber: 3,
      name: 'Kevin Sanjaya',
      viceName: 'Amanda Putri',
      photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&auto=format&fit=crop&q=80',
      vision: 'Kepemimpinan berintegritas tinggi dan adaptif terhadap kemajuan IPTEK.',
      mission: JSON.stringify(['Mengembangkan literasi digital dan robotika.', 'Menggiatkan aksi bakti sosial berkala.', 'Meningkatkan transparansi program kerja.']),
      workPrograms: JSON.stringify(['Festival Coding & Robotika Terbuka', 'Program Peduli Kasih Sesama', 'Buletin Digital Informasi Terbuka'])
    },
    // MPK 2026
    {
      id: 'cand-mpk-01',
      electionId: 'elec-mpk-2026',
      candidateNumber: 1,
      name: 'Muhammad Rizky Pratama',
      viceName: null,
      photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
      vision: 'Mewujudkan MPK yang vokal, transparan, dan jembatan aspirasi nyata.',
      mission: JSON.stringify(['Membuka kanal digital aduan 24 jam.', 'Evaluasi terbuka program kerja OSIS tiap triwulan.', 'Sidang paripurna murid terbuka.']),
      workPrograms: JSON.stringify(['Audit Terbuka Program Murid', 'Podcast Suara Murid Aspiratif', 'Bilik Konsultasi Hak Pelajar'])
    },
    {
      id: 'cand-mpk-02',
      electionId: 'elec-mpk-2026',
      candidateNumber: 2,
      name: 'Nadia Safitri',
      viceName: null,
      photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
      vision: 'MPK yang inklusif, melindungi hak belajar seluruh murid.',
      mission: JSON.stringify(['Rapat dengar pendapat bulanan bersama ketua kelas.', 'Pelatihan kepemimpinan legislatif murid muda.', 'Harmonisasi aturan ketertiban murid.']),
      workPrograms: JSON.stringify(['Simulasi Parlemen Remaja Sekolah', 'Bilik Pengaduan Anti-Bullying', 'Buletin Legislasi Murid'])
    },
    {
      id: 'cand-mpk-03',
      electionId: 'elec-mpk-2026',
      candidateNumber: 3,
      name: 'Farhan Mahendra',
      viceName: null,
      photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=500&auto=format&fit=crop&q=80',
      vision: 'MPK responsif dan mitra kritis demi kemajuan fasilitas belajar.',
      mission: JSON.stringify(['Mediasi cepat permasalahan antarkelas.', 'Pengawasan alokasi anggaran kesiswaan.', 'Penyusunan standar kenyamanan ruang belajar.']),
      workPrograms: JSON.stringify(['Aplikasi Web E-Hearing Murid', 'Forum Duta Aspirasi Kelas', 'Survei Kepuasan Fasilitas'])
    },
    // Pramuka 2026
    {
      id: 'cand-pra-01',
      electionId: 'elec-pramuka-2026',
      candidateNumber: 1,
      name: 'Bayu Wicaksono',
      viceName: 'Citra Kirana',
      photoUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80',
      vision: 'Pramuka Penegak yang tanggap bencana dan berwawasan alam.',
      mission: JSON.stringify(['Revitalisasi latihan kepramukaan alam bebas.', 'Aksi nyata bakti sosial peduli kelestarian lingkungan.', 'Mempererat kemitraan dengan SAR daerah.']),
      workPrograms: JSON.stringify(['Kemah Bakti Lingkungan Terpadu', 'Kursus Mahir Penegak', 'Posko Siaga Bencana'])
    },
    {
      id: 'cand-pra-02',
      electionId: 'elec-pramuka-2026',
      candidateNumber: 2,
      name: 'Gilang Ramadhan',
      viceName: 'Tiara Andini',
      photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=80',
      vision: 'Ambalan yang berkarakter satria dan mandiri.',
      mission: JSON.stringify(['Pengembangan scouting skills GIS.', 'Pembentukan koperasi mandiri ambalan.', 'Peningkatan persahabatan antar gugus depan.']),
      workPrograms: JSON.stringify(['Rally Penegak Lintas Alam', 'Unit Entrepreneur Penegak', 'Jambore Mini Sahabat Pramuka'])
    },
    // Rohis 2026
    {
      id: 'cand-roh-01',
      electionId: 'elec-rohis-2026',
      candidateNumber: 1,
      name: 'Ahmad Fauzi',
      viceName: null,
      photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=80',
      vision: 'Membangun generasi muda yang berakhlak karimah dan cerdas spiritual.',
      mission: JSON.stringify(['Kajian keislaman tematik interaktif.', 'Bimbingan tahsin dan tahfidz Al-Qur’an intensif.', 'Memperkuat toleransi di lingkungan sekolah.']),
      workPrograms: JSON.stringify(['Tabligh Akbar Remaja Inspiratif', 'Gerakan Sedekah Jumat Berkah', 'Klinik Belajar Membaca Al-Qur’an'])
    },
    {
      id: 'cand-roh-02',
      electionId: 'elec-rohis-2026',
      candidateNumber: 2,
      name: 'Syifa Nurul Izzah',
      viceName: null,
      photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80',
      vision: 'Rohis yang bersahabat dan aktif menabur kepedulian sosial.',
      mission: JSON.stringify(['Penguatan kajian keputrian muslimah.', 'Aksi tanggap sosial bagi kaum dhuafa.', 'Peningkatan literasi peradaban Islam.']),
      workPrograms: JSON.stringify(['Festival Seni Nasyid & Kaligrafi', 'Dapur Berkah Santunan Yatim', 'Forum Diskusi Remaja Muslimah'])
    },
    {
      id: 'cand-roh-03',
      electionId: 'elec-rohis-2026',
      candidateNumber: 3,
      name: 'Zaky Al-Farisi',
      viceName: null,
      photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80',
      vision: 'Menjadikan masjid sekolah sebagai sentra ilmu dan adab luhur.',
      mission: JSON.stringify(['Pengelolaan sarana ibadah sekolah nyaman.', 'Pelatihan kepemimpinan organisasi Islam sekolah.', 'Pemberdayaan media konten dakwah digital.']),
      workPrograms: JSON.stringify(['Studio Konten Dakwah Digital', 'Latihan Dasar Kepemimpinan Rohis', 'Gerakan Masjid Nyaman & Bersih'])
    }
  ];

  for (const c of candidates) {
    await prisma.candidate.upsert({
      where: { id: c.id },
      update: {
        candidateNumber: c.candidateNumber,
        name: c.name,
        viceName: c.viceName,
        photoUrl: c.photoUrl,
        vision: c.vision,
        mission: c.mission,
        workPrograms: c.workPrograms
      },
      create: {
        id: c.id,
        electionId: c.electionId,
        candidateNumber: c.candidateNumber,
        name: c.name,
        viceName: c.viceName,
        photoUrl: c.photoUrl,
        vision: c.vision,
        mission: c.mission,
        workPrograms: c.workPrograms
      }
    });
  }
  console.log(`✅ ${candidates.length} kandidat berhasil di-upsert.`);

  // 5. DPT / Voter Eligibilities Seeding
  const eligibilities = [
    // OSIS 2026 DPT (20 Pemilih)
    { id: 'elig-01', electionId: 'elec-osis-2026', userId: 'user-admin-1', hasVoted: false, votedAt: null },
    { id: 'elig-02', electionId: 'elec-osis-2026', userId: 'user-admin-2', hasVoted: false, votedAt: null },
    { id: 'elig-03', electionId: 'elec-osis-2026', userId: 'user-murid-1', hasVoted: false, votedAt: null },
    { id: 'elig-04', electionId: 'elec-osis-2026', userId: 'user-murid-2', hasVoted: true, votedAt: new Date(Date.now() - 4 * 3600 * 1000) },
    { id: 'elig-05', electionId: 'elec-osis-2026', userId: 'user-murid-3', hasVoted: true, votedAt: new Date(Date.now() - 3 * 3600 * 1000) },
    { id: 'elig-06', electionId: 'elec-osis-2026', userId: 'user-murid-4', hasVoted: true, votedAt: new Date(Date.now() - 2 * 3600 * 1000) },
    { id: 'elig-07', electionId: 'elec-osis-2026', userId: 'user-murid-5', hasVoted: true, votedAt: new Date(Date.now() - 2 * 3600 * 1000) },
    { id: 'elig-08', electionId: 'elec-osis-2026', userId: 'user-murid-6', hasVoted: false, votedAt: null },
    { id: 'elig-09', electionId: 'elec-osis-2026', userId: 'user-murid-7', hasVoted: true, votedAt: new Date(Date.now() - 5 * 3600 * 1000) },
    { id: 'elig-10', electionId: 'elec-osis-2026', userId: 'user-murid-8', hasVoted: false, votedAt: null },
    { id: 'elig-11', electionId: 'elec-osis-2026', userId: 'user-murid-9', hasVoted: true, votedAt: new Date(Date.now() - 1 * 3600 * 1000) },
    { id: 'elig-12', electionId: 'elec-osis-2026', userId: 'user-murid-10', hasVoted: true, votedAt: new Date(Date.now() - 6 * 3600 * 1000) },
    { id: 'elig-13', electionId: 'elec-osis-2026', userId: 'user-murid-11', hasVoted: false, votedAt: null },
    { id: 'elig-14', electionId: 'elec-osis-2026', userId: 'user-murid-12', hasVoted: true, votedAt: new Date(Date.now() - 7 * 3600 * 1000) },
    { id: 'elig-15', electionId: 'elec-osis-2026', userId: 'user-guru-1', hasVoted: true, votedAt: new Date(Date.now() - 8 * 3600 * 1000) },
    { id: 'elig-16', electionId: 'elec-osis-2026', userId: 'user-guru-2', hasVoted: false, votedAt: null },
    { id: 'elig-17', electionId: 'elec-osis-2026', userId: 'user-guru-3', hasVoted: true, votedAt: new Date(Date.now() - 9 * 3600 * 1000) },
    { id: 'elig-18', electionId: 'elec-osis-2026', userId: 'user-guru-4', hasVoted: false, votedAt: null },
    { id: 'elig-19', electionId: 'elec-osis-2026', userId: 'user-staf-1', hasVoted: true, votedAt: new Date(Date.now() - 1 * 3600 * 1000) },
    { id: 'elig-20', electionId: 'elec-osis-2026', userId: 'user-staf-2', hasVoted: false, votedAt: null },

    // MPK 2026 DPT
    { id: 'elig-mpk-01', electionId: 'elec-mpk-2026', userId: 'user-admin-1', hasVoted: false, votedAt: null },
    { id: 'elig-mpk-02', electionId: 'elec-mpk-2026', userId: 'user-murid-1', hasVoted: true, votedAt: new Date(Date.now() - 2 * 3600 * 1000) },
    { id: 'elig-mpk-03', electionId: 'elec-mpk-2026', userId: 'user-murid-2', hasVoted: true, votedAt: new Date(Date.now() - 2 * 3600 * 1000) },
    { id: 'elig-mpk-04', electionId: 'elec-mpk-2026', userId: 'user-murid-5', hasVoted: true, votedAt: new Date(Date.now() - 3 * 3600 * 1000) },
    { id: 'elig-mpk-05', electionId: 'elec-mpk-2026', userId: 'user-murid-6', hasVoted: true, votedAt: new Date(Date.now() - 4 * 3600 * 1000) },
    { id: 'elig-mpk-06', electionId: 'elec-mpk-2026', userId: 'user-murid-7', hasVoted: false, votedAt: null },
    { id: 'elig-mpk-07', electionId: 'elec-mpk-2026', userId: 'user-murid-8', hasVoted: true, votedAt: new Date(Date.now() - 1 * 3600 * 1000) },

    // Pramuka 2026 DPT
    { id: 'elig-pra-01', electionId: 'elec-pramuka-2026', userId: 'user-admin-1', hasVoted: false, votedAt: null },
    { id: 'elig-pra-02', electionId: 'elec-pramuka-2026', userId: 'user-murid-3', hasVoted: true, votedAt: new Date(Date.now() - 8 * 3600 * 1000) },
    { id: 'elig-pra-03', electionId: 'elec-pramuka-2026', userId: 'user-murid-4', hasVoted: true, votedAt: new Date(Date.now() - 7 * 3600 * 1000) },
    { id: 'elig-pra-04', electionId: 'elec-pramuka-2026', userId: 'user-murid-7', hasVoted: true, votedAt: new Date(Date.now() - 6 * 3600 * 1000) },

    // Rohis 2026 DPT
    { id: 'elig-roh-01', electionId: 'elec-rohis-2026', userId: 'user-admin-1', hasVoted: false, votedAt: null },
    { id: 'elig-roh-02', electionId: 'elec-rohis-2026', userId: 'user-murid-5', hasVoted: true, votedAt: new Date(Date.now() - 5 * 3600 * 1000) },
    { id: 'elig-roh-03', electionId: 'elec-rohis-2026', userId: 'user-murid-6', hasVoted: true, votedAt: new Date(Date.now() - 4 * 3600 * 1000) }
  ];

  // Token pencoblosan (numerik, 6 digit — sama seperti PrismaEligibilityAdapter; huruf sempat
  // dicoba tapi menimbulkan ambiguitas baca). Cuma dipakai saat baris DPT BARU dibuat (`create`);
  // upsert yang sudah ada tidak menyentuh token yang sudah ada supaya token tercetak di kartu
  // fisik tidak berubah tiap seed dijalankan ulang.
  const existingTokens = await prisma.voterEligibility.findMany({
    where: { token: { not: null } },
    select: { token: true }
  });
  const usedTokens = new Set(existingTokens.map((row) => row.token as string));

  function generateUniqueSeedToken(): string {
    for (let attempt = 0; attempt < 100; attempt++) {
      const candidate = Math.floor(Math.random() * 1000000).toString().padStart(6, '0');
      if (!usedTokens.has(candidate)) {
        usedTokens.add(candidate);
        return candidate;
      }
    }
    throw new Error('Gagal membuat token seed unik — kombinasi 6 digit hampir habis.');
  }

  for (const elig of eligibilities) {
    await prisma.voterEligibility.upsert({
      where: { id: elig.id },
      update: {
        hasVoted: elig.hasVoted,
        votedAt: elig.votedAt
      },
      create: {
        id: elig.id,
        electionId: elig.electionId,
        userId: elig.userId,
        token: generateUniqueSeedToken(),
        hasVoted: elig.hasVoted,
        votedAt: elig.votedAt
      }
    });
  }
  console.log(`✅ ${eligibilities.length} DPT berhasil di-upsert.`);

  // 6. Anonymous Ballots (LUBER - Zero userId!)
  const ballots = [
    // OSIS 2026 (11 Suara Sah)
    { id: 'ballot-os-01', electionId: 'elec-osis-2026', candidateId: 'cand-01', ballotHash: 'VOTE-7F8A1B2C3D4E5F60718293A4', votedAt: new Date(Date.now() - 4 * 3600 * 1000) },
    { id: 'ballot-os-02', electionId: 'elec-osis-2026', candidateId: 'cand-02', ballotHash: 'VOTE-9C0D1E2F3A4B5C6D7E8F9012', votedAt: new Date(Date.now() - 3 * 3600 * 1000) },
    { id: 'ballot-os-03', electionId: 'elec-osis-2026', candidateId: 'cand-02', ballotHash: 'VOTE-3B4C5D6E7F8A9B0C1D2E3F45', votedAt: new Date(Date.now() - 2 * 3600 * 1000) },
    { id: 'ballot-os-04', electionId: 'elec-osis-2026', candidateId: 'cand-01', ballotHash: 'VOTE-1A2B3C4D5E6F708192A3B4C5', votedAt: new Date(Date.now() - 2 * 3600 * 1000) },
    { id: 'ballot-os-05', electionId: 'elec-osis-2026', candidateId: 'cand-03', ballotHash: 'VOTE-5D6E7F8091A2B3C4D5E6F708', votedAt: new Date(Date.now() - 5 * 3600 * 1000) },
    { id: 'ballot-os-06', electionId: 'elec-osis-2026', candidateId: 'cand-02', ballotHash: 'VOTE-8E9F0A1B2C3D4E5F60718293', votedAt: new Date(Date.now() - 1 * 3600 * 1000) },
    { id: 'ballot-os-07', electionId: 'elec-osis-2026', candidateId: 'cand-01', ballotHash: 'VOTE-4A5B6C7D8E9F0A1B2C3D4E5F', votedAt: new Date(Date.now() - 6 * 3600 * 1000) },
    { id: 'ballot-os-08', electionId: 'elec-osis-2026', candidateId: 'cand-03', ballotHash: 'VOTE-6B7C8D9E0F1A2B3C4D5E6F70', votedAt: new Date(Date.now() - 7 * 3600 * 1000) },
    { id: 'ballot-os-09', electionId: 'elec-osis-2026', candidateId: 'cand-02', ballotHash: 'VOTE-2C3D4E5F60718293A4B5C6D7', votedAt: new Date(Date.now() - 8 * 3600 * 1000) },
    { id: 'ballot-os-10', electionId: 'elec-osis-2026', candidateId: 'cand-01', ballotHash: 'VOTE-9D0E1F2A3B4C5D6E7F8091A2', votedAt: new Date(Date.now() - 9 * 3600 * 1000) },
    { id: 'ballot-os-11', electionId: 'elec-osis-2026', candidateId: 'cand-02', ballotHash: 'VOTE-3E4F5A6B7C8D9E0F1A2B3C4D', votedAt: new Date(Date.now() - 1 * 3600 * 1000) },
    // MPK 2026 (5 Suara Sah)
    { id: 'ballot-mpk-01', electionId: 'elec-mpk-2026', candidateId: 'cand-mpk-01', ballotHash: 'VOTE-A1B2C3D4E5F6789012345678', votedAt: new Date(Date.now() - 2 * 3600 * 1000) },
    { id: 'ballot-mpk-02', electionId: 'elec-mpk-2026', candidateId: 'cand-mpk-02', ballotHash: 'VOTE-B2C3D4E5F67890123456789A', votedAt: new Date(Date.now() - 2 * 3600 * 1000) },
    { id: 'ballot-mpk-03', electionId: 'elec-mpk-2026', candidateId: 'cand-mpk-01', ballotHash: 'VOTE-C3D4E5F67890123456789AB1', votedAt: new Date(Date.now() - 3 * 3600 * 1000) },
    { id: 'ballot-mpk-04', electionId: 'elec-mpk-2026', candidateId: 'cand-mpk-02', ballotHash: 'VOTE-D4E5F67890123456789AB1C2', votedAt: new Date(Date.now() - 4 * 3600 * 1000) },
    { id: 'ballot-mpk-05', electionId: 'elec-mpk-2026', candidateId: 'cand-mpk-03', ballotHash: 'VOTE-E5F67890123456789AB1C2D3', votedAt: new Date(Date.now() - 1 * 3600 * 1000) },
    // Pramuka 2026 (3 Suara Sah)
    { id: 'ballot-pra-01', electionId: 'elec-pramuka-2026', candidateId: 'cand-pra-01', ballotHash: 'VOTE-AA11BB22CC33DD44EE55FF66', votedAt: new Date(Date.now() - 8 * 3600 * 1000) },
    { id: 'ballot-pra-02', electionId: 'elec-pramuka-2026', candidateId: 'cand-pra-02', ballotHash: 'VOTE-BB22CC33DD44EE55FF66AA11', votedAt: new Date(Date.now() - 7 * 3600 * 1000) },
    { id: 'ballot-pra-03', electionId: 'elec-pramuka-2026', candidateId: 'cand-pra-01', ballotHash: 'VOTE-CC33DD44EE55FF66AA11BB22', votedAt: new Date(Date.now() - 6 * 3600 * 1000) },
    // Rohis 2026 (2 Suara Sah)
    { id: 'ballot-roh-01', electionId: 'elec-rohis-2026', candidateId: 'cand-roh-01', ballotHash: 'VOTE-99887766554433221100FFEE', votedAt: new Date(Date.now() - 5 * 3600 * 1000) },
    { id: 'ballot-roh-02', electionId: 'elec-rohis-2026', candidateId: 'cand-roh-02', ballotHash: 'VOTE-887766554433221100FFEEDD', votedAt: new Date(Date.now() - 4 * 3600 * 1000) }
  ];

  for (const b of ballots) {
    await prisma.voteBallot.upsert({
      where: { ballotHash: b.ballotHash },
      update: {
        candidateId: b.candidateId,
        votedAt: b.votedAt
      },
      create: {
        id: b.id,
        electionId: b.electionId,
        candidateId: b.candidateId,
        ballotHash: b.ballotHash,
        votedAt: b.votedAt
      }
    });
  }
  console.log(`✅ ${ballots.length} surat suara LUBER anonim berhasil di-upsert.`);

  // 7. Audit Logs Seeding
  const logs = [
    {
      id: 'log-01',
      userId: 'user-admin-1',
      action: 'ELECTION_CREATED',
      details: { electionId: 'elec-osis-2026', title: 'Pemilihan Ketua & Wakil Ketua OSIS Periode 2026/2027' },
      ipAddress: '127.0.0.1',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000)
    },
    {
      id: 'log-02',
      userId: 'user-admin-1',
      action: 'ELECTION_CREATED',
      details: { electionId: 'elec-mpk-2026', title: 'Pemilihan Ketua Majelis Perwakilan Kelas (MPK) 2026/2027' },
      ipAddress: '127.0.0.1',
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
      createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000)
    },
    {
      id: 'log-03',
      userId: 'user-admin-1',
      action: 'VOTE_CAST',
      details: { electionId: 'elec-osis-2026', status: 'SUCCESS' },
      ipAddress: '192.168.1.102',
      userAgent: 'Mobile Safari/604.1',
      createdAt: new Date(Date.now() - 4 * 3600 * 1000)
    }
  ];

  for (const l of logs) {
    await prisma.auditLog.upsert({
      where: { id: l.id },
      update: {
        action: l.action,
        details: l.details,
        ipAddress: l.ipAddress,
        userAgent: l.userAgent
      },
      create: {
        id: l.id,
        userId: l.userId,
        action: l.action,
        details: l.details,
        ipAddress: l.ipAddress,
        userAgent: l.userAgent,
        createdAt: l.createdAt
      }
    });
  }
  console.log(`✅ ${logs.length} audit log awal berhasil di-upsert.`);

  console.log('🎉 Seeding database selesai secara idempoten!');
}

main()
  .catch((e) => {
    console.error('❌ Error during database seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    await pool.end();
  });
