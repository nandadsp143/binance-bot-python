import { LogEntry } from '../types';

type Listener = (entry: LogEntry) => void;

class LoggerService {
  private listeners: Listener[] = [];
  private logs: LogEntry[] = [];

  subscribe(listener: Listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  log(type: LogEntry['type'], message: string, details?: any) {
    const entry: LogEntry = {
      id: crypto.randomUUID(),
      timestamp: new Date(),
      type,
      message,
      details,
    };
    this.logs.push(entry);
    this.listeners.forEach((l) => l(entry));
    console.log(`[${type.toUpperCase()}] ${message}`, details || '');
  }

  getHistory() {
    return this.logs;
  }
}

export const logger = new LoggerService();