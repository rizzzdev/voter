import type { UserRole, UserType } from '$lib/db';

export interface AuthPrincipal {
  id: string;
  username: string;
  fullName: string;
  role: UserRole;
  userType: UserType;
  group: string | null;
  mustChangePassword: boolean;
  // Diisi hanya untuk sesi hasil login token (/auth/token) — election spesifik yang
  // berlaku untuk sesi ini. undefined untuk sesi login biasa (username/password).
  electionId?: string;
}

export interface AuthSession {
  token: string;
  user: AuthPrincipal;
  expiresAt: Date;
}
