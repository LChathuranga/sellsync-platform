// Nest injection should use a token so service code does not depend on a concrete logger class.

export const LOGGER_PORT = Symbol("LOGGER_PORT");
