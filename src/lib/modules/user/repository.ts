import type { UserPort } from './port';
import type { UserEntity } from './types';
import type { CreateUserDto, UpdateUserDto, UserFilterQuery } from './dto';
import type { PaginatedResult } from '../common';

export class UserRepository {
  constructor(private readonly adapter: UserPort) {}

  async findMany(query?: UserFilterQuery): Promise<PaginatedResult<UserEntity>> {
    return this.adapter.findMany(query);
  }

  async findById(id: string): Promise<UserEntity | null> {
    return this.adapter.findById(id);
  }

  async findByUsername(username: string): Promise<UserEntity | null> {
    return this.adapter.findByUsername(username);
  }

  async create(data: CreateUserDto): Promise<UserEntity> {
    return this.adapter.create(data);
  }

  async createMany(data: CreateUserDto[]): Promise<{ count: number }> {
    return this.adapter.createMany(data);
  }

  async update(id: string, data: UpdateUserDto): Promise<UserEntity | null> {
    return this.adapter.update(id, data);
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    return this.adapter.softDelete(id, deletedBy);
  }

  async resetPassword(id: string, newPassword: string, updatedBy?: string): Promise<boolean> {
    return this.adapter.resetPassword(id, newPassword, updatedBy);
  }
}
