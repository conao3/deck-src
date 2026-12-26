# Stage 1 audit

Full review covers all three decks, both samples, generated code, test suites, build definitions and CI. Findings require independent review. No deletions are proposed.

## 1. Wrapper

`src/20250907-clojure-mcp/sample/clojure-mcp/src/conao3/mcp_sample.clj:9-11`

clojure-version-number delegates directly to clojure-version. Keep it as a teaching example. The MCP deck at main.md lines 156 and 161 demonstrates defining and listing this public var.

## 2. Logging

`src/20250907-clojure-mcp/sample/clojure-mcp/src/conao3/mcp_sample.clj:5-7`

The default classpath emits the greeting at INFO. With :dev, SLF4J reports a missing StaticLoggerBinder and falls back to a no-op logger. The greeting test checks only the return value. Confirm whether development logging is required before changing dependencies.

## 3. Flag rendering

`src/20260307-agent-cockpit/main.md:23,76`

The Org source uses two ASCII hyphens for long options. Markdown exports &ndash; instead, so copied options lose the required double hyphen. Check literal formatting on export.

## 4. Damaged slide text

`src/20260307-agent-cockpit/main.org:66,69`

The Symphony bullets contain a stray https:- prefix and the fragment WORKFLOージェント. Both also appear in main.md at the same lines. Verify the intended wording in the source.

## 5. Placeholder date

`src/20251018-magit-worktree--ox-deck/main.org:14`

The title slide still displays yyyy/mm/dd in main.md line 11. Confirm the event date before publication.

## Test and source checks

Both Clojure assertions can fail on changed return values. The CDK tests check resource count and properties and exercise asset resolution from a temporary directory.

The CDK synthesize helper shares setup across two tests. Generated JavaScript and declarations represent the TypeScript build and the package bin uses the compiled entry point.

No redundant comments, dead legacy paths, duplicated handwritten logic or fixed sleeps identified. No child-process sleeps flagged.
