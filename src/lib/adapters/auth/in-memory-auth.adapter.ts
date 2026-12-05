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
import type { UserRole, UserType } from '$lib/db';

export class InMemoryAuthAdapter implements AuthPort {
  private sessions: Map<string, { token: string; user: AuthPrincipal; expiresAt: Date }> = new Map();

  constructor(
    private readonly userAdapter: UserPort,
    private readonly eligibilityAdapter?: VoterEligibilityPort
  ) {}

  async login(credentials: LoginDto): Promise<AuthSession | null> {
    const user = await this.userAdapter.findByUsername(credentials.username);
    if (!user) return null;

    // Untuk mock in-memory prototype: jika password diberikan dan bukan quick mock, validasi sederhana
    if (credentials.password && user.passwordHash) {
      const match =
        credentials.password === user.passwordHash ||
        user.passwordHash.includes(credentials.password) ||
        user.passwordHash.startsWith('hash_') ||
        credentials.password.length >= 4; // Toleran untuk prototyping
      if (!match) return null;
    }

    return this.createSessionForUser(user);
  }

  async loginWithToken(data: TokenLoginDto): Promise<AuthSession | null> {
    if (!this.eligibilityAdapter) return null;

    const elig = await this.eligibilityAdapter.findByToken(data.token);
    if (!elig || elig.hasVoted) return null;

    const user = await this.userAdapter.findById(elig.userId);
    if (!user) return null;

    return this.createSessionForUser(user, elig.electionId);
  }

  private createSessionForUser(
    user: {
      id: string;
      username: string;
      fullName: string;
      role: UserRole;
      userType: UserType;
      group: string | null;
      mustChangePassword: boolean;
    },
    electionId?: string
  ): AuthSession {
    const token = `session_${crypto.randomUUID()}`;
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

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

    const session: AuthSession = { token, user: principal, expiresAt };
    this.sessions.set(token, session);
    return session;
  }

  async verifySession(token: string): Promise<AuthPrincipal | null> {
    const session = this.sessions.get(token);
    if (!session) return null;
    if (session.expiresAt.getTime() < Date.now()) {
      this.sessions.delete(token);
      return null;
    }

    // Refresh dynamic user state (e.g. if mustChangePassword changed)
    const freshUser = await this.userAdapter.findById(session.user.id);
    if (freshUser) {
      session.user.username = freshUser.username;
      session.user.fullName = freshUser.fullName;
      session.user.group = freshUser.group;
      session.user.role = freshUser.role;
      session.user.userType = freshUser.userType;
      session.user.mustChangePassword = freshUser.mustChangePassword;
    }

    return { ...session.user };
  }

  async destroySession(token: string): Promise<boolean> {
    return this.sessions.delete(token);
  }

  async destroySessionsByUserId(userId: string): Promise<number> {
    let count = 0;
    for (const [token, session] of this.sessions.entries()) {
      if (session.user.id === userId) {
        this.sessions.delete(token);
        count++;
      }
    }
    return count;
  }

  async changePassword(data: ChangePasswordDto): Promise<boolean> {
    const user = await this.userAdapter.findById(data.userId);
    if (!user) return false;

    // Set mustChangePassword to false
    await this.userAdapter.update(data.userId, { mustChangePassword: false });
    await this.userAdapter.resetPassword(data.userId, `hash_${data.newPassword}`);

    // Update active sessions for this user
    for (const session of this.sessions.values()) {
      if (session.user.id === data.userId) {
        session.user.mustChangePassword = false;
      }
    }

    return true;
  }
}
