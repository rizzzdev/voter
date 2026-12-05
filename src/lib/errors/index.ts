export class AppError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(message: string, statusCode = 500, isOperational = true) {
    super(message);
    this.name = this.constructor.name;
    this.statusCode = statusCode;
    this.isOperational = isOperational;
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

export class NotFoundError extends AppError {
  constructor(message = 'Resource not found') {
    super(message, 404);
  }
}

export class ValidationError extends AppError {
  public readonly errors?: Record<string, string[]>;

  constructor(message = 'Validation failed', errors?: Record<string, string[]>) {
    super(message, 400);
    this.errors = errors;
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = 'Authentication required') {
    super(message, 401);
  }
}

export class ForbiddenError extends AppError {
  constructor(message = 'Access forbidden') {
    super(message, 403);
  }
}

export class ConflictError extends AppError {
  constructor(message = 'Resource conflict') {
    super(message, 409);
  }
}

interface PotentialPrismaError {
  name: string;
  code?: string;
}

/**
 * Prisma 7's error pretty-printer reads back the ORIGINAL source location that threw
 * (file + surrounding lines) and inlines it into `error.message` as a "codeframe". In a
 * bundled/minified production build that "source" is the minified server chunk itself, so
 * `error.message` ends up containing kilobytes of minified code plus the absolute build path
 * (see e.g. `PrismaClientKnownRequestError` on a unique-constraint violation). NEVER forward
 * a Prisma-family error's `.message` to a client — translate by `.code` instead, or fall back.
 */
function isPrismaError(err: unknown): err is PotentialPrismaError {
  if (!(err instanceof Error)) return false;
  const withCode = err as Error & { code?: string };
  return err.name.startsWith('Prisma') || /^P\d{4}$/.test(withCode.code ?? '');
}

const PRISMA_SAFE_MESSAGES: Record<string, string> = {
  P2002: 'Data dengan nilai unik ini sudah digunakan (contoh: nomor urut atau username yang sama).',
  P2003: 'Data terkait tidak ditemukan atau tidak valid.',
  P2025: 'Data yang dituju tidak ditemukan atau sudah dihapus.'
};

/**
 * Converts a caught error into a message safe to return to an end user. Prisma-family errors
 * are mapped by `.code` (or replaced with `fallback`) to avoid leaking internal source/paths.
 * Any other `Error` (including our own `AppError` subclasses and adapter-thrown domain errors)
 * passes its own message through, since that message was authored by us and is already safe.
 */
export function toSafeErrorMessage(err: unknown, fallback: string): string {
  if (isPrismaError(err)) {
    const code = (err as Error & { code?: string }).code;
    return (code && PRISMA_SAFE_MESSAGES[code]) || fallback;
  }
  if (err instanceof Error) {
    return err.message;
  }
  return fallback;
}
