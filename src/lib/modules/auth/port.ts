import type { AuthPrincipal, AuthSession } from './types';
import type { LoginDto, ChangePasswordDto, TokenLoginDto } from './dto';

export interface AuthPort {
  login(credentials: LoginDto): Promise<AuthSession | null>;
  loginWithToken(data: TokenLoginDto): Promise<AuthSession | null>;
  verifySession(token: string): Promise<AuthPrincipal | null>;
  destroySession(token: string): Promise<boolean>;
  /** Paksa logout semua sesi aktif milik satu user (dipakai saat user dinonaktifkan). Balikin jumlah sesi yang dihapus. */
  destroySessionsByUserId(userId: string): Promise<number>;
  changePassword(data: ChangePasswordDto): Promise<boolean>;
}
