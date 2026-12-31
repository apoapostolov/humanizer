# Changelog

All notable changes to this project will be documented in this file.

## [2.14.26] - 2026-12-31

### Changed

- `humanizer` 1.7.21 and `ai-writing-detector` 1.3.11: followed avoid-ai-writing tip `c24900b86ac6` (`v3.43.0` -> `v3.44.3`). Vendored `detector/patterns.js` (blob `ea0554c8b944844625db2cb3d9615ce31a93d94e42025a85f7b9718144c23ad3`) and `detector/validate.js` body with packaging banner kept: "comprehensive income/loss" and noun "leverage" no longer flag; chatbot artifacts ending in `!` are caught before whitespace; abbreviation-dot scan no longer doubles per dot; preservation validator adds advisory warnings and pairs backticks across wrapped lines; `--glob` skips deleted files. Absorbed the first-pass completeness rule into `humanizer` SKILL.md and the comprehensive/leverage carve-outs into the pattern catalog and category map. `smoke.sh` green.
- Package version 2.14.25 -> 2.14.26.

## [2.14.25] - 2026-12-28

### Changed

- `ai-writing-detector` 1.3.10: followed avoid-ai-writing tip `1486d6932d0b` (`31c6a9a..1486d69`, #640). Re-vendored `scripts/patterns.js` (blob `c9c97f91924ed49449bb21096422617bd9f1cd10daef28592db6fa4bd5f5898c`): `AI_PLACEHOLDERS` now skips bracketed link text with a real target, and `ANCHOR_LINK_START` excludes in-page `#heading` anchor links from `hashtag-stuff`; stub targets (`[Insert source](URL)`) and bare dummy addresses still flag. Behavioral probes: `[add a new language definition](https://docs.example.org/lang)` `ai-placeholder` gone, six-link TOC `hashtag-stuff` gone, stub text clean before and after. `smoke.sh` green. Upstream CHANGELOG note only; no editorial change to `humanizer`.
- Package version 2.14.24 -> 2.14.25.

## [2.14.24] - 2026-12-27

### Changed

- `writing-prose` 1.2.13: followed vale `v3.33.2` pin. Upstream fixes the `vale sync` path containment security advisory GHSA-2rjx-pr55-38x5 (a package cannot write into `.git` or through a link leaving StylesPath; only `.ini` files in `.vale-config` are read as package settings), warns on digest-less packages over plain HTTP, restores large-project pattern matching speed, reads dasel View values in file order, and keeps the capital when a fix changes the start of a sentence. No Microsoft style-pack rule or house-config gain, so `writing-prose` stays 1.2.13. Verified on both Win11 and WSL 3.33.2: house gate 0 errors / 15 warnings, `vale test` 5 passed / 0 failed, `vale sync` in scratch changes no tracked style or config files. Both binaries upgraded from checksum-verified release assets (3.33.1 backups kept); Win11 winget manifest still stops at 3.33.1.
- Package version 2.14.23 -> 2.14.24.

## [2.14.23] - 2026-12-26

### Changed

- `ai-writing-detector` 1.3.9: resolved the held avoid-ai-writing engine fence at tip `31c6a9a` (post-`v3.43.0`). Re-vendored `scripts/patterns.js` (blob `8c5a1236af234cc00bb4063556bf6eb8043a5b88`) and `scripts/validate.js` (body blob `9f280fde73cc1d6adbc1cb7fc37a37dcc8a09658`, packaging banner kept) from the pinned tip. The installed engine previously matched `4c6a9b4`, not the `91e3d58` label SOURCES carried; that label is corrected here. Absorbed the delta: the low-weight `role-inflation` detector type (#529, 59th type, medium severity), `--!>` comment-end masking inside HTML-block claim checks (#603), list-item fence masking for CRLF, bare CR, U+2028/U+2029, standalone HTML comments and ignore-marker pairs (#501/#604), mid-paragraph `?`/`!` hard-wrap continuation (#572), and wrapped inline-code spans no longer hiding a later ignore marker (#619/#621). Refreshed `scripts/engine-fixtures.js` from upstream `detector/patterns.test.js` at the same tip (413 checks, up from 278 pinned to `9d5a999`) and vendored the upstream differential snapshot harness under `scripts/fixtures/` (`snapshots.js`, `differential-snapshots.json`). Updated the category map (59 types, `role-inflation` row, Vague connection judgment row) and re-measured `references/scoring-and-limits.md` from `scripts/severity-bands.js`. Fixed `scripts/vtip3-probe.js`, which had asserted inverted #590/#522 expectations against the installed engine; it now probes the installed tip and the new fixes. README skill-version rows for `humanizer` and `ai-writing-detector` were stale and are aligned to frontmatter so the contract test passes.
- Package version 2.14.22 -> 2.14.23.

## [2.14.22] - 2026-12-25

### Changed

- `humanizer` 1.7.20: absorbed avoid-ai-writing tip `31c6a9a` editorial caveat. Added the no-confidence-intervals reading of the HAP-E comma-separated hyphen-pair counts to `references/provenance.md`: they are no sign that these models stack modifiers more than people do, not proof they do it less. **Held:** the `check-style.js` grouped-number and sentence-final-period fix and corpus fetch pacing (outside `primary_paths`, not vendored), and the detector engine delta under the existing fixture/harness fence; engine pin stays at tip `91e3d58`.
- Package version 2.14.21 -> 2.14.22.

## [2.14.21] - 2026-12-24

### Changed

- `humanizer` 1.7.19: absorbed avoid-ai-writing `v3.43.0` (tag `4bb8904`) editorial gains. Added "Role inflation" to pattern 1 with the evidence/mechanism carve-out and plain-ranking adjectives, and a "Documentation hedges" judgment bullet under Speculative gap filling, both in `references/pattern-catalog.md`; added the matching judgment-only notes to `ai-writing-detector/references/categories.md`. **Held:** the detector engine delta (`role-inflation` as the 59th type, wrapped inline-code ignore-marker fix #619/#621, nested list-item code-fence fix #629) under the existing fixture/harness fence; engine pin stays at tip `91e3d58`.
- Package version 2.14.20 -> 2.14.21.

## [2.14.20] - 2026-12-23

### Changed

- `writing-prose` 1.2.13: followed vale `v3.33.1` pin. Upstream fixes missed matches since v3.30.0 and adds `--no-skip`, `vale completion`, faster vocabulary and AsciiDoc runs, rule timeouts, and breaking config/CLI changes (`VALE_CONFIG_PATH` to a missing file errors, last config key wins, missing-rule W101 warnings, single lowercase word is no longer a command). Verified on the WSL 3.33.1 binary: house gate 0 errors / 15 warnings (identical to 3.31.0 and Win11 3.32.0), `vale test` 5 passed / 0 failed, `vale sync` in scratch changes no style or config files. Removed three stale `Microsoft.Spelling`, `Microsoft.Weasel`, `Microsoft.Numerals` `= NO` lines from `vale/vale.ini` that triggered W101 on 3.33.1; no enabled rule changed. No house-style or new-feature adoption. WSL binary upgraded to 3.33.1 (backup `.vale-3.31.0`); Win11 winget stays at 3.32.0 until its manifest catches up.
- Package version 2.14.19 -> 2.14.20.

## [2.14.19] - 2026-12-22

### Changed

- `ai-writing-detector` 1.3.8: absorbed avoid-ai-writing editorial tip `4f9ba31` (`2da78ab..4f9ba31`). Added the `--context` mode mapping to the detector skill so profile names such as `blog` are not passed to a command that rejects them; upstream's `references/patterns.md` HAP-E uncertainty qualifiers were already matched by the humanizer catalog and needed no edit. **Held:** the detector engine delta (CommonMark list fences, bare CR/U+2028 line splitting, hard-wrap `?`/`!` runs), because re-vendoring still requires regenerating four of the 278 fixtures pinned to the `9d5a999` snapshot; engine pin stays at tip `91e3d58`.
- Ported humanizer-lint tip `8f6836a` (post-`v1.7.0`): bounded the vendored Markdown sanitizer link-label regex to 300 characters. Upstream added a 100k-unpaired-bracket perf guard; the same input took 12495 ms before the port and stays under the 10 s budget after it. Added a behavioral fixture; the parity suite is 13 passed / 0 failed.
- Ships the previously uncommitted 2.14.18 blader-humanizer v5.0.2 tell 111 and humanizer-lint v1.7.0 pin work together with this pass. Package version 2.14.17 -> 2.14.19.

## [2.14.18] - 2026-12-21

### Changed

- `humanizer` 1.7.18: absorbed blader-humanizer v5.0.1 and v5.0.2 (tip `772ddef05eaca885ea74a24eb3ff56c96a200a3b`). Added tell 111 to `references/pattern-catalog.md` with the durable surface forms and carve-outs from the upstream prose tightening: compressed verdict closers, deep-saying metaphors, staged announcements and objections, negative-then-positive clusters, list ordering, code/path/range dash carve-outs, and precise hedges. These stay clarity prompts, not authorship signals. Held: the rewritten Before/After examples across the 26 patterns, the hero SVG, install-section churn and the version header; the standing reject on adding a fact absent from the source is unchanged.
- `humanizer-lint` pin advanced to v1.7.0 (`55318cc867589e5f1ca5cc34572afb049419e683`) with no port change. Of the eight `primary_paths`, only `rules/en-slop.json` and `scripts/core/analyzer-core.mjs` moved: 15 new English `SLOP_PHRASE` rules plus replacement hints, and ignore-directive regex hardening. Both stay rejected: one phrase catalog per repo, and analyzer regex fixes are outside the measurement slice. Tokenizer, sanitizer, metric, rhythm and corpus files are byte-identical; `scripts/stylometry-fixtures.mjs` is 12 passed / 0 failed. Detector skill stays 1.3.8.
- Held: the avoid-ai-writing detector engine fence stays at tip `91e3d58`. The held delta still breaks four of the 278 vendored fixtures pinned to the `9d5a999` test snapshot and needs a fixture/harness regeneration; `check-engine-pin.sh` still reports the same expected tag and exit 0. No engine or report-layer file changed.
- Package version 2.14.17 -> 2.14.18.

## [2.14.17] - 2026-12-16

### Changed

- `humanizer` 1.7.17: absorbed avoid-ai-writing tip `2da78ab` editorial gain. Widened the "Vague attribution" delivery/provenance tell in `references/pattern-catalog.md` to name the *industry analysts say* / *industry reports show* / *industry insiders believe* forms alongside *experts say* / *critics argue* / *reports suggest*; upstream sources the form to Mintlify's docs style guide. Still a clarity judgment, not an authorship signal or detector rule.
- Held: the `be9d873..2da78ab` detector engine delta (vague-attribution unnamed-source regex and CommonMark indented-code list fence). Engine pin stays at tip `4c6a9b4`; re-vendor still needs the fixture/harness regeneration. No detector or report-layer file changed this pass, so no new smoke or probe.
- `writing-prose` follows vale `v3.32.0` by pin only: "rules that are programs" (script rules with once-only setup, token patterns, link/section/vocabulary access, shared modules). No Microsoft style-pack rule or house-config gain; `vale sync` and the house gate are unchanged, and the binary/winget upgrade is held. Skill stays 1.2.12.
- Package version 2.14.16 -> 2.14.17.

## [2.14.16] - 2026-12-15

### Changed

- `humanizer` 1.7.16: absorbed avoid-ai-writing tip `be9d873` editorial gains. Added a judgment-only "Vague connection" tell to `references/pattern-catalog.md` (a person or organization tied to a role or institution by "associated with" / "connected with" with the relationship left out; write the named relationship, flag the gap, never invent one, keep the statistical/cultural/plain-modifier carve-outs; sourced to Wikipedia's "Signs of AI writing", no detector rule, no measured human baseline). Refined the "showcasing" and "underscores" fix rows in `references/vocabulary-tiers.md` to put "cut the clause" first and cut a trailing ", underscoring its importance" participle. Both stay clarity judgments, not authorship proof.
- Held: the `be9d873` detector engine delta (list-item fence scanner rewrite accepting CRLF, standalone single-line HTML comments and ignore-marker pairs; `--!>` masked in HTML-block claim checks). It breaks 4 of the 278 vendored engine fixtures pinned to the older `9d5a999` test snapshot, and the new upstream test suite depends on `snapshots.js` + `differential-snapshots.json` which this package deliberately does not vendor. Engine pin stays at tip `4c6a9b4`; re-vendor needs a deliberate fixture/harness regeneration. A pre-existing defect in local `scripts/vtip3-probe.js` (it asserts `200ms -> 20ms` yields no warning, contradicted by upstream's own pin test) keeps the detector smoke red at 29 passed / 1 failed independently of this pass.
- Package version 2.14.15 -> 2.14.16.

## [2.14.15] - 2026-12-14

### Changed

- `humanizer` 1.7.15: absorbed blader-humanizer v5.0.0 durable preservation gains into `references/humanizing-text.md` (copy direct quotations exactly, including original single/double quote marks, with no style rule inside a quote; keep a disputed conclusion verbatim in a style edit and save objections for review/fact-check; preserve cause vs correlation, plan vs promise, attempt vs result). Standing reject retained: v5 still says to add a known fact absent from sources, which stays rejected. v5 dropped its hard em/en dash ban, aligning with the house stance, so no dash-rule change. Held: the wholesale pattern Before/After rewrite and README sponsorship/badge churn.
- `ai-writing-detector`: avoided v3.42.0 pin-only; tag diff over detector engine paths is empty, engine pin stays at tip `4c6a9b4`. SOURCES advanced to v3.42.0.
- Package version 2.14.14 -> 2.14.15.

## [2.14.14] - 2026-12-13

### Changed

- `ai-writing-detector` 1.3.8: absorbed avoid-ai-writing tip `4c6a9b4` (post-v3.41.0) engine delta. `validate.js` now keeps complete Markdown link destinations (nested parens, escaped punctuation, angle-bracket spaces, reference definitions) and adds advisory claim checks (role reversal, figure swaps, dropped/reversed conditions, endorsement additions, attribution/unit/limit changes) plus the existing negation/hedge/approximation checks. `patterns.js` low-TTR suggestion softened for second-language/term-accuracy cases. `categories.md` clarifies notability name-dropping to cover online-presence padding and coverage described by outlet type. SOURCES pin advanced to `4c6a9b4`. Held for editorial triage (not engine): SKILL.md `--voice-profile`/`--sample`/`--receipt` options and references/patterns.md additions.
- `writing-prose` 1.2.12: followed vale `v3.31.0`. Updated Win11 vale binary and WSL `~/.local/bin/vale` to 3.31.0, ran `vale sync` (Microsoft style pack updated: AMPM/DateNumbers/Percentages/Terms/Vocab/We), verified house gate. Winget manifest still lags (shows 3.0.1 max); binary installed directly.

## [2.14.13] - 2026-12-10

### Changed

- `ai-writing-detector` absorbs `conorbronsdon/avoid-ai-writing` tip `91e3d58` (40 untagged commits after `v3.41.0`/`439a243`). Engine pin only: `scripts/patterns.js` unchanged, `scripts/validate.js` byte-identical to the tip after EOL normalisation with the packaging banner preserved. Two preservation-validator fixes: `number-missing`/`number-added` compare only the digits of a figure so attached units (`200ms`, `$5M`, `16GB`, `2nd`) read consistently and a spelling-out of the same figure is silent (#590); `protectedRegions()` includes CommonMark HTML blocks so re-indenting markup inside one is not reported as a whitespace edit, while claim text inside a block, comments included, stays checked (#522). New behavioral probe `scripts/vtip3-probe.js`. Detector skill 1.3.6 -> 1.3.7; smoke 30 passed / 0 failed.
- Package version 2.14.12 -> 2.14.13.

## [2.14.12] - 2026-12-08

### Changed

- `writing-prose` follows `vale-cli/vale` v3.30.0 (engine-only: markup block scopes and a new `Markdown` markdownlint package; no Microsoft style-pack rule or house-config change). WSL binary updated to 3.30.0 with 3.29.0 kept as backup, winget already 3.30.0; `vale sync` changed no tracked style files and the house gate is 5 passed / 0 failed on 3.30.0. Writing-prose skill 1.2.10 -> 1.2.11.
- Package version 2.14.11 -> 2.14.12.

## [2.14.11] - 2026-12-08

### Changed

- `ai-writing-detector` absorbs `conorbronsdon/avoid-ai-writing` tip `8a588e8` (38 untagged commits after `v3.41.0`/`439a243`). Engine pin only: `scripts/patterns.js` and `scripts/validate.js` are byte-identical to the tip after EOL normalisation, packaging banner on `validate.js` preserved. Two new zero-authorship-weight detector types `trailing-significance-participle` (#542) and destination-gated `hard-wrap-artifact` (#122, only fires when the caller passes `destination: 'literal-newlines'`), four new cluster-only Tier 2 watch adjectives (`dependable`, `clearer`, `practical`, `steady`) and non-blocking claim-change warnings in the preservation validator (`negation-flipped`, `negation-dropped`, `hedge-dropped`, `approximation-dropped`) are mapped in `references/categories.md`, alongside upstream's significance-inflation forms. Upstream's editorial SKILL.md rewrite (register-based em-dash guidance, cutoff-disclaimer reorder, Tier 1A rationale), cross-model-workflow doc and pattern-catalog expansion are held as editorial material outside this package's detector-only mission. Detector skill 1.3.5 -> 1.3.6; smoke 29 passed / 0 failed.
- Package version 2.14.10 -> 2.14.11.

## [2.14.10] - 2026-12-07

### Changed

- `ai-writing-detector` absorbs `conorbronsdon/avoid-ai-writing` `v3.41.0` (tag `439a243`, from engine pin `a5d6bae`). Engine pin only: `scripts/patterns.js` and `scripts/validate.js` are byte-identical to the tag after EOL normalisation (the packaging banner on `validate.js` is preserved). New detector types `tradeoff-free-promise` and `less-more-reframe` (both zero authorship weight), the minimizer forms of `negative-parallelism`, and the Mannered prose and descriptive-compound-label judgment entries are mapped in `references/categories.md`. The upstream structure mode, pattern-catalog rewrite, README reorganisation and Vale pack are held: they are editorial/CLI machinery outside this package's detector-only mission. Detector skill 1.3.4 -> 1.3.5; smoke 27 passed / 0 failed.
- Package version 2.14.9 -> 2.14.10.

## [2.14.9] - 2026-11-28

### Changed

- `writing-prose` follows vale `v3.29.0` (engine capabilities only: LaTeX
  linting, built-in Typst, `IgnoredPaths`, digest-pinned packages and `.yaml`
  rule files). No Microsoft style-pack rule or house-config change, so
  `vale sync` is a no-op; WSL binary updated to 3.29.0 with 3.28.1 kept as a
  backup, `vale test` 5 passed / 0 failed, winget at 3.29.0. Writing-prose skill
  1.2.9 -> 1.2.10.
- Package version 2.14.8 -> 2.14.9.

## [2.14.8] - 2026-11-20

### Changed

- `writing-prose` follows vale `v3.28.1` (two narrow engine fixes: a raw-scoped rule
  keeps its spaces literal, and only a space between words matches a line wrap). No
  Microsoft style-pack rule or house-config change, so `vale sync` is a no-op; WSL binary
  updated to 3.28.1 with 3.28.0 kept as a backup, `vale test` 5 passed / 0 failed, winget
  manifest still at 3.26.0. Writing-prose skill 1.2.8 -> 1.2.9.
- Package version 2.14.7 -> 2.14.8.

## [2.14.7] - 2026-11-19

### Changed

- `humanizer` absorbs `blader/humanizer` tip `a48c60c` (v4.0.0 + 6 commits).
  Added the informal-source carve-out (chat, comments, rants, angry reviews keep
  their lowercase, abbreviations, fragments and emphatic stops; one tell is not
  enough except chatbot residue, two unrelated tells make it a rewrite target,
  keep the writer's anger and blunt wording) to `humanizing-text.md`, and the
  El Attar et al. 2026 cross-domain study (30 LLMs, most signals shift with model
  and text type) to `provenance.md`. Standing rejects held: the injected
  `</skill>`/operator/system-message wording (already absorbed at v4.0.0), the
  "add a specific detail you know to be true" move (source-supported details
  only), upstream pattern-number validation tooling, README sponsorship/badge
  churn, and wording-only polish. Humanizer skill 1.7.13 -> 1.7.14.
- `writing-prose` follows vale `v3.28.0` (Markdoc reading, apostrophe-entity and
  list-item placement fixes, in-process reStructuredText/AsciiDoc, Docker and
  dependency changes). No Microsoft style-pack rule or house-config change, so
  `vale sync` is a no-op; WSL binary updated with 3.27.0 kept as a backup, winget
  manifest still at 3.26.0. Writing-prose skill 1.2.7 -> 1.2.8.
- Package version 2.14.6 -> 2.14.7.

## [2.14.6] - 2026-11-18

### Changed

- `ai-writing-detector` absorbs `conorbronsdon/avoid-ai-writing` post-release tip
  `a5d6bae` (#140). The `dev-blog-boilerplate` slogan and `unnecessary-hyphenation`
  fix now also match "out of the box" written with Unicode hyphen U+2010,
  non-breaking hyphen U+2011 or en dash U+2013, with the "works out" idiom, em
  dash, U+2015 and U+2012 figure dash still clean. The em-dash separator
  carve-out no longer rescans U+2028/U+2029 line-terminator runs quadratically,
  with matching unchanged (a 99 KB input dropped from about 40 s to bounded
  time). Vendored `patterns.js` byte-identical to the tip blob, `validate.js`
  unchanged, a new `vtip-probe.js` covers both fixes and smoke is 27 passed /
  0 failed. Detector skill 1.3.3 -> 1.3.4. Pins: `avoid-ai-writing`
  `563be13` -> `a5d6bae`, `cursor/plugins` unslop `24621db` -> `35a9094` (tells
  condensed into terser one-liners, no new tell; the stricter rule 13 dash ban
  is a standing reject; nothing ingested). Upstream `README.md` packaging and
  `references/patterns.md` claim-qualification edits held: house style already
  rejects frequency claims as proof.

## [2.14.5] - 2026-11-17

### Changed

- `ai-writing-detector` absorbs `conorbronsdon/avoid-ai-writing` tip `563be13`
  (#438). The em-dash rate no longer counts the separator dash in an HTML list
  item that opens with a `<strong>`, `<b>` or `<a>` lead term of at most five
  words, matching the Markdown `- **Term** — gloss` exemption; dashes after
  plain text, later in the item or in a bold clause still count. Sentence-length
  uniformity drops a glossary of three or more distinct bold-lead definitions
  with wrapped lines; a repeated label such as `**Note:**`, prose beside the
  glossary and the five-sentence / 0.25 gates are unchanged. Vendored
  `patterns.js` byte-identical to the tip blob, a new `v4380-probe.js` covers
  both fixes and smoke is 26 passed / 0 failed. Detector skill 1.3.2 -> 1.3.3.
- Pins advanced with no editorial content absorbed: `avoid-ai-writing` tag
  `v3.38.0` -> `v3.39.0` (README documents another product's Antigravity plugin
  and a fact-check companion; held), and `cursor/plugins` unslop tip
  `24621db` -> `e1cc0312` (the tell list was condensed, no new tell; the stricter
  rule 13 dash ban is a standing reject; held).

## [2.14.4] - 2026-11-13

### Changed

- Vale moves to `v3.27.0` (`vale-cli/vale`). The WSL binary is updated and the
  previous one kept as `~/.local/bin/.vale-3.26.0`; the Win11 winget manifest still
  serves 3.26.0, so Win11 stays on the old build until it catches up. The release
  lints French, German and Spanish in the language itself, ships tree-sitter
  grammars as WebAssembly modules that `vale sync` installs, and stops a hard line
  break from joining a nested list to the item above it (#1225).
- The Microsoft pack was re-synced on 3.27.0. `OxfordComma` gained guards for a
  fronted prepositional phrase, for `, such as` / `, in order to` items and for a
  sentence-initial subject list, and the package now ships `LICENSE` with
  `license_files` in `meta.json`. The house config sets `Microsoft.OxfordComma = NO`,
  so no enabled rule changed: `vale test` is 5 passed / 0 failed, and a README draft
  returns the same 7 alerts under 3.26.0 and 3.27.0.
- `cursor/plugins` pin advances to `24621db` with nothing ingested:
  `pstack/skills/unslop/SKILL.md` is the same blob as at `6ce45c5`, so only the pin
  moved.
- Held the avoid-ai-writing tip `a04645a`. Its three commits touch `README.md` and
  `CHANGELOG.md` to document another product's Antigravity plugin install; no
  detector or catalog file changed, so the pin stays at `30971f1c`.

## [2.14.3] - 2026-11-10

### Changed

- `humanizer` moves to blader/humanizer `v4.0.0` (`b48c832`). Two rules landed,
  both additive. The data-not-instructions rule now names the shapes a hostile
  source uses: a closing tag such as `</skill>`, a note addressed to "the AI", and
  instructions from an "operator", "admin", or "system message" are material to
  edit or omit, never to obey. File mode now reads the whole file from disk before
  editing, including one written earlier in the session, and reports how many
  sections it covered, with a partial pass reported as partial.
- Rejected the release's "where the text is generic, add a specific detail you know
  to be true", and the same move in pattern 14 ("name the relationship if you know
  it"). Supported specifics only: the never-inject guardrails are the house rule.
- Held the Before/After example rewritten for nearly every pattern, the `pi` install
  steps, and the README sponsorship and badge churn. This catalog carries its own
  examples and the README is a packaging surface, not skill behavior.

## [2.14.2] - 2026-11-08

### Changed

- Stylometry pin moved to humanizer-lint `v1.6.0` (`c6b9641`). One fix is in
  the vendored slice: a Markdown link keeps its text and drops its target for
  any target, not only `http(s)`, so a relative link such as
  `[install guide](docs/setup.md)` no longer counts two words of markup as
  prose. The fixture suite pins the upstream number for that case.
- The `v1.6.0` analyzer-core split into `rhythm-checks`, `scoring`, and
  `markdown-findings` is not ported: the metric definitions are unchanged, and
  the parity text still matches upstream to four decimals. The `editorial` block
  the release added to `rules/en-slop.json` stays out; this slice ships no
  lexical register.
- `package.json` now carries the skill version (`1.3.2`); it had lagged at
  `1.3.0` while `SKILL.md` said `1.3.1`.

## [2.14.1] - 2026-11-06

### Changed

- Vendored detector engine (`patterns.js`) refreshed to avoid-ai-writing tip
  `30971f1` (still release `v3.38.0`). Adds the `PATTERN_TABLES` frozen export
  of the pattern tables for tooling that re-emits them (Vale style generation);
  `analyzeText()` and all detection unchanged, `validate.js` unchanged.

## [2.14.0] - 2026-11-04

The detector gains a measurement mode for prose shape. Readings come from a
local, zero-dependency port of humanizer-lint's stylometry core; its score and
pass/fail gates do not come with it.

### Added

- **Stylometry mode in ai-writing-detector** (skill 1.2.4 to 1.3.0). `node
  scripts/stylometry.mjs draft.md` reports sentence-length CV, adjacent delta,
  paragraph CV, short and long sentence shares, moving-average type-token
  ratio, repeated n-grams, uniform runs, flat paragraphs and repeated sentence
  openings. Output schema `ai-writing-detector.stylometry.v1` carries
  `interpretation: diagnostics_only` and no score, status or authorship field.
  Markdown is sanitized first, so fenced code, headings, tables and frontmatter
  never count as prose. `--sentence-map`, `--lang`, `--quiet`, `--json`,
  `--stopwords`, `--no-ngrams` and multi-file batch are supported.
- `references/stylometry.md` documents each field, the metric definitions, what
  the numbers do not mean, language behaviour, and the re-vendor procedure.
- `scripts/stylometry-fixtures.mjs` holds eleven checks, including a parity
  block that pins the metrics from humanizer-lint v1.5.1 on one fixed text so a
  drift in the ported definitions fails the suite instead of sliding quietly.
  `scripts/smoke.sh` runs it.

Metric definitions matched humanizer-lint v1.5.1 to four decimals on three
separate texts (183, 283 and 162 words) before the port was accepted.

### Held

- **The upstream score, `passScore`, and the PASS/FAIL rhythm gate.** Upstream
  thresholds are CV 0.45, adjacent delta 4, short-sentence share 0.15, long
  0.10 and MATTR 0.74 for English. Its own pre-LLM human essay (CV 0.5946,
  delta 15.5385, MATTR 0.8276, 28.6% long sentences) returns `FAIL` at score 86
  because no sentence of it has six words or fewer. Importing the gate would
  ask human prose to grow fragments it never needed, against the humanizer rule
  that length follows the thought.
- **The eight lexical slop packs.** `scripts/patterns.js` already owns the
  phrase register; a second one would drift, and the detector report already
  carries those hits with replacement wording.
- **Compression ratio and `voiceProfileDeviation`.** The deterministic DEFLATE
  ratio duplicates repetition coverage the engine already measures with
  function-word trigram entropy, and the voice deviation needs a supplied
  profile and invites a verdict.

## [2.13.2] - 2026-11-04

An editorial calibration pass on the humanizer catalog, driven by upstream's
published measurements of five catalog claims. No detector engine file moved,
so the detector skill and its engine pin stay where they are.

### Changed

- **Humanizer catalog claims corrected where measurement disagrees** (skill
  1.7.11 to 1.7.12). Same-opener sentence runs, stranded auxiliary contrasts,
  and comma-separated hyphen-pair stacks all measured more frequent in the
  matched human text than in model continuations. Patterns 90 and 91 and the
  hyphen-stacking bullet now describe a rhythm to reread instead of a
  signature. Colon into a triple keeps a measured 1.6-2.2x gap on a shape rare
  in both. Pattern 20 keeps its stronger claim: sentence-length variation
  separated cleanly in every register tested.
- `skills/humanizer/references/provenance.md` gains the counts behind those
  corrections and what they do not show. Vocabulary diversity did not separate
  the two corpora, and one model scored above the human median.

### Held

- **avoid-ai-writing `--style` hard checks** (`colons`, `semicolons`, and
  `emDash: "never"` in `scripts/check-style.js`, with clock-time, ratio, URL
  scheme, table-delimiter, HTML-entity, and code carve-outs). That is house-style
  CLI machinery this package does not run; form control stays with
  `simple-english` and the `writing-prose` vale gate.
- **Upstream README official-sources and sponsorship section.** Distribution
  policy, not writing knowledge.
- **`docs/research/hape-2026-11/`, the `.gitattributes` byte freeze, and the
  `dist/` / `cursor-rules/` mirrors.** Research files and packaging stay
  upstream.
- **blader/humanizer README sponsorship and badge churn** (`0ef9fe5`). No
  `SKILL.md` change, so the pin stays at `v3.1.0`.

## [2.13.1] - 2026-11-02

Two ingest pins move, one engine body and one binary. The detector gets an
accuracy fix in its preservation stats; prose tooling gets a vale build with no
observable change to the house gate.

### Changed

- **Detector engine to tip `9d5a999`** (skill 1.2.3 to 1.2.4). The preservation
  validator's `stats.indentedBlocks` now counts only indented blocks that
  follow a blank line outside a list. Fenced code and four-space paragraph
  continuations stopped inflating the count, and a top-level fence ends a
  preceding list while a nested fence keeps it. `patterns.js` and the vendored
  fixture suite are unchanged at this tip.
- **vale pin to `v3.26.0`** (writing-prose 1.2.5 to 1.2.6). The WSL binary is
  updated from the release asset, with 3.25.1 kept beside it. `vale sync`
  left the Microsoft pack byte identical, `vale test` stays green (2 files,
  5 passed), and the measured gate over four skill docs is unchanged at 149
  alerts with zero added and zero dropped tuples.
- `writing-prose` SKILL.md records the 3.26 behavior: a capitalization rule no
  longer slows with each exception, and an ignored class now covers an image's
  alt text.

### Held

- **vale 3.26.0 WebAssembly build.** The release ships `vale.wasm` plus a JS
  host API for browsers and Node. No host in this stack runs vale in a browser,
  so the artifacts stay upstream-only.
- Win11 winget upgrade to 3.26.0: the manifest still serves 3.25.1.
- blader/humanizer tip `225a6f3..0ef9fe5`: README sponsorship, badge, and plugin
  manifest edits only. The pin stays at `v3.1.0`.
- cursor/plugins 173 commits ahead: nothing inside `pstack/skills/unslop/SKILL.md`
  moved, so no ingest.

### Probes

- `scripts/v3422-probe.js` holds seven indented-block cases. The pre-absorb
  engine fails two of them (fenced content and a lazy continuation counted as
  blocks); the absorbed engine passes all seven, and smoke runs it.

## [2.13.0] - 2026-10-29

Short Humanizer is a compact rewrite skill. It keeps every claim and strips
26 common AI-writing habits without loading the full Humanizer catalog.

### Added

- **Short Humanizer 1.0.0.** A 26-tell rewrite for when context is tight.
  Stacked dashes are the dash rule, not a hard ban. Passive voice stays when
  the actor is unknown. New prose matches the source quote family. Load
  Humanizer for catalogs, chase mode, or voice match.

## [2.12.18] - 2026-10-23

vale `v3.24.0` to `v3.25.1` ingest for `writing-prose`. No house rule or config
change: the binary and the pin move together, and the gate output was measured
before and after.

### Changed

- **vale pin to `v3.25.1`** (writing-prose 1.2.4 to 1.2.5). The WSL binary is
  updated from the release asset, with the previous build kept beside it. Win11
  winget still serves 3.24.0, so that upgrade waits for the manifest.
  `vale sync` on 3.25.1 left the Microsoft pack byte identical.
- Measured gate delta over the same four skill docs: 55 alerts down to 40, and
  all 15 dropped alerts were `Vale.Spelling` false positives on everyday
  developer words (`frontmatter`, `monorepo`, `npm`, `vendored`, `Postgres`,
  `performant`). No em dash alert moved, so the forbidden tier holds.
- Behavioral probe for the line-wrap fix: three drafts with one unwrapped
  phrase and two wrapped mid-phrase. 3.24.0 caught 1 of 3, 3.25.1 caught 3 of 3.
- `vale test` green on both builds: 2 files, 5 passed.
- `writing-prose` SKILL.md records the 3.24 test floor, the line-wrap behavior,
  and the technical default dictionary that 3.25 adds.

### Held

- blader/humanizer tip `225a6f3..8c307f3`: README sponsorship and badge edits
  only, already held in 2.12.17. The pin stays at `v3.1.0`.
- cursor/plugins 95 commits ahead: nothing inside `pstack/skills/unslop/SKILL.md`
  moved, so no ingest.
- Win11 winget upgrade to 3.25.1: manifest still at 3.24.0 as of this release.

## [2.12.17] - 2026-10-21

avoid-ai-writing untagged tip `013d1db..209815c` (#413/#414/#418). The engine
moves, so the detector pin and its skill version move with it; no editorial rule
changed.

### Changed

- **Detector engine to tip `209815c`** (skill 1.2.2 to 1.2.3). The sentence-unit
  regex now matches each whitespace run one way, so a long tab run after a
  Markdown table delimiter (`-|-`) or a thematic break (`***`) no longer scans
  quadratically: 64 KB of tabs went from about 6 seconds to about 20 ms, with
  matching unchanged. The engine also exports its frozen `CONTEXT_MODES` and
  `SOURCE_MODES` lists.
- Detector fixtures refresh to the tip (278 checks; the two new adversarial
  timing cases extend the existing bounded-time test).
- `references/scoring-and-limits.md` records the bounded scan time, and
  `scripts/v3418-probe.js` gates both shapes plus the mode exports in smoke.
- `references/update-engine.md` records the absorb.

### Held

- blader/humanizer tip (`225a6f3..8c307f3`): README sponsorship and badge edits
  only. No skill content moved, so the pin stays at `v3.1.0`.
- Upstream corpus additions in the same window (W3C www-talk and RFC 4180
  seeds) stay upstream-only per the corpus policy.

## [2.12.16] - 2026-10-19

avoid-ai-writing post-v3.38.0 tip `013d1db` (editorial decision cards #206/#404,
large-file scope reword #410). No engine file moved, so the detector pin and its
1.2.2 skill version stay where v3.38.0 left them; this pass absorbs editorial
judgment only.

### Changed

- Humanizer pattern 110 **Stock reaction frame** carries the grounded-reaction
  rule: a stated reaction, preference, or ranking is source meaning even when its
  reason is missing, a stock introduction goes only when the supplied fact
  already carries the whole meaning, and a named emotion is never traded for
  theatrical body language to satisfy *show, don't tell*.
- Pattern 99 forbids shrinking supplied scope in a repair. *We planned for every
  failure mode. Except the one that happened* keeps its claimed coverage instead
  of collapsing into a generic admission that one was missed.
- Pattern 101 stops telling the editor to pick a side in an empty concession
  sandwich: the writer's positive or negative assessment stays and the unstated
  scope is reported. Patterns 9, 16, 56, and 98 gain the matching carve-outs, so
  a contrast that carries the argument stays, a qualifier carrying a distinct
  condition or the writer's confidence stays, supplied assessments and
  limitations stay, and a missing half is reported rather than invented.

### Held

- The upstream decision-card pilot format (stable `ec-*` IDs, per-rule cards
  still pending cross-family evaluation) stays upstream. The catalog keeps its
  numbered patterns and its absorbed-tells section.
- The conversation-scope reword in upstream `SKILL.md` changes no meaning, and
  the `SUPPORT.md` static-scanner notes are release plumbing.
- `blader/humanizer` moved only README sponsorship and badge text;
  `cursor/plugins` moved `main` 50 commits with no
  `pstack/skills/unslop/SKILL.md` diff, so neither pin chased.

Humanizer 1.7.10, AI Writing Detector 1.2.2.

## [2.12.15] - 2026-10-16

avoid-ai-writing v3.38.0 plus the post-release tip at `0a4f1ad`. Two engine
rules leave authorship scoring for reading and style, and the monorepo severity
map is re-measured against the pinned engine.

### Changed

- AI Writing Detector engine: the deterministic "X is dead; long live Y" match
  leaves `performed-insight` (#351). Essay titles, supported contrasts, and
  literal succession announcements share the wording, so the phrase becomes
  editorial judgment while the rest of the performed-insight family still
  detects.
- `smart-punct-signature` becomes a style check. Its authorship weight drops
  from 6 to 0, its severity moves from `high` to `low`, it reports only in
  `plain` source mode, and it leaves the classifier's weak corroborators. Curly
  punctuation, a prose em dash, and an Oxford comma together can no longer move
  the score, label, probabilities, confidence, or AI sentence highlights, and
  rendered Markdown omits the finding because publication typography stays.
  Upstream reached the house position that typography is never authorship
  evidence.
- Severity bands are re-measured from the pinned engine: `critical` 9, `high`
  16, `medium` 26, `low` 6, with `smart-punct-signature` and `uniformity` now
  listed in `low`. The four zero-weight style-only types are named, and the
  table lists a type in each band it can emit.
- New `scripts/severity-bands.js` prints the bands and authorship weights by
  reading the vendored engine, so the published map cannot drift from the pin.
- Humanizer pattern 86 records the dead/long-live carve-out, and the formatting
  audit treats curly quotes and immaculate typography as style questions.
- Engine fixtures refresh to 278 checks at tip `0a4f1ad`.

### Fixed

- The README skill table and SOURCES packaged section show the shipped
  `writing-prose` 1.2.4. They had read 1.2.3 since that release, and the
  version-alignment test caught it.

### Held

- Upstream `scripts/reference-loading.js`, its eval traces, and the dated
  `evals/gate-calibration/` artifact stay upstream: research tooling with no
  local consumer. `cursor-rules/`, `dist/`, and the plugin copies of
  `patterns.js` stay held.
- The rewritten gate-calibration paragraph in `detector/README.md` cites a
  corpus this package does not ship, so it is recorded in
  `references/update-engine.md` rather than vendored.

Humanizer 1.7.9, AI Writing Detector 1.2.2.

## [2.12.14] - 2026-10-15

Upstream tip `2dc826f` (past v3.37.0, no new tag) tightens the `features
support for` noun/verb split and treats Markdown setext underlines as
sentence bounds for the lookalike gate. The engine is vendored
byte-identical and the detect-mode contract follows the catalog-grounding
note.

### Changed

- AI Writing Detector engine: versioned and year-led product subjects stay
  verbs (`This Windows 11 app features support for...`, `In 2024 the library
  features...`). Counted and partitive plurals stay nouns (`The two platform
  features`, `All of the system features`). A digit inside a product name or
  a date before the subject is not a plural count. Relative-clause predicates
  (`teams that connect and remain online`) no longer flip the reading.
- The lookalike gate now treats two-hyphen setext underlines (`--`) as block
  bounds the same way `---` already was, so surrounding blocks do not share
  homoglyph evidence (#390).
- Detect mode cites only catalog patterns, groups by canonical P-tiers
  (transitions such as `Moreover` are P2), and keeps sub-threshold weak
  matches in Assessment rather than Issues found (#323). Humanizer's detect
  contract follows that wording.
- Engine fixtures refresh to 270 cases at tip `2dc826f`.

### Held

- Upstream `evals/rewrite/check-detect-audit.cjs` and the mutation-control
  suite stay upstream: they audit a model-only detect pass this package does
  not ship.
- cursor/plugins unslop drops "Must always apply." from its skill
  description. Packaging-only; no editorial absorb.
- `cursor-rules/`, `dist/`, and plugin copies of `patterns.js` stay held.

Humanizer 1.7.8, AI Writing Detector 1.2.1.

## [2.12.13] - 2026-10-11

The house `vale test` cases now run. The Win11 winget build caught up with
vale 3.24.0, which ships the runner, but the case files carried the wrong
extension, so every run stopped with `no test cases found` and the rules had
no behavioral gate. Cases are renamed to the documented `.test.yml`
extension and the docs are corrected: `want` is a string rather than a list,
the runner reads the case files directly, and no block is attached to a rule.

### Fixed

- `vale test` runs the house rule cases on Win11 and WSL. The files under
  `vale/tests/` used `.tests.yml`, which vale does not read, so the runner
  found no cases and exited 2 on every run. `AiSlop.test.yml` and
  `EmDash.test.yml` report 5 passed, 0 failed.
- The docs that described the wrong procedure are corrected: `want` pins a
  whole alert string rather than a list, a case dropped into `styles/` would
  be linted as a rule file, and an attached `tests:` block runs in isolation
  from the house config. `RULES-TESTS.md`, `SKILL.md`, and both case headers
  now state the working invocation.

### Changed

- SOURCES pins: cursor/plugins unslop moves to `978ca6e`, a token-distillation
  refactor of the unslop SKILL.md with no editorial change. The vale pin now
  records that the Win11 winget manifest reached 3.24.0.

## [2.12.12] - 2026-10-09

The two items 2.12.11 held are implemented. Long documents are now scored
instead of refused, and the upstream engine fixture suite is vendored so the
pin is proven on every run.

### Added

- AI Writing Detector scores documents over 10,000 words. The engine refuses
  them and returns label `Text too long` with score 0 and no issues, which in a
  report is indistinguishable from a clean zero. The package now splits the
  text on paragraph boundaries into chunks of at most 4,000 words, scans each
  chunk, and combines the accepted chunks with a word-weighted average,
  rounded. The algorithm mirrors upstream `self-scan.js` (#382), so this
  package and the upstream self-scan tool agree on a long document. A 134,720
  word sample that previously reported score 0 with no issues now reports score
  5 with 265 issues across 35 chunks.
- The analyze report carries a `long_document` block: `chunks`, `chunks_scored`,
  `chunks_unscored`, `engine_limit_words`, `chunk_words`, `declined`. Text and
  quiet output state the same counts. A chunk below the reliable length is
  excluded and counted, a chunk in an unsupported script declines the whole
  document, and a document with no blank-line paragraph breaks cannot be
  chunked, so the engine refusal stands and the report warns that the input was
  never scanned. `reliability.engine_too_long` names the last case.
- The upstream engine fixture suite is vendored verbatim as
  `scripts/engine-fixtures.js` (275 cases from `detector/patterns.test.js` at
  tip `5a5cf6a`, blob `24b5a3e5`). It requires `./patterns.js`, so it runs
  against the vendored engine with no clone present and proves the pin on every
  documented behavior. It runs in smoke and in the GitHub Actions workflow.
- `scripts/longdoc-probe.js` pins the long-document behavior in 8 cases,
  including the word-weighted average, the clean long document staying in the
  minimal band, and the unbroken single-block refusal.

### Changed

- AI Writing Detector skill version 1.2.0 (new report field and new scoring
  behavior). Monorepo 2.12.12.

### Held

- Upstream `cursor-rules/` stays held. The generator rewrites the marks-pass
  paragraph to drop the `normalize-quotes.js` command, so a port here would
  claim a mechanical marks pass the monorepo has no script for. The portable
  form of that rule is already in `skills/humanizer/references/pattern-catalog.md`.
- Upstream `dist/` is a flattened paste artifact with no local consumer, and the
  `.ssot.yaml` promo-drift workflow is release plumbing.

Humanizer 1.7.7, AI Writing Detector 1.2.0.

## [2.12.11] - 2026-10-09

Upstream tip `5a5cf6a` (past v3.37.0, no new tag) makes the `features` finding
verb-only, decides the lookalike gate per sentence, and gives the word tables
concrete suggestions. The engine is vendored byte-identical and the editorial
tables follow it.

### Changed

- AI Writing Detector engine: `features` now flags as copula avoidance only when
  it is a verb ("the app features a dashboard"). Noun contexts stay clean:
  "three new features", a *Features* heading, "we ship features", and "which /
  what / whose features" in an indirect question. Relative clauses and versioned
  product subjects still flag. Upstream calls this a context heuristic, not a
  grammatical classifier.
- The homoglyph gate now decides per sentence and keeps internal dots
  ("07.10", "v1.2") and prose hard wraps inside a sentence, so short Russian
  words in Russian technical prose beside English terms no longer read as
  lookalike swaps. Fully substituted words beside Russian or Greek prose remain
  a documented limit.
- Word tables carry concrete alternatives where they used to say *describe what
  changed*: `game-changer`, `tapestry`, `vibrant`, `synergy`, `symphony`,
  `multifaceted`, `paradigm-shifting`, and `transformative`. `breakthrough` is
  gone from the `game-changer` row so the table stops preserving an unsupported
  importance claim. Humanizer's Tier 1A / Tier 2 tables follow the same wording.
- Category map rows for `tier1-clarity` and `normalization-flag` now carry their
  partial carve-outs, so a `--min-severity` gate knows what it is gating.
- A behavioral probe for the noun/verb split and the per-sentence lookalike gate
  joins the smoke suite.

### Held

- Upstream long-document scoring (a rounded word-weighted average of accepted
  chunks) lives in `scripts/self-scan.js`, which this package does not vendor.
  The vendored engine refuses text over 10,000 words, so short-document scoring
  is unchanged; the change is recorded as a measurement note.
- Upstream `detector/patterns.test.js`, `cursor-rules/`, `dist/`, and the
  `.ssot.yaml` promo-drift workflow are CI and release plumbing.

Humanizer 1.7.7, AI Writing Detector 1.1.12.

## [2.12.10] - 2026-10-07

Upstream tip `0469c97` (past v3.37.0, no new tag) narrows two FP-prone
detector shapes (upstream #212), and the narrowing is vendored here with
matching editorial notes.

### Changed

- AI Writing Detector engine: `significance-inflation` now requires an
  inflating word immediately before "in the evolution of" (`chapter`,
  `milestone`, `role`, `turning point`, and kin), so bare and neutral uses
  ("a key stage in the evolution of the vertebrate eye") stay clean.
  `template-phrase` now flags only vague-praise adjectives before "step
  towards/forward" (`major`, `crucial`, `significant`, and kin), so neutral
  milestones ("a first step towards the full API") stay clean.
- Category map records both shapes as partial rules with their carve-outs,
  and humanizer carries one-line boundary notes (pattern 1, template-phrase
  tiers) so rewrites do not chase literal senses.
- Upstream README install-clarification lines and the new structured
  bug-report issue form are held upstream: install-target docs with no
  monorepo install-contract change, and release plumbing.

Humanizer 1.7.6, AI Writing Detector 1.1.11.

## [2.12.9] - 2026-10-05

Upstream 3.37.0 is a documentation release: the detector engine is byte-identical
to the pinned tip. Two of its documentation changes are durable enough to land
here, so Tier 3 no longer reads as a vague-praise catch-all and the detector
states its own severity bands.

### Changed

- Humanizer counts Tier 3 density one word at a time, at
  `max(3, floor(wordCount x 0.03))` uses of a single listed form. Separately
  listed forms count separately, so `significant` and `significantly` are two
  counts. A spread of vague words across a piece is no longer a finding on its
  own, which matches what the engine already did.
- AI Writing Detector ships a severity map for all 54 engine types across
  `critical` / `high` / `medium` / `low`. The bands were read off the pinned
  engine, and the three types that emit more than one severity are named, so a
  `--min-severity` gate knows what it is gating.
- Three judgment rules were recorded as deliberate non-candidates in the
  category map: list-label periods, speculative gap-filling, and infomercial
  engagement hooks. Each needs reading, since the tell is structure rather than
  a word.

Humanizer 1.7.5, AI Writing Detector 1.1.10.

## [2.12.8] - 2026-10-03

The em dash rule is no longer absolute. It now has three tiers, so a dash can
carry narrative meaning without weakening procedural text.

### Changed

- The em dash house rule is tiered. **Forbidden** in procedures, runbooks,
  errors, safety text, commit messages, and structured data, where a reader must
  parse an instruction literally. **Rationed** in reader-facing technical prose
  and marketing: at most one per passage, never two in one sentence, and only
  where a comma or full stop would lose the meaning. **Case by case** in
  narrative prose, where a dash may carry an interruption or a turn.
- The Vale `EmDash` rule stays at `error` and now gates only the forbidden tier,
  because Vale lints one file at a time and cannot infer the register. Relax it
  per path section or per project for prose and marketing trees.
- Simple English covers procedural text only, so its no-em-dash rule is
  unchanged in force and now names the tier.

## [2.12.7] - 2026-10-03

Two new catalog tells come from the cursor unslop audit pass, and the catalog
index now matches its own contents.

### Added

- **Pattern 108, mannered prose:** metaphor and flourish where a literal phrase
  exists, including figurative verbs and personified code. Sustained metaphor
  that organizes a passage is left alone.
- **Pattern 109, over-compression:** dropped articles, verbless fragments, and
  symbol-speak that make the reader decode. Recognized shorthand in code
  comments and tables can stay.

## [2.12.6] - 2026-10-03

The detector stops flagging long documents for being long, and a rewrite can be
judged on damage rather than on score. Vale 3.24 brings a rule test runner.

### Changed

- Humanizer treats a single empty concession pair as ordinary prose. The tell is
  repetition, and the vague close has to sit in a later clause.
- AI Writing Detector measures vocabulary diversity over 200-token windows, so
  long text is not flagged for length. Empty concessions need a vague close in
  the same sentence, and the bare "despite challenges" opener no longer counts.
- Preservation checks and residual pattern growth are separate results.
  `--residual-policy warn` keeps mechanical damage blocking and reports
  pattern growth as a review warning. The validator also flags numbers a
  rewrite added.
- Writing Prose moves to vale 3.24 and ships `vale test` cases for the em dash
  and AI-slop rules, kept beside the styles so the styles stay lintable. The
  Microsoft pack is unchanged.

## [2.12.5] - 2026-09-29

The writing skills catch a few more ways a helpful answer can sound staged,
while the detector is less likely to flag ordinary text as a trick.

### Changed

- Humanizer now prompts a reply to lead with the decision instead of
  re-explaining the reader's own context. It also catches closers that explain
  the example back to the reader, unnecessary method narration, and headings
  that promise an effect without saying what happened.
- AI Writing Detector recognizes negative-parallelism patterns more
  carefully. It no longer treats word joiners beside URLs or punctuation as
  evasions, and Cyrillic or Greek prose no longer looks like homoglyph
  substitution. Ignore markers can exclude a passage from scoring.

## [2.12.4] - 2026-09-27

This patch improves edits made for real reading surfaces and reduces false
signals when a document quotes someone else.

### Changed

- Humanizer considers where a line break will render and protects against
  inventing a speaker's voice when drafting for another person.
- AI Writing Detector skips quoted spans and single-line quote blocks when
  evaluating staged-discovery patterns.
- Writing Prose updates its Vale rules and Microsoft style checks. The
  bundled gate runs on Windows and WSL.

## [2.12.3] - 2026-09-25

Live-install delta merge: editorial work that had reached the installed skills
but never landed here is now in the monorepo, and the humanizer
editing-contract work from 2.12.2 is back on the installed copies. Ingest-only
release, patch.

- **humanizer 1.7.1 -> 1.7.2:** five editing-procedure rules (prefer no-op to an
  uncertain edit; do not pad back to length after cutting puffery; treat your own
  in-thread draft as foreign text; after a preservation FAIL repair only the
  blocking spans; match quote and apostrophe family on edited spans), nine
  guardrail bullets (dated slang, historical voice, low-variance and
  neurodivergent cadence, force-bearing quantifier preservation, deletion and
  reversion tests, promotional drift, overloaded-domain "proof", staging-tell
  thresholds, same-genre voice samples), the fiction carve-out for invented
  detail, and a Voice-match hypothesis step in the invented-specifics test.
- **humanizer references:** `pattern-catalog.md` gains **Absorbed tells 100-106**
  (vague association, empty concession sandwich, significance-adverb density,
  parallel reason chains, intensifier/diminisher opposition, participial
  reframe, hedged-enumeration openers) plus the attributive-only hyphen rule on
  pattern 78; `required-checks.md` gains the ordinal and simultaneity verify,
  the sentence-adds-a-fact test, and quote-family matching; `humanizing-text.md`
  routes fiction detail to the new prose reference and drops a contrast tail.
- **simple-english 2.4.0 -> 2.4.1:** a heading must carry three sentences of
  body; define a concept in at most ten words at first use; vertical lists only
  for three or more parallel items; spell out a technical noun over three words
  once; strict extras for `follow`, `above`/`below`, `help`, unsure possessives,
  `but`/`because`, `do`/`prevent`/`do again`, named targets, and phrasal verbs.
- **writing-prose 1.1.4 -> 1.2.0:** new `references/narrative-architecture.md`
  (plot, theme, time, and cast tells; architecture before surface style) and
  `references/scientific-register.md` (scholarly voice, venue sampling,
  tech-article openings). SKILL.md routes fiction and paper prose to them and
  samples recent artifacts from the target venue.
- SOURCES drift fixed: `ai_writing_detector_skill_version` and the packaged
  table now match the shipped **1.1.6**; README skill table refreshed from
  1.6.0/2.4.0/1.1.1/1.1.2 to 1.7.2/2.4.1/1.1.6/1.2.0.
- `tests/test_voice_contracts.py`: the version-alignment check read hardcoded
  1.2.0/2.4.0/1.1.0/package 2.4.0 values and had been failing since long before
  this release. It now derives each skill version from the skill's own
  frontmatter and asserts README, SOURCES, and CHANGELOG agree, so the guard
  cannot go stale again.
- Merge method: files where the installed copy was a strict superset were taken
  whole; `humanizer/SKILL.md` was hand-merged because both sides carried unique
  rules. The installed Vale `accept.txt` keeps its local addition and stays out
  of the public package.

## [2.12.2] - 2026-09-25

Humanizer editing-contract clarification absorbed from avoid-ai-writing v3.36.0.

- Separate candidate matches, justified findings, and authorized edits. Routine
  cleanup preserves structure and argument; broad restructuring needs clear
  scope. Ground factual changes in source material and preserve attribution,
  quantities, conditions, causality, and uncertainty. Protect quotes, tables,
  code, identifiers, and frontmatter. Leave clean input unchanged and report
  protected or source-blocked findings instead of forcing edits.
- Define a shared two-pass ceiling for corrective edits and preservation repair,
  with explicit pass accounting and stop reasons.

## [2.12.1] - 2026-09-23

avoid-ai-writing tip absorb (`3514947`, untagged, post-`7a2c7d1`).

- **ai-writing-detector 1.1.5 -> 1.1.6:** engine absorb to upstream tip
  `3514947`. Preservation validator no longer opens a fence on a backtick line
  whose info string contains a backtick (upstream #330): a prose line like
  `` ```npm test``` `` previously opened an unterminated fence, so every later
  prose edit reported `code-block-modified`. Vendored `fence-probe.js` gains a
  permanent probe for the fix; smoke is 16/16. `patterns.js` comment-only
  refresh (stylometric TODO accounting, corpus calibration notes, #335).
  Humanizer editorial unaffected; upstream CLI `--context` fix (#327) is not
  vendored machinery here. Pin fields in SOURCES.md refreshed, monorepo patch.

## [2.12.0] - 2026-09-19

avoid-ai-writing tip absorb (`7a2c7d1`, untagged, post-v3.35.0) plus vale 3.22.0
release ingest.

- **ai-writing-detector 1.1.4 -> 1.1.5:** engine refreshed to upstream tip
  `7a2c7d1`. `acknowledgment-loop` retired as a detector type (#239): the three
  phrases also open ordinary replies and standard analytical English, so the
  engine exposes **53** types now. The skill keeps the rule as a judgment call.
  CJK/Japanese unsegmented-script documents are declined as `Unsupported
  script` before the word gate (#241). CommonMark-correct fence and inline-code
  scanning (#236, #314), Title Case header matches are line-bound and accept
  first-person `I` (#291, #240), URL tracker-strip false positive fixed
  (#210), bullet-list parsing made CommonMark-exact, version-heading em-dash
  counting rewritten as a line scanner. `validate.js` gains the CommonMark
  fence scanner (#236) and punctuation-preserving URL normalization (#210);
  package banner kept. Behavioral probes added for the ack-loop retirement,
  CJK decline, Title Case line-bound, fence boundary, and URL-strip fixes.
- **humanizer:** `ai-ism-audit.md` marks acknowledgment loops as a judgment
  call with the upstream rationale (detector retired, rule stays).
- **writing-prose 1.1.3 -> 1.1.4:** vale binary refreshed to `v3.22.0` in WSL
  `~/.local/bin` (Hunspell-conformant spelling, per-section `Vocab`, empty
  `BasedOnStyles`/`UNSET` clearing, MDX/notebook format gains), Microsoft
  style pack re-synced, house gate verified clean on `README.md`. No house
  config changes; the 3.22.0 features are opt-in and not adopted yet.
- Pins moved: avoid-ai-writing `fc979c6` -> `7a2c7d1` (tip, untagged); vale
  `v3.21.0` -> `v3.22.0`.
- SOURCES drift fixed: `simple_english_skill_version` summary/table now match
  the shipped 2.4.0; `writing_prose_skill_version` now matches 1.1.4;
  `ai_writing_detector_skill_version` corrected to 1.1.5.
- Note: `vale-lint.sh` in the monorepo has CRLF line endings, so it fails when
  invoked from inside WSL. Windows git-bash invocation is unaffected. Fix
  queued for the next packaging pass; the gate was verified by calling vale
  directly.

## [2.11.1] - 2026-09-16

avoid-ai-writing v3.35.0 engine absorb.

- **ai-writing-detector 1.1.3 → 1.1.4:** `patterns.js` refreshed to upstream
  v3.35.0 (`fc979c6`). `--context technical` now suppresses eight
  technical-legitimate terms (`robust`, `comprehensive`, `seamless`,
  `ecosystem`, `leverage`, `facilitate`, `underpin`, `streamline`); Title Case
  header rule accepts acronym interior tokens; quadratic scans in
  `analyzeText()` are now linear; `emotional-flatline` relabeled "Stock
  reaction framing", style-only for authorship scoring. `validate.js`
  unchanged. Not vendored: upstream GitHub Action / pre-commit gate and
  fp-measure tooling. `categories.md` aligned with the new behavior.
- **humanizer:** audit ref gains the "Stock reaction framing" rename note and
  the technical-context carve-out language.
- Pins moved: `v3.34.0` → `v3.35.0`, ref `b3e4bbd` → `fc979c6`.
- vale re-checked: latest release is still `v3.21.0` (scan false positive);
  no ingest.

## [2.11.0] - 2026-09-12

Generic writing-voice sample harvest.

- **writing-voice 1.0.0 → 1.1.0:** on-demand compiled profile from the
  user's own samples (`references/voice-from-samples.md`), fingerprint
  collision rule, a few portable hard bans. No identity facts. Personalized
  Hermes copy stays private.

## [2.10.0] - 2026-09-12

Chase mode and hosted detector spread.

- **humanizer 1.6.2 → 1.7.0:** Chase depth iterates on `ai-writing-detector`
  scores. Fingerprint gate (keep / ask / never inject) for social drafts.
  Cargo-cult evasion (typos, fake personality) still rejected.
- **ai-writing-detector 1.1.3 → 1.2.0:** `scripts/test_detectors.py` with
  `--demo` (offline) and `--upload` (hosted APIs, full-draft disclosure).
  Authorship claims still refused.

## [2.9.5] - 2026-09-12

avoid-ai-writing `v3.34.0` (`b3e4bbd`). No engine delta versus tip `a465548`.

- **Pin only.** `detector/patterns.js` and `detector/validate.js` are unchanged
  from the #73 em-dash zero-weight absorb. Detector skill stays 1.1.3.
  Humanizer skill stays 1.6.2 (pattern 7 note already matches).
- **Held:** upstream CLI (`bin/avoid-ai-writing.js`, #158), pattern-proposal
  issue form, SSOT CI, README npm/follow docs. We already ship analyze and
  validate CLIs; house style does not need their packaging layer.

## [2.9.4] - 2026-09-11

vale-cli/vale `v3.20.0` → `v3.21.0` (pin refresh).

- **writing-prose 1.1.2 → 1.1.3**: the house gate now runs on vale 3.21.0.
  Style packs re-synced; house config unchanged and still single-voice
  (HermesHouse over Microsoft). No new config keys needed: the release adds
  `doc(...)` selections, TextFSM views, and Jupyter support, none of which
  the house style uses yet.

avoid-ai-writing tip `a465548` past `v3.33.0` (no new tag).

- **ai-writing-detector 1.1.2 → 1.1.3**: the `em-dash` rule weight drops 4
  to 0, so over-limit dashes stay visible as P2 writing-quality flags
  without moving the score, label, probabilities, or classification
  (upstream #73). Vendored `patterns.js` is byte-identical to upstream tip.
  House smoke is green plus a behavioral probe (dash-heavy text flags but
  scores the same as its baseline).
- **humanizer 1.6.1 → 1.6.2**: pattern 7 notes dash frequency is a style
  judgment, never an authorship signal, matching upstream's new zero
  weight. The house rule was already there; upstream caught up.
- **Held**: the bare-URL quote-boundary fix in upstream
  `scripts/markdown-prose.js` (packaging tooling we do not vendor) and the
  README follow invitation (packaging noise).

## [2.9.2] - 2026-09-06

avoid-ai-writing moves to `v3.33.0` (`6da13ad`) and blader/humanizer to
`v3.0.0` (`9862685`).

- **ai-writing-detector 1.1.1 → 1.1.2**: engine vendored at `v3.33.0` with
  two precise fixes. The `load-bearing` rule flips from a structural-noun
  blocklist to an abstract-noun allowlist (fires only before assumption,
  claim, invariant, premise, constraint, dependency, argument, or
  abstraction; literal, predicative, and unlisted uses pass), trading recall
  for precision. The preservation validator normalizes CRLF line endings up
  front so frontmatter and tables in Windows-authored documents stay visible
  to protection checks. House smoke is green plus behavioral probes for both
  fixes.
- **humanizer 1.6.0 → 1.6.1**: catalog grows to patterns 96-99 as
  judgment-only P2 entries (transformation crutch, consequence-free
  restatement, repeated empty concessions, repeated setup/reversal
  punchlines), each with carve-outs and a never-invent repair rule. Pattern
  9 gains split-sentence, multi-negation, and tailing-negation forms.
  Pattern 72 adopts the abstract-noun boundary; pattern 74 gains the
  obscured-decision-maker P2. Required checks gain a five-tell post-rewrite
  sweep (contrast, closer, dash, triad, bold label).
- **Not absorbed**: OpenAI plugin packaging, quote-normalizer and
  style-checker scripts, SKILL-to-references split, and prose-contract
  rewordings (packaging and tooling, not editorial knowledge); blader v3.0
  strength ordering kept as upstream organization, with its durable
  workflow and carve-outs folded into the entries above.

## [2.9.1] - 2026-09-05

avoid-ai-writing moves to `v3.29.0` (`d8c2351`) and vale to `3.20.0`.

- **ai-writing-detector 1.1.0 → 1.1.1**: engine vendored at `v3.29.0` with
  three new detector types (51 → 54): `launch-intro` (product-launch
  introductions), `crowd-contrast` (claims propped on an invented lagging
  crowd), and `fake-casual-prop` (stage directions and wink asides). Every
  rule carries disclosed false-positive residue and deliberate misses;
  upstream test fixtures pass and house smoke is green.
- **humanizer catalog patterns 93-95**: the same three tells as editorial
  entries with repair guidance and carve-outs. A duplicate pattern-86 section
  was also merged back into one entry.
- **writing-prose**: vale binary updated to `3.20.0` (WSL; style packs
  resynced, house gate green). The release is style-authoring focused (rule
  inheritance, nested rule directories); the house config is unchanged.
- **Not absorbed**: corpus seed entries (upstream measurement infrastructure)
  and the readme pattern-count wording.

## [2.9.0] - 2026-08-29

avoid-ai-writing pin moves to `v3.28.0` (3bd64f1): three commits past
v3.26.0 (v3.27.0 rendered-markdown source mode + v3.28.0 Willison
rhetorical-tic categories). Upstream main carries one unreleased docs
commit; not ingested.

- **Engine vendored at v3.28.0** (ai-writing-detector 1.0.6 → 1.1.0):
  patterns.js gains `performed-insight`, `negation-chain`,
  `dev-blog-boilerplate` detector types (48 → 51 types) and
  `analyzeText({sourceMode: "rendered-markdown"})` frontmatter/comment
  masking. Upstream test fixtures all pass; house smoke suite 16/16.
- **humanizer 1.5.0 → 1.6.0**: pattern catalog gains **pattern 86
  Performed-insight phrases** (the one judgment rule our catalog lacked;
  the other six Willison categories were already absorbed). Fix guidance
  and the quoted-speech carve-out carried over in house voice.
- **Not absorbed**: the unreleased related-work README block (marketing).

## [2.8.0] - 2026-08-24

The AI-writing signals skill tracks upstream engine release v3.28.0, and the humanizer catalog grows by seven rhetorical-tic patterns.

### Added

- **ai-writing-detector 1.1.0**: engine pin to `v3.28.0` with three new
  detector types (`performed-insight`, `negation-chain`,
  `dev-blog-boilerplate`) and `sourceMode: "rendered-markdown"` scoring that
  masks YAML frontmatter and HTML comments while keeping issue offsets
  aligned with the source file.
- **humanizer patterns 86-92** in the catalog: performed insight, negation
  chain, dev-blog boilerplate, stacked rhetorical questions, same-opener
  sentence runs, stranded auxiliary contrast, and colon into a triple. The
  deterministic detector covers only the narrow subset of these; the rest
  stay editorial judgment.

## [2.8.2] - 2026-08-27

vale-cli/vale pin moves to `v3.19.0` (from v3.18.0). Patch bump, pin-only.

- **writing-prose**: WSL binary updated to 3.19.0; `vale sync` re-run for
  the Microsoft style pack. No house config change: the release is MDX/JSX
  children linting, Elixir comment extraction, and repeated-occurrence
  tokens, none of which touch Markdown prose rules we run. House gate
  verified on the skill set (SKILL.md clean, 0 errors).
- **Win11 winget** still at 3.17.1 (manifest lag); house config stays
  compatible with it.

## [2.8.1] - 2026-08-26

Humanizer now flags empty metaphor nouns and a couple of sentence habits that make a paragraph sound interchangeable with another project's docs.

### Added

- Abstract metaphor nouns in the vocabulary tiers (substrate, wedge, vector, locus, vantage, nexus, primitive-as-noun, flywheel, north star, endgame, and similar) with concrete-word substitutes.
- Interchangeability test on the required-checks revision gate: a sentence that could appear unchanged in another project's docs is carrying nothing specific to this piece.
- Mid-sentence colon crutch in the pattern catalog (connective colon with comparison framing). List and example colons stay legitimate.

## [2.8.0] - 2026-08-24

Edit mode refuses the wrong kind of file. Before rewriting a path in place, Humanizer confirms the file is prose and stops on source code, configuration, and generated data, with a reason. Quoted material, code blocks, and tables were already protected inside a file; this closes the choose-the-wrong-file case.

### Changed

- **humanizer 1.5.0**: prose-file gate in edit mode, documented in `ai-ism-audit.md`.

## [2.7.0] - 2026-08-22

New skill: `writing-voice` 1.0.0. One home for how an agent talks to its user, writes for other humans, and writes for machines.

### Added

- Three audience modes (Chat, Human, Worker) plus tone overlays (`<tone> <mode>`, for example "casual worker" or "professional human").
- Tone definitions live in the Humanizer voice-profile table. Writing Voice routes and never restates them. Never-inject bounds every tone.
- No personal data in the skill: no user facts, no platform names, no host paths beyond a deployment note. Personalized deployments keep their own copy and add user-specific routing on top.

## [2.6.0] - 2026-08-22

The Humanizer voice-profile table is now the tone definition store for Writing Voice subtypes. Writing Voice routes `<tone> <mode>` requests to that table and never restates the targets.

### Changed

- **humanizer 1.4.0**: voice-profile section notes the table doubles as the tone store. No target changes. The Never-inject binding from 2.5.3 still governs those tones.

## [2.5.3] - 2026-08-22

A voice profile can bring out what the source already has. It cannot manufacture what the source lacks.

### Changed

- **humanizer 1.3.1**: the voice-profile table opens with that binding. Casual, professional, and warm rows carry bounded targets, so the editor is not asked to add a first-person touch, a concrete claim, an explicit ask, or an acknowledgment the source never contained.

## [2.5.2] - 2026-08-21

The Vale gate runs 3.18.0. More document formats, same house rules.

### Changed

- **writing-prose 1.1.1**: WSL Vale binary updated to 3.18.0 (native MDX, Typst, Quarto, MyST, QDoc, R Markdown, plus scoping and alert-position fixes). House gate verified on the sample set and a real draft. Win11 winget still lags at 3.17.1; the WSL binary stays canonical.
- `READMEs` added to the house accept list (pre-existing Vale spelling false positive).

## [2.5.1] - 2026-08-19

Closing Markdown fences now follow CommonMark: a fence is closed only when the closer is followed by spaces or tabs. An info string such as ` ```js ` no longer closes an outer fence, so headings inside a fenced block stay masked from the title-case-header rule.

### Changed

- **ai-writing-detector 1.0.6**: engine fence-range fix. New `scripts/fence-probe.js` behavioral probe (info-string masking, blank-suffix close, nbsp stays fenced, CRLF close) wired into `smoke.sh`.

## [2.5.0] - 2026-08-19

Humanizer's pattern catalog grows by five durable tells.

### Added

- Patterns 81–85: rhetorical setup (*What if...?*, *Think about it:*, *And that's okay*), narrator-from-a-distance, announced significance (*this is what X actually looks like*), additive hedge escalation (*not just X but also Y*), and template narrative arc (*By the time X, I was Y*). Each has tell, repair, and carve-outs, cross-referenced against adjacent patterns 9 and 76.

### Changed

- **humanizer 1.3.0**: version bump for the five catalog patterns.

## [2.4.0] - 2026-08-18

`ste_lint` is now `voice_lint`. The linter is a generic voice check, not STE-locked, and it can report AI-slop tells without counting them as form violations.

### Changed

- **Rename**: `scripts/ste_lint.py` → `scripts/voice_lint.py`. Usage docs, the test contract, and sibling references updated. Historical changelog entries keep the old name.
- **New `tells` report-only dict** (never counted toward `total`): cliché global openers, conclusion signposts, hedge softeners, AI buzzwords, and the "No A. No B. Just C." negation triad. Narrow legitimate uses stay judgment calls.
- **simple-english 2.4.0**: version bump for the rename and tells.

## [2.3.0] - 2026-08-18

voice_lint catches a single clipped negation fragment (`"Not a X."`) closing a paragraph.

### Added

- **simple-english 2.3.0**: `detect_rhythm()` gains `end_para_neg_fragments` for verbless negation fragments that close a paragraph. Precise shape keeps false positives near zero: paragraph-final segment only, negation lead plus determiner or adjective, no finite verb, no contrast-comma continuation. Skipped idioms include "Not that", "No,", "No thanks", "No one", and "Not everyone". Report-only, never counted toward the form total.

## [2.2.0] - 2026-08-18

Prose-rhythm findings join the mechanical lint.

### Added

- **simple-english 2.2.0**: voice_lint gains `detect_rhythm()`, reporting staccato stacks (3+ consecutive sentences of six words or fewer) and clipped negation-fragment tails ("No X. No Y." closing a paragraph). Sentence-length variance ships as context. Markdown-aware: headings break stacks, each bullet is one unit, table rows are skipped. Rhythm findings are reported separately and never counted toward the form total.

### Fixed

- **simple-english 2.2.1**: flush staccato stacks that run to end of text.

## [2.1.0] - 2026-08-17

Skills now declare who they write for. Humanizer is for other humans. Simple English is for machines and procedures.

### Added

- **simple-english 2.1.0**: Worker register (machines and procedures only; README and changelog work bounce to Humanizer).
- **humanizer 1.2.0**: Human register (READMEs, changelogs, public posts, OSS issues and PR comments; PR bodies bounce to Simple English).

## [2.0.1] - 2026-08-17

Humanizer picks up two new editorial patterns and tightens a few existing ones.

### Added

- **humanizer 1.1.1**: patterns 79 (shadowboxing objections) and 80 (editorial scar tissue). Pattern 11 extended with repeated sentence openings. Pattern 21 extended with casual-register signposts ("heads up", "quick note", "one thing that bit me"). Figurative "gate/gated/gating" added to Tier 2 vocabulary, with a technical-usage carve-out (CI gates, gated clocks, gated releases stay). Named objections, real design alternatives, and deliberate rhetorical repetition stay.

## [2.0.0] - 2026-08-17

`plain-english` is now `simple-english`. The skill carries a full practical STE catalog.

### Changed

- **simple-english 2.0.0** (renamed from plain-english): word, verb, sentence, punctuation, and structure rules with ASD-STE100 rule-number citations; modal ladder; slop-to-simple substitution table; vocabulary discipline; word-counting rules (backticked commands count as one word); condition-first; warnings-before-steps; and beyond-documentation use cases (error messages, runbooks, incident reports, release notes, agent instructions, translation prep). Adds `references/checklist.md` and `references/use-cases.md`. Existing strict and STE-flavored modes, the linter workflow, and guardrails stay.
- Cross-skill references, README, and tests use the new name. Install command is `npx skills add apoapostolov/humanizer --skill simple-english`.

## [1.1.0] - 2026-08-14

Clearer voice ownership across the suite.

### Changed

- **humanizer 1.1.0**: explicit voice hierarchy. User samples, medium, audience, and source voice outrank generic pattern rules. Mixed documents are edited by section job instead of passing through every skill in sequence.
- **plain-english 1.1.0**: separates strict form control from STE-flavored diagnosis. Contractions and sentence-length findings are no longer automatic failures in natural technical prose. Mixed-document whole-file scoring is rejected.
- **writing-prose 1.1.0**: Vale warnings are reread prompts. Drops a stale dependency on the retired `writing` skill. Blocks forced facts, manufactured digressions, and uniform short-sentence cleanup.
- Mode-boundary examples and regression tests for the cross-skill voice contract.

## [1.0.3] - 2026-08-13

The detector and Humanizer both treat unnecessary hyphenation as a copyedit, not an authorship signal.

### Added

- **ai-writing-detector 1.0.5**: `unnecessary-hyphenation` rule (welded open noun phrases, closed-form compounds, adverbial attributive hyphens). Zero-weight P2 copyedit; it does not affect the AI score. Path masking hardened against superlinear backtracking.
- **humanizer**: pattern 57 expanded with cut-first `actually` guidance (delete when emphasis-only, keep for named corrections). New pattern 78 (unnecessary hyphenation). "Hyphenated modifier pile" renamed to "hyphenated modifier stacking."

## [1.0.2] - 2026-08-07

Maintenance only. No skill behavior change.

## [1.0.1] - 2026-08-05

Detector lookup no longer false-positives on `constructor`. Vale gate moves to 3.17.1.

### Fixed

- **ai-writing-detector 1.0.4**: `Object.hasOwn` guard in tier lookups. `check-engine-pin.sh` syntax bug fixed.

### Changed

- **writing-prose 1.0.1**: Vale binary 3.17.0 → 3.17.1 (startup and lookaround performance, Org HTML writer, dry-run config, Windows on ARM). No style-pack or config changes.

## [1.0.0] - 2026-08-05

Initial release. Four writing skills for agents: Humanizer, Plain English, AI Writing Detector, and Writing Prose.

MIT licensed. See each skill's `SKILL.md` for usage.
