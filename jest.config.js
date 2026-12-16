/** @type {import('jest').Config} */
module.exports = {
  preset: 'jest-expo',
  testTimeout: 20000,
  setupFilesAfterEnv: ['<rootDir>/jest.setup.ts'],
  collectCoverageFrom: ['src/**/*.{ts,tsx}', '!src/**/types.ts', '!src/test/**'],
  coverageReporters: ['text-summary', 'text', 'lcov'],
};
