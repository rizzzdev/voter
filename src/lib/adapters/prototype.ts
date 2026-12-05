import type { AppAdapters } from './types';
import type {
  UserEntity,
  ElectionEntity,
  CandidateEntity,
  VoterEligibilityEntity,
  AuditLogEntity,
  VoteBallotEntity,
  BallotReceipt
} from '$lib/modules';
import { InMemoryUserAdapter } from './user';
import { InMemoryAuthAdapter } from './auth';
import { InMemoryElectionAdapter } from './election';
import { InMemoryCandidateAdapter } from './candidate';
import { InMemoryEligibilityAdapter } from './eligibility';
import { InMemoryBallotAdapter } from './ballot';
import { InMemoryAuditLogAdapter } from './audit-log';
import { InMemoryFileStorageAdapter } from './storage';
import { MockTaskLifecycleAdapter } from './tasks';
import { MockReportAdapter } from './report';
import { InMemoryDebateQuestionCategoryAdapter, InMemoryDebateQuestionAdapter } from './debate-question';
import { InMemoryTimerAdapter } from './debate-timer';
import { InMemoryWaBlastAdapter } from './wa-blast';

// ==========================================
// SEED DATA FOR IN-MEMORY PROTOTYPE
// 30 Users, 6 Elections (4 Active), 15 Candidates
// ==========================================

const INITIAL_USERS: UserEntity[] = [
  // --- Panitia / Administrator ---
  {
    id: 'user-admin-1',
    username: 'admin',
    passwordHash: 'Admin123!',
    fullName: 'Fauzan Akbar, S.Pd',
    userType: 'STAFF',
    group: 'Panitia Inti KPU',
    role: 'ADMIN',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 15 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 15 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: null,
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-admin-2',
    username: 'admin.sekretariat',
    passwordHash: 'Admin123!',
    fullName: 'Lestari Anggraini, S.Kom',
    userType: 'STAFF',
    group: 'Sekretariat KPU',
    role: 'ADMIN',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 14 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 14 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },

  // --- Murid / Students (Kelas X, XI, XII) ---
  {
    id: 'user-murid-1',
    username: 'murid.arief',
    passwordHash: 'Murid123!',
    fullName: 'Arief Pratama',
    userType: 'STUDENT',
    group: 'XII MIPA 1',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 10 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-2',
    username: 'murid.dinda',
    passwordHash: 'Murid123!',
    fullName: 'Dinda Lestari',
    userType: 'STUDENT',
    group: 'XII MIPA 1',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 10 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-3',
    username: 'murid.bima',
    passwordHash: 'Murid123!',
    fullName: 'Bima Arya Wibowo',
    userType: 'STUDENT',
    group: 'XII MIPA 2',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 10 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-4',
    username: 'murid.cantika',
    passwordHash: 'Murid123!',
    fullName: 'Cantika Putri Utami',
    userType: 'STUDENT',
    group: 'XII IPS 1',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 10 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-5',
    username: 'murid.fatur',
    passwordHash: 'Murid123!',
    fullName: 'Fathurrahman Al-Ghifari',
    userType: 'STUDENT',
    group: 'XII IPS 2',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 10 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-6',
    username: 'murid.zahra',
    passwordHash: 'Murid123!',
    fullName: 'Zahra Salsabila',
    userType: 'STUDENT',
    group: 'XI MIPA 1',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 9 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 9 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-7',
    username: 'murid.rehan',
    passwordHash: 'Murid123!',
    fullName: 'Reyhan Saputra',
    userType: 'STUDENT',
    group: 'XI MIPA 2',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 9 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 9 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-8',
    username: 'murid.tiara',
    passwordHash: 'Murid123!',
    fullName: 'Tiara Maharani',
    userType: 'STUDENT',
    group: 'XI IPS 1',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 9 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 9 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-9',
    username: 'murid.rendy',
    passwordHash: 'Murid123!',
    fullName: 'Rendy Oktavian',
    userType: 'STUDENT',
    group: 'XI IPS 2',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 9 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 9 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-10',
    username: 'murid.annisa',
    passwordHash: 'Murid123!',
    fullName: 'Annisa Maulida',
    userType: 'STUDENT',
    group: 'X-1',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-11',
    username: 'murid.bagas',
    passwordHash: 'Murid123!',
    fullName: 'Bagas Priyanto',
    userType: 'STUDENT',
    group: 'X-2',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-12',
    username: 'murid.clara',
    passwordHash: 'Murid123!',
    fullName: 'Clara Angelica',
    userType: 'STUDENT',
    group: 'X-3',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-13',
    username: 'murid.dicky',
    passwordHash: 'Murid123!',
    fullName: 'Dicky Wahyudi',
    userType: 'STUDENT',
    group: 'X-4',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-14',
    username: 'murid.elisa',
    passwordHash: 'Murid123!',
    fullName: 'Elisa Novita',
    userType: 'STUDENT',
    group: 'X-5',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-15',
    username: 'murid.fachri',
    passwordHash: 'Murid123!',
    fullName: 'Fachri Alamsyah',
    userType: 'STUDENT',
    group: 'XI MIPA 3',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-16',
    username: 'murid.gina',
    passwordHash: 'Murid123!',
    fullName: 'Gina Fitriyani',
    userType: 'STUDENT',
    group: 'XI IPS 3',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-17',
    username: 'murid.hafidz',
    passwordHash: 'Murid123!',
    fullName: 'Hafidz Nugroho',
    userType: 'STUDENT',
    group: 'XII MIPA 3',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-18',
    username: 'murid.intan',
    passwordHash: 'Murid123!',
    fullName: 'Intan Permatasari',
    userType: 'STUDENT',
    group: 'XII IPS 3',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-19',
    username: 'murid.johan',
    passwordHash: 'Murid123!',
    fullName: 'Johan Christian',
    userType: 'STUDENT',
    group: 'X-6',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-murid-20',
    username: 'murid.keisha',
    passwordHash: 'Murid123!',
    fullName: 'Keisha Putri Azzahra',
    userType: 'STUDENT',
    group: 'XI MIPA 1',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },

  // --- Guru / Teachers ---
  {
    id: 'user-guru-1',
    username: 'guru.budi',
    passwordHash: 'Guru123!',
    fullName: 'Drs. Budi Santoso, M.Pd',
    userType: 'TEACHER',
    group: 'Guru MIPA',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-guru-2',
    username: 'guru.hartono',
    passwordHash: 'Guru123!',
    fullName: 'Dra. Sri Hartono, M.Hum',
    userType: 'TEACHER',
    group: 'Guru Bahasa & Seni',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-guru-3',
    username: 'guru.wijaya',
    passwordHash: 'Guru123!',
    fullName: 'Rahmat Wijaya, S.Pd',
    userType: 'TEACHER',
    group: 'Guru Olahraga & Kesehatan',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-guru-4',
    username: 'guru.endang',
    passwordHash: 'Guru123!',
    fullName: 'Endang Sulastri, S.Kom',
    userType: 'TEACHER',
    group: 'Guru Informatika',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-guru-5',
    username: 'guru.dewi',
    passwordHash: 'Guru123!',
    fullName: 'Dewi Anggraini, S.Psi',
    userType: 'TEACHER',
    group: 'Guru Bimbingan Konseling',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },

  // --- Staf / Staff ---
  {
    id: 'user-staf-1',
    username: 'staf.siti',
    passwordHash: 'Staf123!',
    fullName: 'Siti Rahmawati, S.E.',
    userType: 'STAFF',
    group: 'Tata Usaha',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-staf-2',
    username: 'staf.agus',
    passwordHash: 'Staf123!',
    fullName: 'Agus Supriyadi, A.Md',
    userType: 'STAFF',
    group: 'Laboratorium & IT',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'user-staf-3',
    username: 'staf.nurul',
    passwordHash: 'Staf123!',
    fullName: 'Nurul Hidayah, S.I.Pust',
    userType: 'STAFF',
    group: 'Perpustakaan',
    role: 'VOTER',
    status: 'ACTIVE',
    mustChangePassword: false,
    phone: null,
    createdAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 12 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  }
];

const INITIAL_ELECTIONS: ElectionEntity[] = [
  // --- 4 PEMILIHAN AKTIF (ACTIVE) ---
  {
    id: 'elec-osis-2026',
    title: 'Pemilihan Ketua & Wakil Ketua OSIS Periode 2026/2027',
    description:
      'Pemilihan umum tahunan kepengurusan OSIS SMA Negeri 1 untuk periode masa bakti 2026/2027. Salurkan hak suara Anda dengan jujur, adil, dan bertanggung jawab demi kemajuan bersama.',
    bannerUrl: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?w=1200&auto=format&fit=crop&q=80',
    startDate: new Date(Date.now() - 24 * 3600 * 1000),
    endDate: new Date(Date.now() + 3 * 24 * 3600 * 1000),
    candidateType: 'PAIRED',
    status: 'ACTIVE',
    resultVisibility: 'PUBLIC',
    waBlastTemplate: null,
    isFeatured: true,
    createdAt: new Date(Date.now() - 10 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'elec-mpk-2026',
    title: 'Pemilihan Ketua Majelis Perwakilan Kelas (MPK) 2026/2027',
    description:
      'Pemilihan langsung Ketua MPK sebagai lembaga legislatif murid pengawal aspirasi kelas dan penjamin akuntabilitas program OSIS SMA Negeri 1.',
    bannerUrl: 'https://images.unsplash.com/photo-1577495508048-b635879837f1?w=1200&auto=format&fit=crop&q=80',
    startDate: new Date(Date.now() - 18 * 3600 * 1000),
    endDate: new Date(Date.now() + 4 * 24 * 3600 * 1000),
    candidateType: 'INDIVIDUAL',
    status: 'ACTIVE',
    resultVisibility: 'PUBLIC',
    waBlastTemplate: null,
    isFeatured: false,
    createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 18 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'elec-pramuka-2026',
    title: 'Pemilihan Pradana Putra & Putri Gugus Depan Pramuka 2026/2027',
    description:
      'Musyawarah Penegak untuk memilih Pradana Putra dan Pradana Putri Ambalan yang berjiwa Dasadarma, tangguh, serta siap mengabdi pada masyarakat.',
    bannerUrl: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?w=1200&auto=format&fit=crop&q=80',
    startDate: new Date(Date.now() - 36 * 3600 * 1000),
    endDate: new Date(Date.now() + 2 * 24 * 3600 * 1000),
    candidateType: 'PAIRED',
    status: 'ACTIVE',
    resultVisibility: 'PUBLIC',
    waBlastTemplate: null,
    isFeatured: false,
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 36 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'elec-rohis-2026',
    title: 'Pemilihan Ketua Kerohanian Islam & Aksi Sosial (Rohis) 2026/2027',
    description:
      'Pemilihan Ketua Rohis untuk memimpin kegiatan dakwah, kajian keislaman ramah pelajar, pembinaan akhlak mulia, dan gerakan bakti sosial kemanusiaan.',
    bannerUrl: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&auto=format&fit=crop&q=80',
    startDate: new Date(Date.now() - 12 * 3600 * 1000),
    endDate: new Date(Date.now() + 5 * 24 * 3600 * 1000),
    candidateType: 'INDIVIDUAL',
    status: 'ACTIVE',
    resultVisibility: 'ADMIN_ONLY_UNTIL_CLOSED',
    waBlastTemplate: null,
    isFeatured: false,
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 12 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },

  // --- PEMILIHAN DRAFT (PERSIAPAN) ---
  {
    id: 'elec-futsal-2026',
    title: 'Pemilihan Kapten & Manajer Tim Futsal Sekolah 2026',
    description: 'Pemilihan internal kepemimpinan skuad futsal sekolah jelang kompetisi piala bergilir antarsekolah.',
    bannerUrl: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1200&auto=format&fit=crop&q=80',
    startDate: new Date(Date.now() + 5 * 24 * 3600 * 1000),
    endDate: new Date(Date.now() + 8 * 24 * 3600 * 1000),
    candidateType: 'PAIRED',
    status: 'DRAFT',
    resultVisibility: 'ADMIN_ONLY_UNTIL_CLOSED',
    waBlastTemplate: null,
    isFeatured: false,
    createdAt: new Date(Date.now() - 2 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 2 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },

  // --- PEMILIHAN CLOSED (ARSIP HASIL) ---
  {
    id: 'elec-osis-2025',
    title: 'Arsip Pemilihan Ketua & Wakil Ketua OSIS Periode 2025/2026',
    description: 'Arsip rekapitulasi data pemilihan umum kepengurusan OSIS masa bakti 2025/2026 yang telah selesai.',
    bannerUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&auto=format&fit=crop&q=80',
    startDate: new Date(Date.now() - 365 * 24 * 3600 * 1000),
    endDate: new Date(Date.now() - 362 * 24 * 3600 * 1000),
    candidateType: 'PAIRED',
    status: 'CLOSED',
    resultVisibility: 'PUBLIC',
    waBlastTemplate: null,
    isFeatured: false,
    createdAt: new Date(Date.now() - 370 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 362 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  }
];

const INITIAL_CANDIDATES: CandidateEntity[] = [
  // === PEMILIHAN 1: OSIS 2026 (PAIRED) ===
  {
    id: 'cand-01',
    electionId: 'elec-osis-2026',
    candidateType: 'PAIRED',
    candidateNumber: 1,
    name: 'Fajar Nugraha',
    viceName: 'Raisa Amalia',
    photoUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&auto=format&fit=crop&q=80',
    bannerOrientation: 'landscape',
    vision: 'Mewujudkan kepengurusan yang aspiratif, berkarakter santun, dan adaptif terhadap transformasi modern.',
    mission: [
      'Mengoptimalkan saluran aspirasi berbasis web responsif.',
      'Menyelenggarakan festival seni, sains, dan olahraga terintegrasi.',
      'Memperkuat kedisiplinan dan solidaritas antar angkatan.'
    ],
    workPrograms: [
      'Pekan Kreativitas Terbuka',
      'Layanan Digital E-Aspirasi',
      'Gerakan Kampanye Hijau Peduli Lingkungan'
    ],
    createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'cand-02',
    electionId: 'elec-osis-2026',
    candidateType: 'PAIRED',
    candidateNumber: 2,
    name: 'Dimas Aditya',
    viceName: 'Sarah Salsabila',
    photoUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&auto=format&fit=crop&q=80',
    bannerOrientation: 'landscape',
    vision: 'Menciptakan iklim yang inklusif, kolaboratif, dan berprestasi di tingkat regional maupun nasional.',
    mission: [
      'Memperbanyak ruang kolaborasi lintas komunitas dan ekstrakurikuler.',
      'Menjalin kemitraan alumni untuk bimbingan karier & beasiswa universitas.',
      'Mendorong program kantin sehat dan ramah lingkungan.'
    ],
    workPrograms: [
      'Turnamen Kolaborasi Antar Angkatan',
      'Forum Tematik Kepemimpinan Muda',
      'Program Mentorship Sahabat Sebaya'
    ],
    createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'cand-03',
    electionId: 'elec-osis-2026',
    candidateType: 'PAIRED',
    candidateNumber: 3,
    name: 'Kevin Sanjaya',
    viceName: 'Amanda Putri',
    photoUrl: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=600&auto=format&fit=crop&q=80',
    bannerOrientation: 'landscape',
    vision: 'Kepemimpinan berintegritas tinggi, adaptif terhadap kemajuan IPTEK, dan aktif menyuarakan kepedulian sosial.',
    mission: [
      'Mengembangkan literasi digital, AI, dan robotika terapan.',
      'Menggiatkan aksi bakti sosial peduli lingkungan berkala.',
      'Meningkatkan transparansi program kerja dan pelaporan terbuka.'
    ],
    workPrograms: [
      'Festival Coding & Robotika Terbuka',
      'Program Peduli Kasih Sesama',
      'Buletin Digital Informasi Terbuka'
    ],
    createdAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 8 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },

  // === PEMILIHAN 2: MPK 2026 (INDIVIDUAL) ===
  {
    id: 'cand-mpk-01',
    electionId: 'elec-mpk-2026',
    candidateType: 'INDIVIDUAL',
    candidateNumber: 1,
    name: 'Muhammad Rizky Pratama',
    viceName: null,
    photoUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=500&auto=format&fit=crop&q=80',
    bannerOrientation: 'portrait',
    vision: 'Mewujudkan MPK yang vokal, transparan, dan menjadi jembatan aspirasi nyata bagi seluruh murid ke pihak sekolah.',
    mission: [
      'Membuka kanal digital aduan & aspirasi 24 jam responsif.',
      'Evaluasi terbuka program kerja OSIS tiap triwulan.',
      'Menyelenggarakan sidang paripurna murid terbuka berkala.'
    ],
    workPrograms: [
      'Audit Terbuka Program Kerja Murid',
      'Podcast Suara Murid Aspiratif',
      'Bilik Konsultasi Hak Pelajar'
    ],
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'cand-mpk-02',
    electionId: 'elec-mpk-2026',
    candidateType: 'INDIVIDUAL',
    candidateNumber: 2,
    name: 'Nadia Safitri',
    viceName: null,
    photoUrl: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=500&auto=format&fit=crop&q=80',
    bannerOrientation: 'portrait',
    vision: 'MPK yang inklusif, melindungi hak belajar seluruh murid, dan memperkuat musyawarah kelas yang bermartabat.',
    mission: [
      'Rapat dengar pendapat bulanan bersama seluruh ketua kelas.',
      'Pelatihan kepemimpinan dan etika legislatif murid muda.',
      'Harmonisasi aturan ketertiban murid yang mendidik dan adil.'
    ],
    workPrograms: [
      'Simulasi Parlemen Remaja Sekolah',
      'Bilik Pengaduan Anti-Bullying Ramah Murid',
      'Buletin Berkala Legislasi Murid'
    ],
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'cand-mpk-03',
    electionId: 'elec-mpk-2026',
    candidateType: 'INDIVIDUAL',
    candidateNumber: 3,
    name: 'Farhan Mahendra',
    viceName: null,
    photoUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=500&auto=format&fit=crop&q=80',
    bannerOrientation: 'portrait',
    vision: 'MPK responsif, berintegritas tinggi, dan menjadi mitra kritis demi kemajuan fasilitas belajar murid.',
    mission: [
      'Mediasi cepat permasalahan antarkelas tanpa diskriminasi.',
      'Pengawasan proporsional alokasi anggaran kegiatan kesiswaan.',
      'Penyusunan standar kenyamanan ruang belajar bersama.'
    ],
    workPrograms: [
      'Aplikasi Web E-Hearing Murid',
      'Forum Duta Aspirasi Kelas',
      'Survei Kepuasan Fasilitas Sekolah'
    ],
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 7 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },

  // === PEMILIHAN 3: PRAMUKA 2026 (PAIRED) ===
  {
    id: 'cand-pra-01',
    electionId: 'elec-pramuka-2026',
    candidateType: 'PAIRED',
    candidateNumber: 1,
    name: 'Bayu Wicaksono',
    viceName: 'Citra Kirana',
    photoUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&auto=format&fit=crop&q=80',
    bannerOrientation: 'landscape',
    vision: 'Pramuka Penegak yang tanggap bencana, berwawasan pelestarian alam, dan berprestasi hingga tingkat nasional.',
    mission: [
      'Revitalisasi latihan kepramukaan berbasis teknik alam bebas dan survival modern.',
      'Aksi nyata bakti sosial peduli kelestarian lingkungan sekolah.',
      'Mempererat kemitraan dengan SAR daerah dan Palang Merah Remaja.'
    ],
    workPrograms: [
      'Kemah Bakti Lingkungan Terpadu',
      'Kursus Mahir Pramuka Penegak',
      'Posko Siaga Bencana Pelajar'
    ],
    createdAt: new Date(Date.now() - 6 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 6 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'cand-pra-02',
    electionId: 'elec-pramuka-2026',
    candidateType: 'PAIRED',
    candidateNumber: 2,
    name: 'Gilang Ramadhan',
    viceName: 'Tiara Andini',
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=600&auto=format&fit=crop&q=80',
    bannerOrientation: 'landscape',
    vision: 'Ambalan yang berkarakter satria, mandiri dalam kewirausahaan, dan terampil menguasai teknologi kepramukaan.',
    mission: [
      'Pengembangan scouting skills modern mencakup GIS dan navigasi digital.',
      'Pembentukan unit usaha koperasi mandiri ambalan penegak.',
      'Peningkatan persahabatan antar gugus depan se-wilayah kota.'
    ],
    workPrograms: [
      'Rally Penegak Lintas Alam',
      'Unit Kreatif Entrepreneur Penegak',
      'Jambore Mini Sahabat Pramuka'
    ],
    createdAt: new Date(Date.now() - 6 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 6 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },

  // === PEMILIHAN 4: ROHIS 2026 (INDIVIDUAL) ===
  {
    id: 'cand-roh-01',
    electionId: 'elec-rohis-2026',
    candidateType: 'INDIVIDUAL',
    candidateNumber: 1,
    name: 'Ahmad Fauzi',
    viceName: null,
    photoUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500&auto=format&fit=crop&q=80',
    bannerOrientation: 'portrait',
    vision: 'Membangun generasi muda yang berakhlak karimah, cerdas spiritual, dan berwawasan rahmatan lil alamin.',
    mission: [
      'Kajian keislaman tematik interaktif yang santun dan ramah pelajar.',
      'Bimbingan tahsin dan tahfidz Al-Qur’an intensif bagi seluruh tingkatan.',
      'Memperkuat ukhuwah islamiyah dan toleransi di lingkungan sekolah.'
    ],
    workPrograms: [
      'Tabligh Akbar Remaja Inspiratif',
      'Gerakan Sedekah & Infaq Jumat Berkah',
      'Klinik Belajar Membaca Al-Qur’an'
    ],
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 5 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'cand-roh-02',
    electionId: 'elec-rohis-2026',
    candidateType: 'INDIVIDUAL',
    candidateNumber: 2,
    name: 'Syifa Nurul Izzah',
    viceName: null,
    photoUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500&auto=format&fit=crop&q=80',
    bannerOrientation: 'portrait',
    vision: 'Rohis yang bersahabat, aktif menabur kepedulian sosial, dan membina potensi muslimah berprestasi.',
    mission: [
      'Penguatan kajian keputrian muslimah menghadapi era digital.',
      'Aksi tanggap sosial bagi kaum dhuafa di sekitar lingkungan sekolah.',
      'Peningkatan literasi sejarah dan peradaban Islam masa kini.'
    ],
    workPrograms: [
      'Festival Seni Nasyid & Kaligrafi',
      'Dapur Berkah Santunan Yatim',
      'Forum Diskusi Remaja Muslimah Modern'
    ],
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 5 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  },
  {
    id: 'cand-roh-03',
    electionId: 'elec-rohis-2026',
    candidateType: 'INDIVIDUAL',
    candidateNumber: 3,
    name: 'Zaky Al-Farisi',
    viceName: null,
    photoUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=500&auto=format&fit=crop&q=80',
    bannerOrientation: 'portrait',
    vision: 'Menjadikan masjid sekolah sebagai sentra ilmu, pembentukan adab luhur, dan kerukunan antarmurid.',
    mission: [
      'Pengelolaan dan kebersihan sarana ibadah sekolah berstandar nyaman.',
      'Pelatihan kepemimpinan dan manajemen organisasi Islam sekolah.',
      'Pemberdayaan media konten dakwah digital kreatif.'
    ],
    workPrograms: [
      'Studio Konten Dakwah Digital',
      'Latihan Dasar Kepemimpinan Rohis',
      'Gerakan Masjid Nyaman & Bersih'
    ],
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000),
    updatedAt: new Date(Date.now() - 5 * 24 * 3600 * 1000),
    deletedAt: null,
    createdBy: 'user-admin-1',
    updatedBy: null,
    deletedBy: null
  }
];

// DPT & Partisipasi Suara Riil
// Literal seed data ditulis tanpa `token` (fitur baru, backward-compatible/nullable) lalu
// di-backfill `null` lewat .map() di bawah, supaya tidak perlu menambah field itu ke ~50 baris literal.
const INITIAL_ELIGIBILITIES: VoterEligibilityEntity[] = (
  [
  // --- DPT Pemilihan OSIS 2026 (22 DPT, 11 Telah Memilih = 50% Turnout) ---
  { id: 'elig-01', electionId: 'elec-osis-2026', userId: 'user-admin-1', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-02', electionId: 'elec-osis-2026', userId: 'user-admin-2', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-03', electionId: 'elec-osis-2026', userId: 'user-murid-1', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-04', electionId: 'elec-osis-2026', userId: 'user-murid-2', hasVoted: true, votedAt: new Date(Date.now() - 4 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-05', electionId: 'elec-osis-2026', userId: 'user-murid-3', hasVoted: true, votedAt: new Date(Date.now() - 3 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-06', electionId: 'elec-osis-2026', userId: 'user-murid-4', hasVoted: true, votedAt: new Date(Date.now() - 2 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-07', electionId: 'elec-osis-2026', userId: 'user-murid-5', hasVoted: true, votedAt: new Date(Date.now() - 2 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-08', electionId: 'elec-osis-2026', userId: 'user-murid-6', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-09', electionId: 'elec-osis-2026', userId: 'user-murid-7', hasVoted: true, votedAt: new Date(Date.now() - 5 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-10', electionId: 'elec-osis-2026', userId: 'user-murid-8', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-11', electionId: 'elec-osis-2026', userId: 'user-murid-9', hasVoted: true, votedAt: new Date(Date.now() - 1 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-12', electionId: 'elec-osis-2026', userId: 'user-murid-10', hasVoted: true, votedAt: new Date(Date.now() - 6 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-13', electionId: 'elec-osis-2026', userId: 'user-murid-11', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-14', electionId: 'elec-osis-2026', userId: 'user-murid-12', hasVoted: true, votedAt: new Date(Date.now() - 7 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-15', electionId: 'elec-osis-2026', userId: 'user-guru-1', hasVoted: true, votedAt: new Date(Date.now() - 8 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-16', electionId: 'elec-osis-2026', userId: 'user-guru-2', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-17', electionId: 'elec-osis-2026', userId: 'user-guru-3', hasVoted: true, votedAt: new Date(Date.now() - 9 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-18', electionId: 'elec-osis-2026', userId: 'user-guru-4', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-19', electionId: 'elec-osis-2026', userId: 'user-staf-1', hasVoted: true, votedAt: new Date(Date.now() - 1 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-20', electionId: 'elec-osis-2026', userId: 'user-staf-2', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },

  // --- DPT Pemilihan MPK 2026 (18 DPT, 7 Telah Memilih = ~39% Turnout) ---
  { id: 'elig-mpk-01', electionId: 'elec-mpk-2026', userId: 'user-admin-1', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-mpk-02', electionId: 'elec-mpk-2026', userId: 'user-murid-1', hasVoted: true, votedAt: new Date(Date.now() - 2 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-mpk-03', electionId: 'elec-mpk-2026', userId: 'user-murid-2', hasVoted: true, votedAt: new Date(Date.now() - 2 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-mpk-04', electionId: 'elec-mpk-2026', userId: 'user-murid-5', hasVoted: true, votedAt: new Date(Date.now() - 3 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-mpk-05', electionId: 'elec-mpk-2026', userId: 'user-murid-6', hasVoted: true, votedAt: new Date(Date.now() - 4 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-mpk-06', electionId: 'elec-mpk-2026', userId: 'user-murid-7', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-mpk-07', electionId: 'elec-mpk-2026', userId: 'user-murid-8', hasVoted: true, votedAt: new Date(Date.now() - 1 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-mpk-08', electionId: 'elec-mpk-2026', userId: 'user-murid-13', hasVoted: true, votedAt: new Date(Date.now() - 5 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-mpk-09', electionId: 'elec-mpk-2026', userId: 'user-murid-14', hasVoted: true, votedAt: new Date(Date.now() - 6 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-mpk-10', electionId: 'elec-mpk-2026', userId: 'user-murid-15', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-mpk-11', electionId: 'elec-mpk-2026', userId: 'user-murid-16', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-mpk-12', electionId: 'elec-mpk-2026', userId: 'user-guru-1', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-mpk-13', electionId: 'elec-mpk-2026', userId: 'user-guru-4', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },

  // --- DPT Pemilihan Pramuka 2026 (15 DPT, 9 Telah Memilih = 60% Turnout) ---
  { id: 'elig-pra-01', electionId: 'elec-pramuka-2026', userId: 'user-admin-1', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-pra-02', electionId: 'elec-pramuka-2026', userId: 'user-murid-3', hasVoted: true, votedAt: new Date(Date.now() - 8 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-pra-03', electionId: 'elec-pramuka-2026', userId: 'user-murid-4', hasVoted: true, votedAt: new Date(Date.now() - 7 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-pra-04', electionId: 'elec-pramuka-2026', userId: 'user-murid-7', hasVoted: true, votedAt: new Date(Date.now() - 6 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-pra-05', electionId: 'elec-pramuka-2026', userId: 'user-murid-8', hasVoted: true, votedAt: new Date(Date.now() - 5 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-pra-06', electionId: 'elec-pramuka-2026', userId: 'user-murid-9', hasVoted: true, votedAt: new Date(Date.now() - 4 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-pra-07', electionId: 'elec-pramuka-2026', userId: 'user-murid-11', hasVoted: true, votedAt: new Date(Date.now() - 3 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-pra-08', electionId: 'elec-pramuka-2026', userId: 'user-murid-17', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-pra-09', electionId: 'elec-pramuka-2026', userId: 'user-murid-18', hasVoted: true, votedAt: new Date(Date.now() - 2 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-pra-10', electionId: 'elec-pramuka-2026', userId: 'user-guru-3', hasVoted: true, votedAt: new Date(Date.now() - 1 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-pra-11', electionId: 'elec-pramuka-2026', userId: 'user-staf-2', hasVoted: true, votedAt: new Date(Date.now() - 1 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },

  // --- DPT Pemilihan Rohis 2026 (16 DPT, 6 Telah Memilih = 37.5% Turnout) ---
  { id: 'elig-roh-01', electionId: 'elec-rohis-2026', userId: 'user-admin-1', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-roh-02', electionId: 'elec-rohis-2026', userId: 'user-murid-5', hasVoted: true, votedAt: new Date(Date.now() - 5 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-roh-03', electionId: 'elec-rohis-2026', userId: 'user-murid-6', hasVoted: true, votedAt: new Date(Date.now() - 4 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-roh-04', electionId: 'elec-rohis-2026', userId: 'user-murid-10', hasVoted: true, votedAt: new Date(Date.now() - 3 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-roh-05', electionId: 'elec-rohis-2026', userId: 'user-murid-12', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-roh-06', electionId: 'elec-rohis-2026', userId: 'user-murid-19', hasVoted: true, votedAt: new Date(Date.now() - 2 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-roh-07', electionId: 'elec-rohis-2026', userId: 'user-murid-20', hasVoted: true, votedAt: new Date(Date.now() - 1 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-roh-08', electionId: 'elec-rohis-2026', userId: 'user-guru-5', hasVoted: true, votedAt: new Date(Date.now() - 1 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-roh-09', electionId: 'elec-rohis-2026', userId: 'user-staf-3', hasVoted: false, votedAt: null, createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },

  // --- Arsip DPT Pemilihan OSIS 2025 (Arsip Historis / Telah Selesai) ---
  { id: 'elig-osis25-01', electionId: 'elec-osis-2025', userId: 'user-admin-1', hasVoted: true, votedAt: new Date(Date.now() - 365 * 24 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null },
  { id: 'elig-osis25-02', electionId: 'elec-osis-2025', userId: 'user-murid-1', hasVoted: true, votedAt: new Date(Date.now() - 365 * 24 * 3600 * 1000), createdAt: new Date(), updatedAt: new Date(), deletedAt: null, createdBy: 'user-admin-1', updatedBy: null, deletedBy: null }
  ] as Omit<VoterEligibilityEntity, 'token'>[]
).map((elig) => ({ ...elig, token: null }));

const INITIAL_LOGS: AuditLogEntity[] = [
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
    action: 'ELECTION_CREATED',
    details: { electionId: 'elec-pramuka-2026', title: 'Pemilihan Pradana Putra & Putri Gugus Depan Pramuka 2026/2027' },
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    createdAt: new Date(Date.now() - 7 * 24 * 3600 * 1000)
  },
  {
    id: 'log-04',
    userId: 'user-admin-1',
    action: 'ELECTION_CREATED',
    details: { electionId: 'elec-rohis-2026', title: 'Pemilihan Ketua Kerohanian Islam & Aksi Sosial (Rohis) 2026/2027' },
    ipAddress: '127.0.0.1',
    userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)',
    createdAt: new Date(Date.now() - 5 * 24 * 3600 * 1000)
  },
  {
    id: 'log-05',
    userId: 'user-murid-2',
    action: 'VOTE_CAST',
    details: { electionId: 'elec-osis-2026', status: 'SUCCESS' },
    ipAddress: '192.168.1.102',
    userAgent: 'Mobile Safari/604.1',
    createdAt: new Date(Date.now() - 4 * 3600 * 1000)
  }
];

// Surat Suara Sah (Anonim, Kriptografis SHA-256)
const INITIAL_BALLOTS: VoteBallotEntity[] = [
  // --- Suara OSIS 2026 (11 Suara Sah: 4 untuk cand-01, 5 untuk cand-02, 2 untuk cand-03) ---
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

  // --- Suara MPK 2026 (7 Suara Sah: 3 untuk cand-mpk-01, 3 untuk cand-mpk-02, 1 untuk cand-mpk-03) ---
  { id: 'ballot-mpk-01', electionId: 'elec-mpk-2026', candidateId: 'cand-mpk-01', ballotHash: 'VOTE-A1B2C3D4E5F6789012345678', votedAt: new Date(Date.now() - 2 * 3600 * 1000) },
  { id: 'ballot-mpk-02', electionId: 'elec-mpk-2026', candidateId: 'cand-mpk-02', ballotHash: 'VOTE-B2C3D4E5F67890123456789A', votedAt: new Date(Date.now() - 2 * 3600 * 1000) },
  { id: 'ballot-mpk-03', electionId: 'elec-mpk-2026', candidateId: 'cand-mpk-01', ballotHash: 'VOTE-C3D4E5F67890123456789AB1', votedAt: new Date(Date.now() - 3 * 3600 * 1000) },
  { id: 'ballot-mpk-04', electionId: 'elec-mpk-2026', candidateId: 'cand-mpk-02', ballotHash: 'VOTE-D4E5F67890123456789AB1C2', votedAt: new Date(Date.now() - 4 * 3600 * 1000) },
  { id: 'ballot-mpk-05', electionId: 'elec-mpk-2026', candidateId: 'cand-mpk-03', ballotHash: 'VOTE-E5F67890123456789AB1C2D3', votedAt: new Date(Date.now() - 1 * 3600 * 1000) },
  { id: 'ballot-mpk-06', electionId: 'elec-mpk-2026', candidateId: 'cand-mpk-01', ballotHash: 'VOTE-F67890123456789AB1C2D3E4', votedAt: new Date(Date.now() - 5 * 3600 * 1000) },
  { id: 'ballot-mpk-07', electionId: 'elec-mpk-2026', candidateId: 'cand-mpk-02', ballotHash: 'VOTE-7890123456789AB1C2D3E4F5', votedAt: new Date(Date.now() - 6 * 3600 * 1000) },

  // --- Suara Pramuka 2026 (9 Suara Sah: 5 untuk cand-pra-01, 4 untuk cand-pra-02) ---
  { id: 'ballot-pra-01', electionId: 'elec-pramuka-2026', candidateId: 'cand-pra-01', ballotHash: 'VOTE-AA11BB22CC33DD44EE55FF66', votedAt: new Date(Date.now() - 8 * 3600 * 1000) },
  { id: 'ballot-pra-02', electionId: 'elec-pramuka-2026', candidateId: 'cand-pra-02', ballotHash: 'VOTE-BB22CC33DD44EE55FF66AA11', votedAt: new Date(Date.now() - 7 * 3600 * 1000) },
  { id: 'ballot-pra-03', electionId: 'elec-pramuka-2026', candidateId: 'cand-pra-01', ballotHash: 'VOTE-CC33DD44EE55FF66AA11BB22', votedAt: new Date(Date.now() - 6 * 3600 * 1000) },
  { id: 'ballot-pra-04', electionId: 'elec-pramuka-2026', candidateId: 'cand-pra-02', ballotHash: 'VOTE-DD44EE55FF66AA11BB22CC33', votedAt: new Date(Date.now() - 5 * 3600 * 1000) },
  { id: 'ballot-pra-05', electionId: 'elec-pramuka-2026', candidateId: 'cand-pra-01', ballotHash: 'VOTE-EE55FF66AA11BB22CC33DD44', votedAt: new Date(Date.now() - 4 * 3600 * 1000) },
  { id: 'ballot-pra-06', electionId: 'elec-pramuka-2026', candidateId: 'cand-pra-01', ballotHash: 'VOTE-FF66AA11BB22CC33DD44EE55', votedAt: new Date(Date.now() - 3 * 3600 * 1000) },
  { id: 'ballot-pra-07', electionId: 'elec-pramuka-2026', candidateId: 'cand-pra-02', ballotHash: 'VOTE-11223344556677889900AABB', votedAt: new Date(Date.now() - 2 * 3600 * 1000) },
  { id: 'ballot-pra-08', electionId: 'elec-pramuka-2026', candidateId: 'cand-pra-01', ballotHash: 'VOTE-223344556677889900AABB11', votedAt: new Date(Date.now() - 1 * 3600 * 1000) },
  { id: 'ballot-pra-09', electionId: 'elec-pramuka-2026', candidateId: 'cand-pra-02', ballotHash: 'VOTE-3344556677889900AABB1122', votedAt: new Date(Date.now() - 1 * 3600 * 1000) },

  // --- Suara Rohis 2026 (6 Suara Sah: 3 untuk cand-roh-01, 2 untuk cand-roh-02, 1 untuk cand-roh-03) ---
  { id: 'ballot-roh-01', electionId: 'elec-rohis-2026', candidateId: 'cand-roh-01', ballotHash: 'VOTE-99887766554433221100FFEE', votedAt: new Date(Date.now() - 5 * 3600 * 1000) },
  { id: 'ballot-roh-02', electionId: 'elec-rohis-2026', candidateId: 'cand-roh-02', ballotHash: 'VOTE-887766554433221100FFEEDD', votedAt: new Date(Date.now() - 4 * 3600 * 1000) },
  { id: 'ballot-roh-03', electionId: 'elec-rohis-2026', candidateId: 'cand-roh-01', ballotHash: 'VOTE-7766554433221100FFEEDDCC', votedAt: new Date(Date.now() - 3 * 3600 * 1000) },
  { id: 'ballot-roh-04', electionId: 'elec-rohis-2026', candidateId: 'cand-roh-03', ballotHash: 'VOTE-66554433221100FFEEDDCCBB', votedAt: new Date(Date.now() - 2 * 3600 * 1000) },
  { id: 'ballot-roh-05', electionId: 'elec-rohis-2026', candidateId: 'cand-roh-02', ballotHash: 'VOTE-554433221100FFEEDDCCBBAA', votedAt: new Date(Date.now() - 1 * 3600 * 1000) },
  { id: 'ballot-roh-06', electionId: 'elec-rohis-2026', candidateId: 'cand-roh-01', ballotHash: 'VOTE-4433221100FFEEDDCCBBAA99', votedAt: new Date(Date.now() - 1 * 3600 * 1000) }
];

const INITIAL_RECEIPTS: [string, BallotReceipt[]][] = [
  ['user-murid-2', [{ ballotHash: 'VOTE-7F8A1B2C3D4E5F60718293A4', electionId: 'elec-osis-2026', votedAt: new Date(Date.now() - 4 * 3600 * 1000) }, { ballotHash: 'VOTE-B2C3D4E5F67890123456789A', electionId: 'elec-mpk-2026', votedAt: new Date(Date.now() - 2 * 3600 * 1000) }]],
  ['user-murid-3', [{ ballotHash: 'VOTE-9C0D1E2F3A4B5C6D7E8F9012', electionId: 'elec-osis-2026', votedAt: new Date(Date.now() - 3 * 3600 * 1000) }, { ballotHash: 'VOTE-AA11BB22CC33DD44EE55FF66', electionId: 'elec-pramuka-2026', votedAt: new Date(Date.now() - 8 * 3600 * 1000) }]],
  ['user-murid-4', [{ ballotHash: 'VOTE-3B4C5D6E7F8A9B0C1D2E3F45', electionId: 'elec-osis-2026', votedAt: new Date(Date.now() - 2 * 3600 * 1000) }, { ballotHash: 'VOTE-BB22CC33DD44EE55FF66AA11', electionId: 'elec-pramuka-2026', votedAt: new Date(Date.now() - 7 * 3600 * 1000) }]],
  ['user-murid-5', [{ ballotHash: 'VOTE-1A2B3C4D5E6F708192A3B4C5', electionId: 'elec-osis-2026', votedAt: new Date(Date.now() - 2 * 3600 * 1000) }, { ballotHash: 'VOTE-C3D4E5F67890123456789AB1', electionId: 'elec-mpk-2026', votedAt: new Date(Date.now() - 3 * 3600 * 1000) }, { ballotHash: 'VOTE-99887766554433221100FFEE', electionId: 'elec-rohis-2026', votedAt: new Date(Date.now() - 5 * 3600 * 1000) }]],
  ['user-murid-7', [{ ballotHash: 'VOTE-5D6E7F8091A2B3C4D5E6F708', electionId: 'elec-osis-2026', votedAt: new Date(Date.now() - 5 * 3600 * 1000) }, { ballotHash: 'VOTE-CC33DD44EE55FF66AA11BB22', electionId: 'elec-pramuka-2026', votedAt: new Date(Date.now() - 6 * 3600 * 1000) }]],
  ['user-murid-9', [{ ballotHash: 'VOTE-8E9F0A1B2C3D4E5F60718293', electionId: 'elec-osis-2026', votedAt: new Date(Date.now() - 1 * 3600 * 1000) }, { ballotHash: 'VOTE-EE55FF66AA11BB22CC33DD44', electionId: 'elec-pramuka-2026', votedAt: new Date(Date.now() - 4 * 3600 * 1000) }]],
  ['user-murid-10', [{ ballotHash: 'VOTE-4A5B6C7D8E9F0A1B2C3D4E5F', electionId: 'elec-osis-2026', votedAt: new Date(Date.now() - 6 * 3600 * 1000) }, { ballotHash: 'VOTE-7766554433221100FFEEDDCC', electionId: 'elec-rohis-2026', votedAt: new Date(Date.now() - 3 * 3600 * 1000) }]],
  ['user-staf-1', [{ ballotHash: 'VOTE-3E4F5A6B7C8D9E0F1A2B3C4D', electionId: 'elec-osis-2026', votedAt: new Date(Date.now() - 1 * 3600 * 1000) }]]
];

// Map tanda terima surat suara untuk seluruh pengguna yang telah memilih (termasuk arsip pemilu admin)
const receiptsMap = new Map<string, BallotReceipt[]>();
for (const [userId, receipts] of INITIAL_RECEIPTS) {
  receiptsMap.set(userId, [...receipts]);
}

// Tambahkan riwayat partisipasi arsip OSIS 2025 untuk admin dan murid.arief
const adminList = receiptsMap.get('user-admin-1') || [];
adminList.push({
  ballotHash: 'VOTE-OSIS25-ADM778899AABBCCDDEEFF00',
  electionId: 'elec-osis-2025',
  votedAt: new Date(Date.now() - 365 * 24 * 3600 * 1000)
});
receiptsMap.set('user-admin-1', adminList);

let receiptCounter = 1000;
for (const elig of INITIAL_ELIGIBILITIES) {
  if (elig.hasVoted && elig.votedAt) {
    const list = receiptsMap.get(elig.userId) || [];
    if (!list.some((receipt) => receipt.electionId === elig.electionId)) {
      const hex = (receiptCounter++).toString(16).padStart(4, '0').toUpperCase();
      list.push({
        ballotHash: `VOTE-${elig.electionId.slice(5, 9).toUpperCase()}-${hex}A1B2C3D4E5F6`,
        electionId: elig.electionId,
        votedAt: elig.votedAt
      });
      receiptsMap.set(elig.userId, list);
    }
  }
}

const FINAL_RECEIPTS: [string, BallotReceipt[]][] = Array.from(receiptsMap.entries());

// Inisialisasi adapter instances tunggal (Singleton prototype state)
const userAdapter = new InMemoryUserAdapter(INITIAL_USERS);
const eligibilityAdapter = new InMemoryEligibilityAdapter(INITIAL_ELIGIBILITIES, userAdapter);
const authAdapter = new InMemoryAuthAdapter(userAdapter, eligibilityAdapter);
const electionAdapter = new InMemoryElectionAdapter(INITIAL_ELECTIONS);
const candidateAdapter = new InMemoryCandidateAdapter(INITIAL_CANDIDATES);

// Sinkronkan suara kandidat riil secara dinamis dari semua surat suara sah awal
for (const ballot of INITIAL_BALLOTS) {
  candidateAdapter.incrementVote(ballot.candidateId);
}

const ballotAdapter = new InMemoryBallotAdapter(eligibilityAdapter, candidateAdapter, INITIAL_BALLOTS, FINAL_RECEIPTS);
const auditLogAdapter = new InMemoryAuditLogAdapter(INITIAL_LOGS, userAdapter);
const storageAdapter = new InMemoryFileStorageAdapter();
const taskAdapter = new MockTaskLifecycleAdapter();
const reportAdapter = new MockReportAdapter(electionAdapter, candidateAdapter, eligibilityAdapter, userAdapter);
const debateQuestionCategoryAdapter = new InMemoryDebateQuestionCategoryAdapter();
const debateQuestionAdapter = new InMemoryDebateQuestionAdapter();
const debateTimerAdapter = new InMemoryTimerAdapter();
const waBlastAdapter = new InMemoryWaBlastAdapter();

export const prototypeAdapters: AppAdapters = {
  user: userAdapter,
  auth: authAdapter,
  election: electionAdapter,
  candidate: candidateAdapter,
  eligibility: eligibilityAdapter,
  ballot: ballotAdapter,
  auditLog: auditLogAdapter,
  storage: storageAdapter,
  task: taskAdapter,
  report: reportAdapter,
  debateQuestionCategory: debateQuestionCategoryAdapter,
  debateQuestion: debateQuestionAdapter,
  debateTimer: debateTimerAdapter,
  waBlast: waBlastAdapter
};
