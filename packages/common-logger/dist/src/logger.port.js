"use strict";
// Defines the interface all business services depend on (loose coupling).
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOG_LEVEL_PRIORITY = exports.LOG_LEVEL = void 0;
exports.LOG_LEVEL = {
    DEBUG: "DEBUG",
    INFO: "INFO",
    WARN: "WARN",
    ERROR: "ERROR",
};
exports.LOG_LEVEL_PRIORITY = [
    exports.LOG_LEVEL.DEBUG,
    exports.LOG_LEVEL.INFO,
    exports.LOG_LEVEL.WARN,
    exports.LOG_LEVEL.ERROR,
];
