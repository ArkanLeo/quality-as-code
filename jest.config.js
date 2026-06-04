export default {
  testEnvironment: "node",
  collectCoverage: true,
  collectCoverageFrom: ["src/**/*.js"],
  coverageReporters: ["text", "text-summary", "lcov"],
  // Threshold de cobertura travado pela equipe (ver QUALITY.md).
  // O Jest retorna exit code != 0 se a cobertura ficar abaixo destes valores,
  // o que reprova o job no GitHub Actions.
  coverageThreshold: {
    global: {
      statements: 80,
      branches: 80,
      functions: 80,
      lines: 80,
    },
  },
};
