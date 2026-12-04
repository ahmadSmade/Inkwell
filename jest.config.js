const nextJest = require('next/jest');

module.exports = nextJest({ dir: './' })({
  testEnvironment: 'jest-environment-jsdom',
  moduleNameMapper: { '^@/(.*)$': '<rootDir>/$1' },
  collectCoverageFrom: [
    'lib/**/*.ts',
    'context/**/*.tsx',
    '!lib/prisma.ts',
    '!lib/prismaPostRepo.ts',
    '!lib/api.ts',
  ],
  coverageThreshold: { global: { lines: 70 } },
});