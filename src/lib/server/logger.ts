/**
 * Structured JSON Logger for Bun 1.4+ & SvelteKit
 * Outputs single-line JSON logs with sanitized sensitive fields.
 */

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

export interface LogContext {
  requestId?: string;
  userId?: string;
  role?: string;
  action?: string;
  path?: string;
  method?: string;
  statusCode?: number;
  latencyMs?: number;
  [key: string]: unknown;
}

const SENSITIVE_KEYS = new Set([
  'password',
  'passwordhash',
  'token',
  'session_token',
  'authorization',
  'cookie',
  'secret',
  'newpassword',
  'oldpassword'
]);

function sanitize(obj: unknown, depth = 0): unknown {
  if (depth > 5) return '[Max Depth Reached]';
  if (obj === null || obj === undefined) return obj;
  if (typeof obj !== 'object') return obj;

  if (Array.isArray(obj)) {
    return obj.map((item) => sanitize(item, depth + 1));
  }

  const sanitized: Record<string, unknown> = {};
  for (const [key, val] of Object.entries(obj as Record<string, unknown>)) {
    if (SENSITIVE_KEYS.has(key.toLowerCase())) {
      sanitized[key] = '[REDACTED]';
    } else {
      sanitized[key] = sanitize(val, depth + 1);
    }
  }
  return sanitized;
}

class Logger {
  private format(level: LogLevel, message: string, context?: LogContext): string {
    const entry = {
      timestamp: new Date().toISOString(),
      level,
      message,
      ...(context ? (sanitize(context) as Record<string, unknown>) : {})
    };
    return JSON.stringify(entry);
  }

  debug(message: string, context?: LogContext): void {
    if (process.env.NODE_ENV !== 'production') {
      console.debug(this.format('debug', message, context));
    }
  }

  info(message: string, context?: LogContext): void {
    console.info(this.format('info', message, context));
  }

  warn(message: string, context?: LogContext): void {
    console.warn(this.format('warn', message, context));
  }

  error(message: string, context?: LogContext): void {
    console.error(this.format('error', message, context));
  }
}

export const logger = new Logger();
