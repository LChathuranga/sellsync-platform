import { DynamicModule } from "@nestjs/common";
import { LogLevel } from "./logger.port";
type LoggerModuleOptions = {
    serviceName: string;
    level?: LogLevel;
};
export declare class LoggerModule {
    static forRoot(options: LoggerModuleOptions): DynamicModule;
}
export {};
