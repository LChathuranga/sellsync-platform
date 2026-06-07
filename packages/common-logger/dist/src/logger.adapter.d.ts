import { LoggerPort } from "./logger.port";
import type { LogLevel } from "./logger.port";
export declare class LoggerAdapter implements LoggerPort {
    private readonly serviceName;
    private readonly minLevel;
    constructor(serviceName: string, minLevel?: LogLevel);
    info(message: string, meta?: Record<string, unknown>): void;
    warn(message: string, meta?: Record<string, unknown>): void;
    error(message: string, error?: unknown, meta?: Record<string, unknown>): void;
    debug(message: string, meta?: Record<string, unknown>): void;
    private write;
    private shouldLog;
}
