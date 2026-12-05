import { AuthRepository } from './repository';
import type { LoginDto, ChangePasswordDto, TokenLoginDto } from './dto';
import type { AuthPrincipal, AuthSession } from './types';
import type { ApiResponse } from '../common';
import { toSafeErrorMessage } from '../../errors';
import { loginSchema, changePasswordSchema, tokenLoginSchema } from './validator';

export class AuthService {
  constructor(private readonly repo: AuthRepository) {}

  async login(credentials: LoginDto): Promise<ApiResponse<AuthSession>> {
    const parse = loginSchema.safeParse(credentials);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data login tidak valid' };
    }

    try {
      const session = await this.repo.login(credentials);
      if (!session) {
        return { success: false, error: 'Username atau password salah' };
      }
      return { success: true, data: session };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Terjadi kesalahan saat login');
      return { success: false, error: errorMsg };
    }
  }

  async loginWithToken(data: TokenLoginDto): Promise<ApiResponse<AuthSession>> {
    const parse = tokenLoginSchema.safeParse(data);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Token tidak valid' };
    }

    try {
      const session = await this.repo.loginWithToken(parse.data);
      if (!session) {
        return { success: false, error: 'Token tidak ditemukan atau tidak valid' };
      }
      return { success: true, data: session };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Terjadi kesalahan saat login dengan token');
      return { success: false, error: errorMsg };
    }
  }

  async verifySession(token: string): Promise<ApiResponse<AuthPrincipal>> {
    try {
      const principal = await this.repo.verifySession(token);
      if (!principal) return { success: false, error: 'Sesi tidak valid atau telah berakhir' };
      return { success: true, data: principal };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal verifikasi sesi');
      return { success: false, error: errorMsg };
    }
  }

  async validateSessionToken(token: string): Promise<(AuthPrincipal & { userId: string }) | null> {
    const response = await this.verifySession(token);
    if (!response.success || !response.data) return null;
    return {
      ...response.data,
      userId: response.data.id
    };
  }

  async destroySession(token: string): Promise<ApiResponse<boolean>> {
    try {
      const success = await this.repo.destroySession(token);
      return { success: true, data: success };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal logout');
      return { success: false, error: errorMsg };
    }
  }

  async destroySessionsByUserId(userId: string): Promise<ApiResponse<number>> {
    try {
      const count = await this.repo.destroySessionsByUserId(userId);
      return { success: true, data: count };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal menutup sesi pengguna');
      return { success: false, error: errorMsg };
    }
  }

  async changePassword(data: ChangePasswordDto): Promise<ApiResponse<boolean>> {
    const parse = changePasswordSchema.safeParse(data);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data tidak valid' };
    }

    try {
      const ok = await this.repo.changePassword(data);
      if (!ok) return { success: false, error: 'Password lama salah atau user tidak ditemukan' };
      return { success: true, data: true, message: 'Password berhasil diperbarui' };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal mengganti password');
      return { success: false, error: errorMsg };
    }
  }
}
