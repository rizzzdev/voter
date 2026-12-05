import type { User, UserType, UserRole, UserStatus } from '$lib/db';

export type UserEntity = User;
export type { UserType, UserRole, UserStatus };

export interface SafeUser {
  id: string;
  username: string;
  fullName: string;
  userType: UserType;
  group: string | null;
  role: UserRole;
  status: UserStatus;
  mustChangePassword: boolean;
  phone: string | null;
  createdAt: Date;
  updatedAt: Date;
}
