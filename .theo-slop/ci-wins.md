# CI execution time

Verified savings per run are 0 seconds. The sole workflow, `.github/workflows/ci.yml`, runs one Clojure job. Queue time is excluded. The local test times in baseline.json cover only the test step and use Java 21. CI uses Temurin 25.

- The cache covers Maven, Git libraries and the sample classpath cache. Its key includes the OS and deps.edn hash, with an OS prefix fallback.
- The job installs the Clojure CLI and clj-kondo via setup-clojure. Lint and test run once each. There is no source build of CI tools, duplicate build, Nix or Cargo invocation, or job serialization flag.
- PR updates cancel older runs for the same PR. The job timeout is 15 minutes.
- All four action references use release tags listed in actions.lock. No workflow edit or lock refresh is required.
