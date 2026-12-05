import type { UserType, UserRole, UserStatus } from '$lib/db';
import type { PaginationQuery } from '../common';

export interface CreateUserDto {
  username: string;
  password?: string;
  fullName: string;
  userType: UserType;
  group: string;
  role?: UserRole;
  mustChangePassword?: boolean;
  phone?: string | null;
  createdBy?: string;
}

export interface UpdateUserDto {
  username?: string;
  fullName?: string;
  userType?: UserType;
  // `null` sengaja diterima terpisah dari `undefined` — `undefined` = tidak diubah,
  // `null` = kosongkan (dipakai saat status berubah ke INACTIVE).
  group?: string | null;
  role?: UserRole;
  status?: UserStatus;
  mustChangePassword?: boolean;
  phone?: string | null;
  updatedBy?: string;
}

export interface UserFilterQuery extends PaginationQuery {
  userType?: UserType;
  group?: string;
  role?: UserRole;
  status?: UserStatus;
  mustChangePassword?: boolean;
}
