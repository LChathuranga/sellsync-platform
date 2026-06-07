"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var LoggerModule_1;
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoggerModule = void 0;
const common_1 = require("@nestjs/common");
const logger_adapter_1 = require("./logger.adapter");
const logger_port_1 = require("./logger.port");
const logger_tokens_1 = require("./logger.tokens");
let LoggerModule = LoggerModule_1 = class LoggerModule {
    static forRoot(options) {
        const resolvedLevel = options.level ?? logger_port_1.LOG_LEVEL.INFO;
        return {
            module: LoggerModule_1,
            global: true,
            providers: [
                {
                    provide: logger_tokens_1.LOGGER_PORT,
                    useFactory: () => new logger_adapter_1.LoggerAdapter(options.serviceName, resolvedLevel),
                },
            ],
            exports: [logger_tokens_1.LOGGER_PORT],
        };
    }
};
exports.LoggerModule = LoggerModule;
exports.LoggerModule = LoggerModule = LoggerModule_1 = __decorate([
    (0, common_1.Module)({})
], LoggerModule);
