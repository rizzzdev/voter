import type { AuthPort } from './port';
import type { AuthPrincipal, AuthSession } from './types';
import type { LoginDto, ChangePasswordDto, TokenLoginDto } from './dto';

export class AuthRepository {
  constructor(private readonly adapter: AuthPort) {}

  async login(credentials: LoginDto): Promise<AuthSession | null> {
    return this.adapter.login(credentials);
  }

  async loginWithToken(data: TokenLoginDto): Promise<AuthSession | null> {
    return this.adapter.loginWithToken(data);
  }

  async verifySession(token: string): Promise<AuthPrincipal | null> {
    return this.adapter.verifySession(token);
  }

  async destroySession(token: string): Promise<boolean> {
    return this.adapter.destroySession(token);
  }

  async destroySessionsByUserId(userId: string): Promise<number> {
    return this.adapter.destroySessionsByUserId(userId);
  }

  async changePassword(data: ChangePasswordDto): Promise<boolean> {
    return this.adapter.changePassword(data);
  }
}
