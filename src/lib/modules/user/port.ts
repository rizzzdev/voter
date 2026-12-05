import type { UserEntity } from './types';
import type { CreateUserDto, UpdateUserDto, UserFilterQuery } from './dto';
import type { PaginatedResult } from '../common';

export interface UserPort {
  findMany(query?: UserFilterQuery): Promise<PaginatedResult<UserEntity>>;
  findById(id: string): Promise<UserEntity | null>;
  findByUsername(username: string): Promise<UserEntity | null>;
  create(data: CreateUserDto): Promise<UserEntity>;
  createMany(data: CreateUserDto[]): Promise<{ count: number }>;
  update(id: string, data: UpdateUserDto): Promise<UserEntity | null>;
  softDelete(id: string, deletedBy?: string): Promise<boolean>;
  /** `newPassword` is the raw plaintext default password — the adapter is responsible for hashing it before persisting (mirrors `create()`). */
  resetPassword(id: string, newPassword: string, updatedBy?: string): Promise<boolean>;
}
