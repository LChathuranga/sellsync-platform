import { DynamicModule, Module } from "@nestjs/common";
import { LoggerAdapter } from "./logger.adapter";
import { LOG_LEVEL, LogLevel } from "./logger.port";
import { LOGGER_PORT } from "./logger.tokens";

type LoggerModuleOptions = {
  serviceName: string;
  level?: LogLevel;
};

@Module({})
export class LoggerModule {
  static forRoot(options: LoggerModuleOptions): DynamicModule {
    const resolvedLevel: LogLevel = options.level ?? LOG_LEVEL.INFO;

    return {
      module: LoggerModule,
      global: true,
      providers: [
        {
          provide: LOGGER_PORT,
          useFactory: () =>
            new LoggerAdapter(options.serviceName, resolvedLevel),
        },
      ],
      exports: [LOGGER_PORT],
    };
  }
}
