import { Injectable } from "@nestjs/common";
import { LOG_LEVEL, LOG_LEVEL_PRIORITY, LoggerPort } from "./logger.port";
import type { LogLevel } from "./logger.port";

@Injectable()
export class LoggerAdapter implements LoggerPort {
  constructor(
    private readonly serviceName: string,
    private readonly minLevel: LogLevel = LOG_LEVEL.INFO,
  ) {}

  info(message: string, meta?: Record<string, unknown>): void {
    this.write(LOG_LEVEL.INFO, message, meta);
  }

  warn(message: string, meta?: Record<string, unknown>): void {
    this.write(LOG_LEVEL.WARN, message, meta);
  }

  error(
    message: string,
    error?: unknown,
    meta?: Record<string, unknown>,
  ): void {
    const safeError =
      error instanceof Error
        ? { name: error.name, message: error.message, stack: error.stack }
        : error;

    this.write(LOG_LEVEL.ERROR, message, { ...meta, error: safeError });
  }

  debug(message: string, meta?: Record<string, unknown>): void {
    this.write(LOG_LEVEL.DEBUG, message, meta);
  }

  private write(
    level: LogLevel,
    message: string,
    meta?: Record<string, unknown>,
  ): void {
    if (!this.shouldLog(level)) return;

    const payload = {
      ts: new Date().toISOString(),
      level,
      service: this.serviceName,
      message,
      ...(meta ? { meta } : {}),
    };

    // Console-only logging
    console.log(JSON.stringify(payload));
  }

  private shouldLog(level: LogLevel): boolean {
    return (
      LOG_LEVEL_PRIORITY.indexOf(level) >=
      LOG_LEVEL_PRIORITY.indexOf(this.minLevel)
    );
  }
}
