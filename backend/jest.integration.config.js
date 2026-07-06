const baseConfig = require('./jest.config');

/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  ...baseConfig,
  testMatch: ['**/__tests__/**/*.integration.ts'],
  setupFilesAfterEnv: ['<rootDir>/src/__tests__/integrationSetup.ts'],
  maxWorkers: 1,
};
