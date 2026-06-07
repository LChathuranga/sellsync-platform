"use strict";
// Nest injection should use a token so service code does not depend on a concrete logger class.
Object.defineProperty(exports, "__esModule", { value: true });
exports.LOGGER_PORT = void 0;
exports.LOGGER_PORT = Symbol("LOGGER_PORT");
