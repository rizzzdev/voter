import { UserRepository } from './repository';
import type { CreateUserDto, UpdateUserDto, UserFilterQuery } from './dto';
import type { SafeUser, UserEntity } from './types';
import type { ApiResponse, PaginatedResult } from '../common';
import { toSafeErrorMessage } from '../../errors';
import { createUserSchema, updateUserSchema } from './validator';

export class UserService {
  constructor(private readonly repo: UserRepository) {}

  private toSafeUser(user: UserEntity): SafeUser {
    return {
      id: user.id,
      username: user.username,
      fullName: user.fullName,
      userType: user.userType,
      group: user.group,
      role: user.role,
      status: user.status,
      mustChangePassword: user.mustChangePassword,
      phone: user.phone,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
  }

  async findMany(query?: UserFilterQuery): Promise<ApiResponse<PaginatedResult<SafeUser>>> {
    try {
      const result = await this.repo.findMany(query);
      return {
        success: true,
        data: {
          ...result,
          items: result.items.map((user) => this.toSafeUser(user))
        }
      };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat data pengguna');
      return { success: false, error: errorMsg };
    }
  }

  async findByUsername(username: string): Promise<ApiResponse<SafeUser>> {
    try {
      const user = await this.repo.findByUsername(username);
      if (!user) return { success: false, error: 'Pengguna tidak ditemukan' };
      return { success: true, data: this.toSafeUser(user) };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat pengguna');
      return { success: false, error: errorMsg };
    }
  }

  async findById(id: string): Promise<ApiResponse<SafeUser>> {
    try {
      const user = await this.repo.findById(id);
      if (!user) return { success: false, error: 'Pengguna tidak ditemukan' };
      return { success: true, data: this.toSafeUser(user) };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memuat pengguna');
      return { success: false, error: errorMsg };
    }
  }

  async create(data: CreateUserDto): Promise<ApiResponse<SafeUser>> {
    const parse = createUserSchema.safeParse(data);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data tidak valid' };
    }

    try {
      const existing = await this.repo.findByUsername(data.username);
      if (existing) {
        return { success: false, error: `Username "${data.username}" sudah digunakan` };
      }

      const created = await this.repo.create(data);
      return { success: true, data: this.toSafeUser(created) };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal membuat pengguna');
      return { success: false, error: errorMsg };
    }
  }

  async createMany(data: CreateUserDto[]): Promise<ApiResponse<{ count: number }>> {
    try {
      const result = await this.repo.createMany(data);
      return { success: true, data: result };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal import pengguna');
      return { success: false, error: errorMsg };
    }
  }

  async update(id: string, data: UpdateUserDto): Promise<ApiResponse<SafeUser>> {
    const parse = updateUserSchema.safeParse(data);
    if (!parse.success) {
      return { success: false, error: parse.error.issues[0]?.message || 'Data tidak valid' };
    }

    try {
      if (data.username) {
        const cleanUsername = data.username.trim();
        const existing = await this.repo.findByUsername(cleanUsername);
        if (existing && existing.id !== id) {
          return { success: false, error: `Username "${cleanUsername}" sudah digunakan oleh akun lain` };
        }
        data.username = cleanUsername;
      }

      const updated = await this.repo.update(id, data);
      if (!updated) return { success: false, error: 'Pengguna tidak ditemukan' };
      return { success: true, data: this.toSafeUser(updated) };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal memperbarui pengguna');
      return { success: false, error: errorMsg };
    }
  }

  async softDelete(id: string, deletedBy?: string): Promise<ApiResponse<boolean>> {
    try {
      const deleted = await this.repo.softDelete(id, deletedBy);
      if (!deleted) return { success: false, error: 'Pengguna tidak ditemukan atau sudah dihapus' };
      return { success: true, data: true };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal menghapus pengguna');
      return { success: false, error: errorMsg };
    }
  }

  async resetPassword(id: string, defaultPasswordText: string, updatedBy?: string): Promise<ApiResponse<boolean>> {
    try {
      // Hashing happens in the adapter (mirrors create()) — the service stays hasher-agnostic.
      const success = await this.repo.resetPassword(id, defaultPasswordText, updatedBy);
      if (!success) return { success: false, error: 'Gagal mereset password pengguna' };
      return { success: true, data: true, message: `Password berhasil direset ke "${defaultPasswordText}"` };
    } catch (err: unknown) {
      const errorMsg = toSafeErrorMessage(err, 'Gagal mereset password');
      return { success: false, error: errorMsg };
    }
  }
}
