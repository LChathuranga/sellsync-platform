"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LoggerAdapter = void 0;
const common_1 = require("@nestjs/common");
const logger_port_1 = require("./logger.port");
let LoggerAdapter = class LoggerAdapter {
    serviceName;
    minLevel;
    constructor(serviceName, minLevel = logger_port_1.LOG_LEVEL.INFO) {
        this.serviceName = serviceName;
        this.minLevel = minLevel;
    }
    info(message, meta) {
        this.write(logger_port_1.LOG_LEVEL.INFO, message, meta);
    }
    warn(message, meta) {
        this.write(logger_port_1.LOG_LEVEL.WARN, message, meta);
    }
    error(message, error, meta) {
        const safeError = error instanceof Error
            ? { name: error.name, message: error.message, stack: error.stack }
            : error;
        this.write(logger_port_1.LOG_LEVEL.ERROR, message, { ...meta, error: safeError });
    }
    debug(message, meta) {
        this.write(logger_port_1.LOG_LEVEL.DEBUG, message, meta);
    }
    write(level, message, meta) {
        if (!this.shouldLog(level))
            return;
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
    shouldLog(level) {
        return (logger_port_1.LOG_LEVEL_PRIORITY.indexOf(level) >=
            logger_port_1.LOG_LEVEL_PRIORITY.indexOf(this.minLevel));
    }
};
exports.LoggerAdapter = LoggerAdapter;
exports.LoggerAdapter = LoggerAdapter = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [String, String])
], LoggerAdapter);
