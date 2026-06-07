export declare const LOG_LEVEL: {
    readonly DEBUG: "DEBUG";
    readonly INFO: "INFO";
    readonly WARN: "WARN";
    readonly ERROR: "ERROR";
};
export type LogLevel = (typeof LOG_LEVEL)[keyof typeof LOG_LEVEL];
export declare const LOG_LEVEL_PRIORITY: ReadonlyArray<LogLevel>;
export interface LoggerPort {
    info(message: string, meta?: Record<string, unknown>): void;
    warn(message: string, meta?: Record<string, unknown>): void;
    error(message: string, error?: unknown, meta?: Record<string, unknown>): void;
    debug(message: string, meta?: Record<string, unknown>): void;
}
