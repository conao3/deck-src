# Independent disproof of the Stage 1 audit

Reviewed commit `b75923ee812dd515b8d29f67d3e083a654eb0e53`.

3 survived, 2 disproved, 0 vetoed. Only slide content needs attention.

## 1. Wrapper (disproved)

`src/20250907-clojure-mcp/sample/clojure-mcp/src/conao3/mcp_sample.clj:9-11`

Keep the public zero-argument var. The direct delegation is intentional. In the Clojure sample, test/conao3/mcp_sample_test.clj:10-12 calls it by qualified name and compares it with the running version. The parent deck main.md:156-161 demonstrates its definition and namespace discovery. Inlining would break both the caller and the lesson.

## 2. Logging (disproved)

`src/20250907-clojure-mcp/sample/clojure-mcp/src/conao3/mcp_sample.clj:5-7`

Keep hello and its INFO call. The sample Makefile uses :dev for both REPL and tests. deps.edn adds Kaocha there, and dev/user.clj configures reflection warnings only. Neither the sample README nor the MCP lesson promises a log sink. The test at mcp_sample_test.clj:6-8 checks the returned greeting. Even accepting the Stage 1 binding warning, adding a provider would impose a new dependency without a demonstrated contract failure. The CLI was unavailable for an independent runtime check.

## 3. Flag rendering (survived)

`src/20260307-agent-cockpit/main.md:23,76`

Four option prefixes change in export. Org lines 23 and 73 each contain two ASCII double hyphens. Markdown lines 23 and 76 each contain two `&ndash;` entities. Python html.unescape yields U+2013. Replacing those characters with double hyphens restores both bullet bodies exactly. The README uses main.md for deck apply. Preserve the literal option spellings on export. This check covers the committed input without assuming how a live slide renders.

## 4. Damaged slide text (survived)

`src/20260307-agent-cockpit/main.org:66,69`

Both https:- cron and WORKFLOージェント already appear in the Org bullets and persist at the same lines in Markdown. The complete Symphony link is separate on line 65. The preceding bullet uses the intact word エージェント. These are source defects independent of entity conversion. Confirm the missing wording before regenerating the slide.

## 5. Placeholder date (survived)

`src/20251018-magit-worktree--ox-deck/main.org:14`

The title bullet between the speaker and venue contains literal yyyy/mm/dd in Org line 14 and Markdown line 11. The deck has a specific presentation ID and venue. The placeholder reaches the deck input unchanged. Confirm the date or omit the bullet. The directory name alone is unreliable given the 20260307 deck's 2026/03/06 title slide.

## Scope and safeguards

Static review and text comparisons only. No sample tests or live slide updates were run. Preserve all entries in api-surface.before.txt. The CDK bin uses compiled JS, the stack declarations expose Stack and StackProps, and the stack references the Python handler. Both Jest cases use synthesize, including one after changing directories.

No victim sleeps or fixed waits found in either suite. Preserve all timeout and cancellation behavior. The workflow runs lint and test once each. No actions.lock update is needed.

The flake supplies upstream deck 1.24.8. The baseline measures whole processes with no paired alternative. No deterministic test saving or verified 1.5x gain qualifies.
