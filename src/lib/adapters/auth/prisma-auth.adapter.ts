import type {
  AuthPort,
  AuthPrincipal,
  AuthSession,
  LoginDto,
  TokenLoginDto,
  ChangePasswordDto,
  UserPort,
  VoterEligibilityPort
} from '$lib/modules';
import { isElectionVotingOpen, getElectionVotingBlockReason } from '$lib/modules';
import { prisma } from '$lib/db';
import { bunPasswordHasher } from '$lib/security';
import { ValidationError } from '$lib/errors';

export class PrismaAuthAdapter implements AuthPort {
  constructor(
    private readonly userAdapter?: UserPort,
    private readonly eligibilityAdapter?: VoterEligibilityPort
  ) {}

  async login(credentials: LoginDto): Promise<AuthSession | null> {
    const user = await prisma.user.findFirst({
      where: {
        username: { equals: credentials.username.trim(), mode: 'insensitive' },
        deletedAt: null
      }
    });

    if (!user || !credentials.password) return null;

    const isValid = await bunPasswordHasher.verify(credentials.password, user.passwordHash);
    if (!isValid) return null;

    return await this.createSession(user.id);
  }

  async loginWithToken(data: TokenLoginDto): Promise<AuthSession | null> {
    if (!this.eligibilityAdapter) return null;

    const elig = await this.eligibilityAdapter.findByToken(data.token);
    if (!elig) return null;

    if (elig.hasVoted) {
      throw new ValidationError('Token ini sudah digunakan untuk memilih');
    }

    const election = await prisma.election.findFirst({
      where: { id: elig.electionId, deletedAt: null }
    });

    if (!election || !isElectionVotingOpen(election)) {
      throw new ValidationError(
        election ? getElectionVotingBlockReason(election) : 'Pemilihan untuk token ini tidak ditemukan'
      );
    }

    return await this.createSession(elig.userId, elig.electionId);
  }

  private async createSession(userId: string, electionId?: string): Promise<AuthSession> {
    const user = await prisma.user.findUniqueOrThrow({
      where: { id: userId }
    });

    const token = `session_${crypto.randomUUID()}`;
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 jam

    await prisma.session.create({
      data: {
        token,
        userId: user.id,
        role: user.role,
        electionId: electionId || null,
        expiresAt
      }
    });

    const principal: AuthPrincipal = {
      id: user.id,
      username: user.username,
      fullName: user.fullName,
      role: user.role,
      userType: user.userType,
      group: user.group,
      mustChangePassword: user.mustChangePassword,
      electionId
    };

    return { token, user: principal, expiresAt };
  }

  async verifySession(token: string): Promise<AuthPrincipal | null> {
    const session = await prisma.session.findUnique({
      where: { token },
      include: { user: true }
    });

    if (!session) return null;

    if (session.expiresAt.getTime() < Date.now() || session.user.deletedAt) {
      await prisma.session.delete({ where: { token } }).catch(() => {});
      return null;
    }

    return {
      id: session.user.id,
      username: session.user.username,
      fullName: session.user.fullName,
      role: session.user.role,
      userType: session.user.userType,
      group: session.user.group,
      mustChangePassword: session.user.mustChangePassword,
      electionId: session.electionId || undefined
    };
  }

  async destroySession(token: string): Promise<boolean> {
    try {
      await prisma.session.delete({ where: { token } });
      return true;
    } catch {
      return false;
    }
  }

  async destroySessionsByUserId(userId: string): Promise<number> {
    const result = await prisma.session.deleteMany({ where: { userId } });
    return result.count;
  }

  async changePassword(data: ChangePasswordDto): Promise<boolean> {
    const user = await prisma.user.findUnique({
      where: { id: data.userId }
    });

    if (!user || user.deletedAt) return false;

    if (data.oldPassword) {
      const isValid = await bunPasswordHasher.verify(data.oldPassword, user.passwordHash);
      if (!isValid) return false;
    }

    const newHash = await bunPasswordHasher.hash(data.newPassword);

    await prisma.user.update({
      where: { id: data.userId },
      data: {
        passwordHash: newHash,
        mustChangePassword: false,
        updatedAt: new Date()
      }
    });

    return true;
  }
}
