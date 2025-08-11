type LogLevel = 'debug' | 'info' | 'warn' | 'error';

interface LogEntry {
  timestamp: string;
  level: LogLevel;
  message: string;
  context?: Record<string, unknown>;
}

const log = (
  level: LogLevel,
  message: string,
  context?: Record<string, unknown>,
): void => {
  if (process.env.NODE_ENV === 'production' && level === 'debug') {
    // Don't log debug messages in production by default
    return;
  }

  const logEntry: LogEntry = {
    timestamp: new Date().toISOString(),
    level,
    message,
    context,
  };

  // In a real app, you might send this to a logging service
  // For now, we just use console.log, but structured
  if (level === 'error') {
    console.error(JSON.stringify(logEntry, null, 2));
  } else if (level === 'warn') {
    console.warn(JSON.stringify(logEntry, null, 2));
  } else if (level === 'info') {
    console.info(JSON.stringify(logEntry, null, 2));
  } else {
    console.log(JSON.stringify(logEntry, null, 2));
  }
};

export const logger = {
  debug: (message: string, context?: Record<string, unknown>) =>
    log('debug', message, context),
  info: (message: string, context?: Record<string, unknown>) =>
    log('info', message, context),
  warn: (message: string, context?: Record<string, unknown>) =>
    log('warn', message, context),
  error: (message: string, context?: Record<string, unknown>) =>
    log('error', message, context),
};

// Example Usage:
// logger.info('User logged in', { userId: '123' });
// logger.error('Failed to process payment', { orderId: '456', error: new Error(' причины ') });
