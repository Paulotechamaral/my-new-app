const { dir } = require('console');
const { TestEnvironment } = require('jest-environment-jsdom');
const nextJest = require('next/jest');

const createJestConfig = nextJest({ dir: './' });

const customJestConfig = {
    sertupFilesAfterEnv: ['<rootDir>/jest.setup.js'],
    TestEnvironment: "jsom",
    moduleNameMapper: {
        "^@/(.*)$": "<rootDir>/$1",
    },
};

module.exports = createJestConfig(customJestConfig);