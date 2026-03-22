type LogLevel = 'debug' | 'info' | 'warn' | 'error'

interface LogEntry {
  timestamp: string
  level: LogLevel
  category: string
  message: string
  data?: Record<string, unknown>
}

const logs: LogEntry[] = []
const MAX_LOGS = 1000

function log(level: LogLevel, category: string, message: string, data?: Record<string, unknown>) {
  const entry: LogEntry = {
    timestamp: new Date().toISOString(),
    level,
    category,
    message,
    data,
  }
  logs.push(entry)
  if (logs.length > MAX_LOGS) logs.shift()

  if (level === 'error') {
    console.error(`[${category}] ${message}`, data ?? '')
  }
}

export const logger = {
  debug: (category: string, message: string, data?: Record<string, unknown>) => log('debug', category, message, data),
  info: (category: string, message: string, data?: Record<string, unknown>) => log('info', category, message, data),
  warn: (category: string, message: string, data?: Record<string, unknown>) => log('warn', category, message, data),
  error: (category: string, message: string, data?: Record<string, unknown>) => log('error', category, message, data),
  getLogs: () => [...logs],
}
