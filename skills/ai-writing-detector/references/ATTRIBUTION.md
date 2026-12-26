# AI writing detector — engine attribution

## Upstream engine

- Project: [conorbronsdon/avoid-ai-writing](https://github.com/conorbronsdon/avoid-ai-writing)
- Vendored paths: `detector/patterns.js` → `scripts/patterns.js`,
  `detector/validate.js` → `scripts/validate.js`,
  `detector/fixtures/snapshots.js` → `scripts/fixtures/snapshots.js`,
  `detector/fixtures/differential-snapshots.json` →
  `scripts/fixtures/differential-snapshots.json`
- License: MIT
- Vendored engine pin: tip `31c6a9a` (post-`v3.43.0`), absorbed 2026-12-26
- Category research trail: upstream `detector/CATEGORIES.md` (rewritten locally
  as `references/categories.md`)

## Stylometry slice

- Project: [yanstd888/humanizer-lint](https://github.com/yanstd888/humanizer-lint)
- Vendored paths (pin `v1.6.0`):
  `scripts/utils/tokenizer.mjs` → `scripts/stylometry/tokenizer.mjs`,
  `scripts/utils/sanitizer-mapped.mjs` → `scripts/stylometry/sanitizer.mjs`,
  `scripts/utils/metrics-core.mjs` → `scripts/stylometry/metrics.mjs`,
  `scripts/core/analyzer-core.mjs` (rhythm functions) →
  `scripts/stylometry/rhythm.mjs`, `rules/en-slop.json` (stopword list only) →
  `scripts/stylometry/stopwords-en.json`
- License: MIT
- Not vendored: lexical slop packs, compression ratio, score, thresholds, and
  the PASS/FAIL gate. Local reasoning in `references/stylometry.md`.

## This package (not upstream)

| Path | Role |
| --- | --- |
| `scripts/report.js` | Sanitized analyze report (`signals_only`) |
| `scripts/longdoc.js` | Long-document chunking and word-weighted scoring |
| `scripts/longdoc-probe.js` | Behavioral probe for long-document scoring |
| `scripts/engine-fixtures.js` | Verbatim upstream engine fixture suite (413 checks) |
| `scripts/fixtures/snapshots.js` | Verbatim upstream differential-snapshot harness loaded by the fixture suite |
| `scripts/fixtures/differential-snapshots.json` | Committed snapshots the fixture suite compares against |
| `scripts/severity-bands.js` | Static measurement of severity bands and authorship weights |
| `scripts/v3380-probe.js` | Behavioral probes for the v3.38.0 + tip absorb |
| `scripts/v3418-probe.js` | Behavioral probes for the tip 209815c absorb |
| `scripts/v3422-probe.js` | Behavioral probes for the tip 9d5a999 absorb (#422) |
| `scripts/vtip-probe.js` | Behavioral probes for the tip a5d6bae absorb (#140 Unicode out-of-the-box hyphens, U+2028/U+2029 bounded scan) |
| `scripts/v3410-probe.js` | Behavioral probes for the v3.41.0 absorb (#505-#507 tradeoff-free-promise, less-more-reframe and gated negative-parallelism minimizers) |
| `scripts/vtip2-probe.js` | Behavioral probes for the tip 8a588e8 absorb (new types, hard-wrap gate, claim-change warnings) |
| `scripts/vtip3-probe.js` | Behavioral probes for the tip 31c6a9a absorb (#590 figure-with-letters comparison, #522 HTML-block whitespace protection, #603 `--!>` comment end, #529 role-inflation, #619/#621 wrapped inline-code ignore markers) |
| `scripts/analyze.js` | Production CLI |
| `scripts/validate-cli.js` | Validate CLI + JSON schema wrapper |
| `scripts/stylometry.mjs` | Stylometry CLI (measurements only, no verdict) |
| `scripts/stylometry-fixtures.mjs` | Parity and guardrail fixtures for the stylometry slice |
| `scripts/stylometry/*` | Vendored tokenizer, sanitizer, metrics and rhythm rules |
| `scripts/smoke.sh` | Fixture smoke tests |
| `fixtures/` | Deterministic test inputs |
| `references/*` | Limits, examples, relationship, localized categories |

## Self-contained runtime

No separate checkout is required. Node.js >= 18. No npm dependencies.

Upstream-only research assets (hash-only corpus, FP runners, PROOF.md) are not
shipped. See [measurement-notes.md](measurement-notes.md).

## Update rule

1. Diff upstream `detector/patterns.js`, `validate.js`, and category changes
   after the pin in monorepo `SOURCES.md`.
2. Copy engine files into `scripts/` (keep our `report.js` / CLIs / smoke).
3. Refresh `references/categories.md` if types change.
4. Refresh `scripts/engine-fixtures.js` from the new upstream
   `detector/patterns.test.js` (verbatim, keep the provenance header), and
   refresh `scripts/fixtures/snapshots.js` + `differential-snapshots.json` from
   upstream `detector/fixtures/` when the test suite loads them.
5. Run `bash scripts/smoke.sh`, then re-measure the bands with
   `node scripts/severity-bands.js` and update `references/scoring-and-limits.md`.
6. Add a behavioral probe for any rule the release claims to fix or retire.
7. Bump skill `version` (patch for engine pin; minor if report schema breaks).
