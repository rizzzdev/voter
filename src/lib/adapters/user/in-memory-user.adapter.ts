import type { UserPort, UserEntity, CreateUserDto, UpdateUserDto, UserFilterQuery, PaginatedResult } from '$lib/modules';

export class InMemoryUserAdapter implements UserPort {
  private users: Map<string, UserEntity> = new Map();

  constructor(initialUsers: UserEntity[] = []) {
    for (const user of initialUsers) {
      this.users.set(user.id, { ...user });
    }
  }

  async findMany(query?: UserFilterQuery): Promise<PaginatedResult<UserEntity>> {
    let list = Array.from(this.users.values()).filter((user) => !user.deletedAt);

    if (query?.search) {
      const searchTerm = query.search.toLowerCase();
      list = list.filter(
        (user) =>
          user.username.toLowerCase().includes(searchTerm) ||
          user.fullName.toLowerCase().includes(searchTerm) ||
          (user.group || '').toLowerCase().includes(searchTerm)
      );
    }

    if (query?.userType) {
      list = list.filter((user) => user.userType === query.userType);
    }

    if (query?.group) {
      list = list.filter((user) => (user.group || '').toLowerCase().includes(query.group!.toLowerCase()));
    }

    if (query?.role) {
      list = list.filter((user) => user.role === query.role);
    }

    if (query?.status) {
      list = list.filter((user) => user.status === query.status);
    }

    if (query?.mustChangePassword !== undefined) {
      list = list.filter((user) => user.mustChangePassword === query.mustChangePassword);
    }

    // Default sortBy createdAt DESC
    list.sort((userA, userB) => userB.createdAt.getTime() - userA.createdAt.getTime());

    const page = query?.page && query.page > 0 ? query.page : 1;
    const limit = query?.limit && query.limit > 0 ? query.limit : 10;
    const total = list.length;
    const totalPages = Math.ceil(total / limit) || 1;
    const startIndex = (page - 1) * limit;
    const items = list.slice(startIndex, startIndex + limit);

    return { items, total, page, limit, totalPages };
  }

  async findById(id: string): Promise<UserEntity | null> {
    const user = this.users.get(id);
    if (!user || user.deletedAt) return null;
    return { ...user };
  }

  async findByUsername(username: string): Promise<UserEntity | null> {
    const uname = username.toLowerCase();
    for (const user of this.users.values()) {
      if (!user.deletedAt && user.username.toLowerCase() === uname) {
        return { ...user };
      }
    }
    return null;
  }

  async create(data: CreateUserDto): Promise<UserEntity> {
    const id = crypto.randomUUID();
    const now = new Date();
    const user: UserEntity = {
      id,
      username: data.username,
      passwordHash: data.password || 'hash_default123',
      fullName: data.fullName,
      userType: data.userType,
      group: data.group,
      role: data.role || 'VOTER',
      status: 'ACTIVE',
      mustChangePassword: data.mustChangePassword !== undefined ? data.mustChangePassword : true,
      phone: data.phone || null,
      createdAt: now,
      updatedAt: now,
      deletedAt: null,
      createdBy: data.createdBy || null,
      updatedBy: null,
      deletedBy: null
    };

    this.users.set(id, user);
    return { ...user };
  }

  async createMany(data: CreateUserDto[]): Promise<{ count: number }> {
    let count = 0;
    for (const item of data) {
      const existing = await this.findByUsername(item.username);
      if (!existing) {
        await this.create(item);
        count++;
      }
    }
    return { count };
  }

  async update(id: string, data: UpdateUserDto): Promise<UserEntity | null> {
    const user = this.users.get(id);
    if (!user || user.deletedAt) return null;

    const updated: UserEntity = {
      ...user,
      username: data.username !== undefined ? data.username.trim() : user.username,
      fullName: data.fullName !== undefined ? data.fullName : user.fullName,
      userType: data.userType !== undefined ? data.userType : user.userType,
      group: data.group !== undefined ? data.group : user.group,
      role: data.role !== undefined ? data.role : user.role,
      status: data.status !== undefined ? data.status : user.status,
      mustChangePassword: data.mustChangePassword !== undefined ? data.mustChangePassword : user.mustChangePassword,
      phone: data.phone !== undefined ? data.phone : user.phone,
      updatedAt: new Date(),
      updatedBy: data.updatedBy || null
    };

    this.users.set(id, updated);
    return { ...updated };
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    const user = this.users.get(id);
    if (!user || user.deletedAt) return false;

    user.deletedAt = new Date();
    user.deletedBy = deletedBy || null;
    this.users.set(id, user);
    return true;
  }

  async resetPassword(id: string, newPassword: string, updatedBy?: string): Promise<boolean> {
    const user = this.users.get(id);
    if (!user || user.deletedAt) return false;

    user.passwordHash = newPassword;
    user.mustChangePassword = true;
    user.updatedAt = new Date();
    user.updatedBy = updatedBy || null;
    this.users.set(id, user);
    return true;
  }

  getAllInMemory(): UserEntity[] {
    return Array.from(this.users.values());
  }
}
