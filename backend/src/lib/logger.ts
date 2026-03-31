// ─────────────────────────────────────────────
// Structured JSON logger
// All Lambda functions use this for CloudWatch-friendly output
// ─────────────────────────────────────────────

type LogLevel = 'DEBUG' | 'INFO' | 'WARN' | 'ERROR';

interface LogEntry {
  level: LogLevel;
  service: string;
  requestId?: string;
  message?: string;
  timestamp: string;
  [key: string]: unknown;
}

const configuredLevel = (process.env.LOG_LEVEL ?? 'INFO') as LogLevel;
const levelRank: Record<LogLevel, number> = { DEBUG: 0, INFO: 1, WARN: 2, ERROR: 3 };

function shouldLog(level: LogLevel): boolean {
  return levelRank[level] >= levelRank[configuredLevel];
}

function emit(level: LogLevel, service: string, data: Record<string, unknown>): void {
  if (!shouldLog(level)) return;
  const entry: LogEntry = {
    level,
    service,
    timestamp: new Date().toISOString(),
    ...data,
  };
  // CloudWatch ingests one JSON object per line
  console.log(JSON.stringify(entry));
}

export function createLogger(service: string, requestId?: string) {
  const base = { service, requestId };

  return {
    debug: (data: Record<string, unknown>) => emit('DEBUG', service, { ...base, ...data }),
    info:  (data: Record<string, unknown>) => emit('INFO',  service, { ...base, ...data }),
    warn:  (data: Record<string, unknown>) => emit('WARN',  service, { ...base, ...data }),
    error: (data: Record<string, unknown>) => emit('ERROR', service, { ...base, ...data }),
  };
}

export type Logger = ReturnType<typeof createLogger>;
