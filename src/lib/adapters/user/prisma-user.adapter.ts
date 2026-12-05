import type {
  UserPort,
  UserEntity,
  CreateUserDto,
  UpdateUserDto,
  UserFilterQuery,
  PaginatedResult
} from '$lib/modules';
import { prisma } from '$lib/db';
import { bunPasswordHasher } from '$lib/security';

export class PrismaUserAdapter implements UserPort {
  async findMany(query?: UserFilterQuery): Promise<PaginatedResult<UserEntity>> {
    const page = query?.page && query.page > 0 ? query.page : 1;
    const limit = query?.limit && query.limit > 0 ? query.limit : 10;
    const skip = (page - 1) * limit;

    const where: Record<string, unknown> = {
      deletedAt: null
    };

    if (query?.search) {
      const searchTerm = query.search.trim();
      where.OR = [
        { username: { contains: searchTerm, mode: 'insensitive' } },
        { fullName: { contains: searchTerm, mode: 'insensitive' } },
        { group: { contains: searchTerm, mode: 'insensitive' } }
      ];
    }

    if (query?.userType) {
      where.userType = query.userType;
    }

    if (query?.group) {
      where.group = { contains: query.group.trim(), mode: 'insensitive' };
    }

    if (query?.role) {
      where.role = query.role;
    }

    if (query?.status) {
      where.status = query.status;
    }

    if (query?.mustChangePassword !== undefined) {
      where.mustChangePassword = query.mustChangePassword;
    }

    const [total, items] = await Promise.all([
      prisma.user.count({ where }),
      prisma.user.findMany({
        where,
        orderBy: { createdAt: 'desc' },
        skip,
        take: limit
      })
    ]);

    const totalPages = Math.ceil(total / limit) || 1;
    return { items, total, page, limit, totalPages };
  }

  async findById(id: string): Promise<UserEntity | null> {
    return await prisma.user.findFirst({
      where: { id, deletedAt: null }
    });
  }

  async findByUsername(username: string): Promise<UserEntity | null> {
    return await prisma.user.findFirst({
      where: {
        username: { equals: username.trim(), mode: 'insensitive' },
        deletedAt: null
      }
    });
  }

  async create(data: CreateUserDto): Promise<UserEntity> {
    const passwordHash = data.password
      ? await bunPasswordHasher.hash(data.password)
      : await bunPasswordHasher.hash('User123!');

    return await prisma.user.create({
      data: {
        username: data.username.trim(),
        passwordHash,
        fullName: data.fullName.trim(),
        userType: data.userType,
        group: data.group.trim(),
        role: data.role || 'VOTER',
        mustChangePassword: data.mustChangePassword !== undefined ? data.mustChangePassword : true,
        phone: data.phone || null,
        createdBy: data.createdBy || null
      }
    });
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
    const existing = await this.findById(id);
    if (!existing) return null;

    return await prisma.user.update({
      where: { id },
      data: {
        username: data.username !== undefined ? data.username.trim() : undefined,
        fullName: data.fullName !== undefined ? data.fullName.trim() : undefined,
        userType: data.userType !== undefined ? data.userType : undefined,
        group: data.group !== undefined ? (data.group === null ? null : data.group.trim()) : undefined,
        role: data.role !== undefined ? data.role : undefined,
        status: data.status !== undefined ? data.status : undefined,
        mustChangePassword: data.mustChangePassword !== undefined ? data.mustChangePassword : undefined,
        phone: data.phone !== undefined ? data.phone : undefined,
        updatedBy: data.updatedBy || null
      }
    });
  }

  async softDelete(id: string, deletedBy?: string): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) return false;

    await prisma.user.update({
      where: { id },
      data: {
        deletedAt: new Date(),
        deletedBy: deletedBy || null
      }
    });
    return true;
  }

  async resetPassword(id: string, newPassword: string, updatedBy?: string): Promise<boolean> {
    const existing = await this.findById(id);
    if (!existing) return false;

    const passwordHash = await bunPasswordHasher.hash(newPassword);

    await prisma.user.update({
      where: { id },
      data: {
        passwordHash,
        mustChangePassword: true,
        updatedBy: updatedBy || null
      }
    });
    return true;
  }
}
