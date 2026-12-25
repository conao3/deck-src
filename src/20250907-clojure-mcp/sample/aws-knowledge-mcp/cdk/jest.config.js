module.exports = {
  testEnvironment: "node",
  roots: ["<rootDir>/test"],
  // Resolve the TypeScript sources ahead of the compiled JavaScript beside them.
  moduleFileExtensions: ["ts", "js", "json", "node"],
  transform: { "^.+\\.ts$": "ts-jest" },
};
