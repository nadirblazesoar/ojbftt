// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  roots: ['<rootDir>/src'],
  testMatch: ['**/__tests__/**/*.test.ts'],
  moduleFileExtensions: ['ts', 'js', 'json'],
  collectCoverageFrom: [
    'src/**/*.ts',
    '!src/**/__tests__/**',
    '!src/cli.ts',
  ],
  coverageDirectory: 'coverage',
  verbose: true,
};
