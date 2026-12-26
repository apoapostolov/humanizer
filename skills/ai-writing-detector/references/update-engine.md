<!-- markdownlint-disable MD013 -->

# Update vendored detector engine

Checklist when avoid-ai-writing publishes a newer detector than the monorepo pin
(see root `SOURCES.md` → packaged skill `ai-writing-detector`).

## 1. Fetch upstream

```bash
# optional local checkout
git -C "$AVOID_AI_WRITING_ROOT" fetch --tags origin
git -C "$AVOID_AI_WRITING_ROOT" log --oneline <old_pin>..vX.Y.Z -- detector/
git -C "$AVOID_AI_WRITING_ROOT" diff <old_pin>..vX.Y.Z -- \
  detector/patterns.js detector/validate.js detector/CATEGORIES.md
```

## 2. Copy engine files only

```bash
cp "$AVOID_AI_WRITING_ROOT/detector/patterns.js" scripts/patterns.js
cp "$AVOID_AI_WRITING_ROOT/detector/validate.js" scripts/validate.js
```

Keep this package’s wrapper layer:

- `scripts/report.js`
- `scripts/analyze.js`
- `scripts/validate-cli.js`
- `scripts/smoke.sh`
- `scripts/check-engine-pin.sh`

Re-apply the short package banner at the top of `validate.js` if upstream
overwrite removed it (CLI wrappers do not depend on that banner).

## 3. Categories

If upstream types changed, update `references/categories.md` (localized map).
Do not paste upstream paths that reference missing CI files.

## 4. Verify

```bash
bash scripts/smoke.sh
bash scripts/check-engine-pin.sh   # optional clone compare
```

## 5. Version + monorepo

- Bump skill `version` in `SKILL.md` + `package.json` (**patch** for pin-only).
- Update monorepo `SOURCES.md` pin fields and `ai_writing_detector_skill_version`.
- `CHANGELOG.md` note: engine pin old → new; what changed editorially if anything.
- Sync live installs; commit; push if asked.

## 5b. Do not vendor

- corpus/, RAID/HC3 downloaders, PROOF.md self-scan budgets
- detector-evasion framing
- treating scores as authorship

### No-engine-delta releases

v3.23.0 (2026-08-03) changed no `detector/` files. The release added the
optional `--style` house-style layer: user-supplied JSON config
(`register` + `mechanics`), `scripts/check-style.js` for the checkable
mechanics, and `examples/` starters. No bundled guides; a bare guide name is a
best-effort fallback with an explicit no-compliance claim. Not vendored: it is
upstream CLI machinery outside the detector engine, and this package already
covers mechanical form control via the sibling `simple-english` STE lint. On
such releases, update SOURCES release pins but keep the engine pin and
`check-engine-pin.sh` `expected_upstream_tag` unchanged.

v3.23.1 (2026-08-05) changed no `detector/` files. The Object.hasOwn FP fix
(`constructor` and other `Object.prototype` collisions) was already at our
engine pin `1ea2f0c` (post-v3.23.0 tip). `patterns.js` and the functional body
of `validate.js` are byte-identical between our pin and the tag. The release
formalized CI/release automation (npm provenance pipeline, cursor-rules leak
gate, pattern-count CI assertion). SOURCES release pins updated; engine pin,
detector skill version, and `check-engine-pin.sh` unchanged.

### No-engine-delta releases (continued)

v3.37.0 (2026-10-04; tag `db82bc8`, docs-only) changes no `detector/` file.
`patterns.js` is byte-identical to our pin, and the functional body of
`validate.js` matches ours once the four-line packaging banner is stripped.
Three durable documentation gains landed. (1) The Tier 3 threshold is now
stated per word, `max(3, floor(wordCount x 0.03))` uses of one listed form, with
separately listed forms counted separately, which is what the engine has always
done. Probed: fifty Tier 3 hits spread over ten words in a 710-word text produce
zero findings, while one word repeated past the threshold produces one. (2)
`detector/README.md` publishes a severity-to-P-tier table, so this package ships
its own measured version of it in `scoring-and-limits.md`, including the three
types that emit more than one severity. (3) `CATEGORIES.md` promotes list-label
periods, speculative gap-filling, and infomercial engagement hooks to the
judgment-only list with their carve-outs; absorbed into our section C.
Not vendored: the paste-field size table and the ChatGPT plugin install advice in
`README.md` (distribution docs for destinations this package does not ship to),
and the version/license frontmatter sweep plus the new `validate-openai-plugin.py`
checks (upstream release plumbing). Engine pin stays `bdeb726`. Detector skill
version 1.1.10 for the documentation absorb only.

### Engine-delta releases

v3.24.0 (2026-08-07) added `unnecessary-hyphenation` to `patterns.js`: a
zero-weight P2 copyedit with 48 engine `type`s (was 47) and 62 categories
(was 61). Three curated subclasses: welded open noun phrases, closed-form
compounds, and adverbial attributive hyphens. Protected-span masking
hardened (code, quotes, URLs, paths, YAML, tables, HTML) with bounded path
components to prevent superlinear backtracking. `validate.js` unchanged.
Engine pin moved to `3c0fd8a`. Detector skill version 1.0.5.

v3.25.0 (2026-08-12) added `actually` as a cut-first hollow intensifier to
`SKILL.md` only. No `detector/` changes. The token is context-dependent
(emphasis filler vs corrective prose), so a regex would flag ordinary
corrective writing. Catalog stays at 62 categories, engine at 48 `type`s.
Editorial-only absorb into humanizer pattern 57.

Untagged tip `b504e20` (2026-08-19, upstream PR #127, fixes #77) tightened
`fenceRanges()` so a closing Markdown fence is valid only when followed by
spaces or tabs (CommonMark). Previously any same-char fence line, including
an info-string opener such as ```js, closed an outer fence, which exposed
headings inside a fenced block to the title-case-header detector. Patterns
byte-for-byte identical to upstream tip; `validate.js` unchanged. Engine pin
moved to `b504e20`. Detector skill version 1.0.6. No editorial change (engine
FP/masking fix only). Behavioral probe `scripts/fence-probe.js` added and
wired into `smoke.sh`.

v3.28.0 (2026-08-28) added three new engine `type`s from Simon Willison's LLM
cliche highlighter: `performed-insight` (weight 3, density-classified like
tier2), `negation-chain` (weight 5, strong structural tell), and
`dev-blog-boilerplate` (weight 3). Engine total 48 -> 51 `type`s. The
deterministic subset is deliberately narrower than the editorial rules:
performed-insight omits literal "the punchline" / "worth naming" senses;
negation-chain fires only on sentence-initial chains of three-plus short
"no ..." items, comma-joined subject-elided "did not ..." chains, and the
"don't call it X -- call it Y" repeat (two-item chains stay judgment calls);
dev-blog-boilerplate omits literal "batteries included" but keeps "it just
works out of the box" detectable without reviving the "works out to" FP.
The same release added `sourceMode: "rendered-markdown"` to `analyzeText`:
initial YAML frontmatter and HTML comments are masked before scoring while
issue and sentence-highlight offsets stay aligned with the source file. The
`validate.js` comment contract was also refreshed ("tables" joined the
protected-span list; AI-referrer wording tightened) with no logic change.
Behavioral probes (hit + FP quiet + rendered-markdown masking) verified at
absorb time. Detector skill version 1.1.0 (new engine capabilities: 3 rule
types + scoring source mode).

v3.29.0 (2026-09-03) added three more engine `type`s from the
`welttowelt/stop-slop-refined` merged-system diff (upstream #108):
`launch-intro` (weight 8, single-hit opener class), `crowd-contrast`
(weight 6, gated on dismissive verbs in -ing plus "was still"), and
`fake-casual-prop` (weight 8, closed lists: six asterisk stage directions
and the four (yes|no) x (really|seriously) parentheticals). Engine total
51 -> 54 `type`s. Precision-over-recall residue is disclosed per rule:
two-token product names miss, literal progressive uses of the crowd verbs
fire, and register neighbours like `*checks calendar*` stay clean on
purpose. `validate.js` unchanged this release. Behavioral probes (hit +
FP quiet on person-introductions, UI `Enter` instructions, and literal
simultaneity) verified at absorb time. Detector skill version 1.1.1.

v3.30.0–v3.33.0 (2026-09-05; single absorb) changed the engine in exactly two
places. `patterns.js`: the `load-bearing` rule flipped from a structural-noun
blocklist (fire unless a building noun follows) to an abstract-noun allowlist
(fire only before assumption, claim, invariant, premise, constraint,
dependency, argument, or abstraction, including plurals). Literal building
uses, unlisted nouns, intervening modifiers, mixed physical-or-abstract nouns
(structure, element, frame, foundation), and predicative uses now pass by
construction: precision over recall, with the missed-metaphor residue disclosed
in the rule comment (upstream #56). `validate.js`: CRLF line endings normalize
to LF once, up front, so YAML frontmatter and table blocks in Windows-authored
documents stay visible to the protection extractors; a lone carriage return
remains meaningful and still compares exactly. v3.30.0–v3.32.0 editorial
additions (repeated setup/reversal punchlines, judgment-only clarity rules,
quote normalizer, SKILL-to-references split, OpenAI plugin packaging) carry no
engine delta and were absorbed as humanizer catalog entries 96–99 plus
pattern 9/72/74 extensions, not as engine changes. Behavioral probes
(load-bearing allowlist hit + FP quiet + predicative quiet; CRLF frontmatter
protection) verified at absorb time. Detector skill version 1.1.2.

v3.33.0+tip `a465548` (2026-09-08; no new tag) changes the engine in one
place. `patterns.js`: the `em-dash` rule weight drops 4 to 0, so over-limit
dashes stay visible as P2 writing-quality flags without moving the score,
label, probabilities, confidence, or classification (upstream #73). The
technical-mode comment refreshes to match: prose-only rules carry their own
gates instead of a blanket em-dash weight cut. `validate.js` unchanged.
Vendored `patterns.js` is byte-identical to upstream tip. The URL
quote-boundary fix in upstream `scripts/markdown-prose.js` is packaging
tooling we do not vendor, so it stays held. Behavioral probe (em-dash-heavy
text: flag visible, score and label unchanged vs baseline) verified at absorb
time. Detector skill version 1.1.3.

v3.34.0 (2026-09-11; no-engine-delta) does not change `detector/patterns.js`,
`detector/validate.js`, or `detector/CATEGORIES.md` versus tip `a465548`.
The tag wraps the already-absorbed em-dash zero-weight (#73) plus a new
zero-dependency CLI (`bin/avoid-ai-writing.js`), a pattern-proposal issue
form, SSOT CI, and README/npm docs. We do not vendor the CLI: this package
already ships `analyze.js` / `validate-cli.js`. Detector skill version stays
1.1.3. Engine pin stays `a465548`.

v3.35.0 (2026-09-16; patterns.js delta) changes engine behavior in three
durable ways. (1) `--context technical` now suppresses eight
technical-legitimate vocabulary terms (`robust`, `comprehensive`, `seamless`,
`ecosystem`, `leverage`, `facilitate`, `underpin`, `streamline`) via a
`TECHNICAL_EXEMPT` set; general mode still flags them (#237). (2) The
Title Case header rule accepts acronyms (`AI`, `API`, `CLI`) and capital
`A` as interior tokens, so more genuine tells flag without breaking all-caps
banner lines (#240). (3) Several quadratic scans in `analyzeText()` are now
linear, and the `emotional-flatline` category is relabeled "Stock reaction
framing" with weight 2 to 0 (style-only for authorship scoring; the API type
name is stable). Not vendored: the new GitHub Action / pre-commit gate
(`avoid-ai-writing-gate`, per-file finding threshold) and fp-measure tooling;
this package's report layer and smoke already cover the operator surface.
Behavioral probe at absorb: 50-word technical prose with six exempt terms
scored 16/5 issues in technical mode vs 53/14 in general, and no exempt term
appeared in technical findings. Detector skill version 1.1.4.

v3.36.0 post-release tip `2a7e999` changes `patterns.js` only. It masks
double-quoted spans and recognizes single-line and compact Markdown quote blocks,
so quoted material is excluded before scoring while offsets remain aligned to
the source. It adds narrow staged-discovery matches under the existing
`performed-insight` type and deduplicates contained insight/flatline signals.
`validate.js` and `CATEGORIES.md` have no behavioral delta. Keep the package
report layer, CLI, and smoke suite unchanged. Probes cover a staged discovery,
a literal outcome, quoted AI phrasing, and unquoted prose.

v3.36.0 tip range `2a7e999..7cd166c` (2026-09-29 absorb) changes
`patterns.js` only; `validate.js` is byte-identical to the prior pin and
`CATEGORIES.md` moves one framing line between its judgment and engine lists.
Four durable engine changes: (1) new `negative-parallelism` type (engine 54
types) — a reveal frame with a minimizer (`isn't just/merely/simply X, it's
Y`) flags alone; plain joined contrasts and the split-sentence reveal flag
only when another frame starts within two sentences in the same paragraph;
`not only X but Y` / `not X but Y` correlatives stay unmatched on
control-corpus frequency (#351/#353). (2) Word joiners (U+2060) next to
URLs, spaces, or punctuation no longer count as bypass characters, while a
joiner that splits a word still does — including a supplementary-plane letter
boundary (#351/#353). (3) Cyrillic and Greek prose no longer reads as
homoglyph substitution: script dominance is decided per sentence (#352).
(4) Ignore markers `<!-- avoid-ai-writing:ignore-start/end -->` exclude a
passage from scoring in every source mode; `stats.ignoredRegions` counts
regions (#351). Upstream README gains a per-agent install section and
`--source-mode`/`--context` CLI flags that the upstream bundled script had
rejected; this package's `analyze.js` already accepts them. Probes at
absorb: reveal-alone flags, contrast pairing within the window + paragraph,
far-paragraph pairs and correlatives stay quiet, joiner-adjacent-to-URL
quiet, Cyrillic prose clean, ignore-marker region counted and content
excluded. Detector skill version 1.1.8.

v3.36.0 tip range `7cd166c..bdeb726` (2026-10-03 absorb) changes `patterns.js`
and `validate.js`; `CATEGORIES.md` did not change in the range, so the localized
map only picked up the moved framing line. Three durable engine changes:
(1) `false-concession` narrowed to a genuinely empty pair (#211/#359): the
opener subject widens past one word but stays inside its clause, the vague close
must follow a comma, semicolon or colon in the same sentence, and the close
stops at the next clause separator. The bare `despite X challenges` opener is
dropped. (2) `low-ttr` now averages type-token ratio over 200-token windows
instead of taking it across the whole text (#361). Whole-text TTR falls with
length, so the old rule fired on all 13 human control documents longer than
1,900 tokens. (3) `validate()` returns `preservation` and `quality` separately
and takes `residualPolicy: "error" | "warn"` (#204); `warn` keeps mechanical
damage blocking and reports residual pattern growth as a quality warning. The
validator also warns on numbers added by the rewrite, and `analyzeText` throws
a `TypeError` on non-string input with full stats on empty input (#234). Upstream
README and SKILL.md now document `--residual-policy warn` as the editorial
policy; our `validate-cli.js` exposes the same flag so the package contract
matches. Probes at absorb: vague pair flags, concrete continuation and
abbreviation cases stay quiet, warn policy blocks nothing mechanical, a bad
policy value exits 2, 3000-token varied text no longer trips low-TTR while a
repetitive 200-token text still does. Detector skill version 1.1.9.

Untagged tip `db82bc8..0469c97` (2026-10-07 absorb, upstream #212/#376)
changes `patterns.js`, `CATEGORIES.md`, and prose docs; `validate.js` has no
behavioral delta (banner-only sha difference). Two durable FP fixes:
(1) `significance-inflation` requires an inflating word immediately before
"in the evolution of" (moment, milestone, chapter, era, turning point,
watershed, inflection point, leap, role, new phase); bare and neutral uses
stay clean regardless of the following object. (2) `template-phrase`
requires a vague-praise adjective before "step towards/forward" (closed
list of 23: meaningful, significant, major, crucial, important, big, huge,
bold, giant, monumental, pivotal, critical, key, vital, massive,
tremendous, substantial, decisive, landmark, historic, exciting,
transformative); neutral adjectives ("first", "small") stay clean
regardless of the following goal. Note the new shape matches "an" as well
as "a" and drops the old "forward for" variant tail. Upstream also lands
`#212` regression tests (hit + FP-quiet for both rules) and removes the two
types from the legacy-uncovered list in `categories.test.js`; that file is
CI tooling we do not vendor. README install lines and the bug-report form
are held upstream. Category map rows for both types now carry the partial
carve-out notes; humanizer pattern 1 and the template-phrase tiers carry
one-line boundary notes. Probes at absorb: inflating-word hit, literal
evolution-of quiet, vague-praise step hit, neutral step quiet. Detector
skill version 1.1.11.

Untagged tip `0469c97..5a5cf6a` (2026-10-09 absorb, upstream
#215/#351/#380/#382/#384/#389/#391/#393) changes `patterns.js` and
`CHANGELOG.md` only; `validate.js` and `CATEGORIES.md` have no delta, and the
functional body of `validate.js` still matches ours once the four-line packaging
banner is stripped. Five durable changes:

1. **`features` is a copula substitute only as a verb** (#351/#384/#391/#393).
   A bounded noun-context heuristic covers sentence, line and list openers,
   determiners, numbers, possessives, quantifiers, `of`/`or` and compound
   modifiers, plus bare product objects ("we ship features"), and treats
   "which/what features" in an indirect question and "whose features" as nouns.
   Verb uses still flag: "the app features a dashboard", relative clauses
   ("a library which features dashboards"), and versioned product subjects
   ("GPT-5 features a..."). Upstream states plainly that this is a context
   heuristic, not a grammatical classifier. Probed at absorb: "three new
   features" and a *Features* heading quiet, "the app features a dashboard" and
   "a library which features dashboards" still flag, "Decide which features
   matter" quiet, "a library features support for async tasks" flags while "The
   experimental features support for offline mode" stays quiet.
2. **The lookalike gate is decided per sentence** (#389, follow-up to #352).
   A sentence unit now keeps internal ASCII-token dots ("07.10", "v1.2",
   "report.pdf") and prose hard wraps, and ends only on sentence punctuation,
   blank lines, Markdown separators/tables and HTML block starts. A word spelled
   entirely in lookalike letters is swapped only when its sentence holds no
   non-lookalike Cyrillic or Greek letter. Probed at absorb: Russian technical
   prose beside English terms is quiet where the old engine emitted
   `normalization-flag`. Fully substituted words beside Russian or Greek prose,
   including across plain hard wraps, remain a documented limit.
3. **Word-table suggestions are concrete** (#215/#380). Rows that read
   *describe what changed* / *describe the actual complexity* now carry a direct
   alternative (`game-changer` -> "changes how [X] works", `tapestry` ->
   "complex structure, rich history", `synergy` -> "combined effect, benefit of
   working together", `symphony` -> "coordination, balance", `multifaceted` ->
   "having several parts, with several aspects", `paradigm-shifting` ->
   "changes the basic model", `transformative` -> "changes how [X] works" as an
   adjective and "major change, overhaul" as a noun). `breakthrough` is removed
   from the `game-changer` suggestions so the table stops preserving an
   unsupported importance claim. Probed at absorb through the engine's own
   `suggestion` field.
4. **Long self-scan documents use a rounded word-weighted average** of their
   accepted chunks instead of the worst chunk score (#382). Upstream keeps this
   in `scripts/self-scan.js`, which this package does not vendor. The package
   reimplements the same algorithm in `scripts/longdoc.js` and applies it in the
   analyze CLI, because the engine refusal above 10,000 words returned a clean
   zero for a long draft. Short-document scoring is unchanged.
5. **Sentence-boundary handling** for the homoglyph pass is shared with the
   normalization pre-pass, so Markdown block starts cannot hide a swap inside
   unrelated text.

Vendored since 2.12.12: `detector/patterns.test.js` as
`scripts/engine-fixtures.js` (verbatim, requires the vendored
`./patterns.js`), and the `#382` algorithm as `scripts/longdoc.js`. Still not
vendored: `scripts/self-scan.js` (upstream self-scan tooling, not the detector
engine), `cursor-rules/` (the generated rule drops the `normalize-quotes.js`
command, which this monorepo does not ship), `dist/` (flattened paste artifact
with no local consumer), and the `.ssot.yaml` / promo-drift workflow release
plumbing. Engine pin was `5a5cf6a` through 2.12.13.

Untagged tip `5a5cf6a..2dc826f` (2026-10-15 absorb, upstream
#387/#390/#323/#396) changes `patterns.js` and `detector/patterns.test.js`;
`validate.js` and `CATEGORIES.md` have no delta. Three durable changes:

1. **`features support for` subject split** (#387, follow-up to #351/#384).
   Versioned and year-led product subjects stay verbs ("This Windows 11 app
   features support for...", "In 2024 the library features..."). Counted and
   partitive plurals stay nouns ("The two platform features", "All of the
   system features"). A digit inside a product name or a date before the
   subject is not a plural count. Relative-clause predicates no longer flip
   the reading. Probed at absorb: four verb hits and four noun-quiet samples.
2. **Setext underlines bound the lookalike gate** (#390). Two-hyphen level-2
   underlines (`--`) join `---` as sentence bounds, so surrounding blocks do
   not share homoglyph script evidence. Probed at absorb through
   `normalizeText`.
3. **Catalog-grounded detect audit** (#323). Model-only detect findings cite
   only catalog patterns, use canonical P-tiers (transitions such as
   "Moreover" are P2), omit suggested replacement alternatives, and keep
   sub-threshold Tier 2/3 matches out of Issues found. Absorbed into
   humanizer detect-mode contract. Not vendored: `evals/rewrite/check-detect-audit.cjs`.

Engine pin `2dc826f`. Detector skill version 1.2.1. Fixtures: 270 cases.

Tag `v3.38.0` (2026-10-15) plus post-release tip `0a4f1ad` (2026-10-16 absorb,
upstream #351/#406/#351-titles/#215/#380/#405) changes `patterns.js`,
`detector/patterns.test.js`, `detector/CATEGORIES.md`, `references/patterns.md`
and `detector/README.md`; `validate.js` has no delta and its body still matches
ours once the packaging banner is stripped. Two durable engine changes:

1. **The "X is dead; long live Y" match leaves `performed-insight`** (#351,
   tag `f9f626b`). The deterministic regex is retired to editorial judgment.
   Essay titles, supported contrasts, and literal succession announcements
   share the wording, so a mechanical match cannot separate them from the tic.
   Probed at absorb: "The old build system is dead; long live the new one"
   quiet, "That's the whole point of the rewrite" still flags. Editorial side:
   catalog pattern 86 carve-outs and the judgment list in `categories.md`.
2. **House-style typography stops feeding authorship output** (#351, post-release
   tip `0b2469d`). `smart-punct-signature` keeps its public type but its
   authorship weight drops 6 to 0, its severity moves `high` to `low`, and the
   finding is gated to `sourceMode === 'plain'`, because rendered Markdown
   preserves publication typography. It also leaves the classifier's weak
   corroborators, so a curly-quote plus prose-em-dash plus Oxford-comma
   combination cannot move the score, label, probabilities, confidence, or AI
   sentence highlights even near a classification boundary. It stays in
   plain-mode finding totals. Probed at absorb: rendered mode quiet; plain mode
   emits `low`; score, classification, and confidence identical against a
   straight-punctuation control. This is upstream converging on our house rule
   that typography is never authorship evidence.
3. **Word-table and gate-calibration docs** (#215/#380, #401). Replacement-table
   rows were already absorbed on the previous pass. The gate calibration note in
   `detector/README.md` now points at a dated `evals/gate-calibration/` artifact;
   that artifact and `scripts/reference-loading.js` (with its `evals/`) are
   upstream research tooling with no local consumer, so nothing is vendored.

Engine pin `0a4f1ad`. Detector skill version 1.2.2. Fixtures: 278 checks. Bands
re-measured with `scripts/severity-bands.js`: `critical` 9 (`normalization-flag`
now listed here as well as in `high`), `high` 16 (in `fnword-trigram-entropy`,
out `smart-punct-signature`), `medium` 26 (unchanged), `low` 6 (in
`smart-punct-signature` and `uniformity`). The previous table undercounted the
three multi-band types; the measured table lists a type in each band it can
emit.

Untagged tip `013d1db..209815c` (2026-10-21 absorb, upstream #413/#414/#418
plus two corpus-only commits) changes `detector/patterns.js` and
`detector/patterns.test.js`, and adds two lines to `CHANGELOG.md`; `validate.js`
has no delta, so its body still matches once the packaging banner is stripped.
Two durable engine changes:

1. **The sentence-unit regex no longer backtracks quadratically** (#418). Two
   adjacent `[\t ]*` runs inside the table-delimiter and thematic-break
   lookaheads let one whitespace run split many ways, so `analyzeText()` went
   quadratic on a long tab run after `-|-` or `***` (64k tabs took about 6 s,
   before the word limit applied). Each run can now match one way, and matching
   is unchanged (upstream ran a 300k-case differential fuzz: 0 differences).
   Probed at absorb with the old and the new engine on the same inputs: 64k tabs
   after `-|-` 5975 ms to 23 ms, after `***` 6867 ms to 20 ms, ordinary prose
   identical in output. `scripts/v3418-probe.js` holds a 1500 ms budget for both
   shapes, which the old engine fails and the new one clears by two orders of
   magnitude.
2. **`CONTEXT_MODES` and `SOURCE_MODES` are exported** (#413/#414). The engine
   publishes the frozen lists of modes `analyzeText()` accepts and validates
   against them, and the upstream CLIs import those lists instead of keeping
   their own copies. This package never carried a second copy, so no local
   behavior changes; the probe asserts both lists are frozen and that every
   exported mode is still accepted without a fallback.

Engine pin `209815c`. Detector skill version 1.2.3. Fixtures: 278 checks (the two
new adversarial timing cases extend the existing bounded-time test, so the count
is unchanged). No pattern, severity, or weight moved, so the measured severity
bands stay as published for the v3.38.0 pass.

## 7. tip `9d5a999` absorb (2026-11-02) -- preservation stats accuracy (#422)

`detector/validate.js` only. `patterns.js` and `patterns.test.js` carried no
change across `209815c..9d5a999`, so the vendored engine and the fixture suite
are byte-identical and only the validate body moves (banner kept).

What changed: `extractIndentedBlocks()` fed `stats.indentedBlocks`, which
counted every four-space line outside a crude list flag. Two shapes inflated it:

1. Lines inside a fenced block, because the fence content was never excluded.
2. Four-space paragraph continuations (a Markdown lazy continuation), which sit
   in the same paragraph rather than in an indented code block.

The new body tracks fence spans by character offset, keeps a tab-indented fence
opener as indented code (a tab before the marker makes it code, not a fence),
counts a block only when the line starts the block (`current !== null`) or
follows a blank line, and tracks list content indentation by columns so a fence
outside the list's content indent closes the list while one nested inside keeps
it.

Scope check: `indentedBlocks` appears only in the validate result stats. The
package report layer never surfaces it, so no CLI output, alert, severity, or
weight moved. This is an accuracy fix in a stat that downstream consumers read,
not a scoring change.

Probe: `scripts/v3422-probe.js`, seven cases (fence only, fence nested in a
list, lazy continuation, real indented block, indented list content,
tab-indented fence opener, plain prose). The pre-absorb engine fails the first
and third; the absorbed engine passes all seven. Smoke runs it.

Verification: `bash scripts/smoke.sh` green (24 checks), engine fixtures still
278 checks, `check-engine-pin.sh` prints the new tag line and the unchanged
patterns sha, and the validate body equals upstream once the four package
banner lines are stripped. Fixtures header now names the new tip and records
that the file is unchanged since `209815c`.

## 6. Opinion report (required)

Per monorepo SOURCES Update procedure: rate changes minor/moderate/major, what
they enable, and any rule conflicts (`change existing` / `ignore new` / `hybrid`).

## 8. tip `a5d6bae` absorb (2026-11-18) -- #140 Unicode out-of-the-box hyphens, bounded separator scan

Base `563be13..a5d6bae`, 5 upstream commits, `detector/patterns.js` only among
runtime files (`detector/patterns.test.js` changed upstream but is not vendored;
`validate.js` unchanged). Three hunks, all additive.

1. `DEV_BLOG_BOILERPLATE` "it just works ... out of the box" negative lookahead
   adds U+2010, U+2011 and U+2013 to the separator class.
2. The `unnecessary-hyphenation` fix matches `out[-hyphens]of[-hyphens]the[-hyphens]box`
   over ASCII hyphen, U+2010, U+2011 and U+2013, suggesting "out of the box".
   The em dash, U+2015 and the U+2012 figure dash stay excluded so the "works
   out" idiom is not flagged.
3. `SEPARATOR_DASH_RE` leading indent changes from `^\s*` to
   `^[^\S\n\r\u2028\u2029]*`: under the `m` flag, `\s` also matched the U+2028 /
   U+2029 line terminators, so a long run was rescanned from every line start
   (about 40 s on a 99 KB input). Matching is unchanged; only the bound moves.

Opinion (required): #140 is **minor** and adopted -- it closes a false-negative
for editor/autocorrect hyphen substitutions and aligns with the house rule that
matching should not depend on which hyphen a keyboard emitted. The bounded
scan is **minor** and adopted -- a pure performance fix with byte-identical
matches, no severity, weight or pattern changed, so the published severity
bands stay true. Rule conflict: none. Upstream `README.md` (install paths,
pre-commit `rev`, clawhub CLI) is packaging-only and held; `references/patterns.md`
only qualifies overstated frequency claims, which the house already rejects as
proof, so nothing durable is absorbed there.

Probe: `scripts/vtip-probe.js` covers all three Unicode hyphens for both issue
types with exact span and suggestion, four negative cases (em dash, U+2015,
U+2012 figure dash, bare "works out" idiom), the separator-dash carve-out under
`\n` / U+2028 / U+2029 and mixed runs, and a bounded-time guard on 8000-char
U+2028 / U+2029 runs.

Verification: vendored `patterns.js` byte-identical to the tip blob, live and
monorepo installs byte-identical, `bash scripts/smoke.sh` green (27 passed /
0 failed) in both installs, `check-engine-pin.sh` note updated to the new tip.


## 9. v3.41.0 absorb (2026-12-07) -- zero-weight detector types + gated minimizers

Base `a5d6bae..v3.41.0` (`439a243`). Engine pin only: `scripts/patterns.js` and
`scripts/validate.js` are byte-identical to the raw tag after EOL normalisation;
the packaging banner on `validate.js` is preserved (strip-and-hash compare, not
a banner overwrite). `detector/CATEGORIES.md` is an editorial adaptation, so the
durable mappings were written into `references/categories.md` in house voice
instead of vendoring the upstream file.

Adopted (opinion):
- `tradeoff-free-promise` (minor, adopted) and `less-more-reframe` (minor, adopted)
  are both zero-authorship-weight detector types. They expand mechanical signal
  coverage without touching score, label, probabilities or classification.
- `negative-parallelism` minimizer "rather than merely / simply / just" and
  "is not simply" (minor, adopted) are gated: one alone passes, two in a paragraph
  or a nearby second frame fire. Pairing runs on every match position before
  deduplication.
- Mannered prose and descriptive compound labels (minor, adopted) are judgment
  entries in `references/categories.md` section C; no regex is written for them.

Held:
- Upstream `--mode structure`, the pattern-catalog restructure into D1-D4, the
  README reorganisation, the dogfooded `scripts/detect.js` / `diff-spans.js`
  wrappers and the shipped Vale style pack. These are editorial/CLI machinery
  outside this package's detector-only mission; simple-english already covers
  mechanical form control, and the score-free contract stays untouched.

Conflict decisions: none. The upstream zero-weight stance matches the house rule
that a pattern common in human marketing copy cannot establish authorship.

Probe: `scripts/v3410-probe.js` covers both new types with positive and negative
spans, the lone-minimizer clean case, the two-minimizer firing case and the
technical "simply connected / simply typed" carve-out. 11 checks, all pass.

Verification: `bash scripts/smoke.sh` green (28 passed / 0 failed after wiring
the new probe), `check-engine-pin.sh` note updated to `v3.41.0 (439a243)`, live
and monorepo installs byte-identical on the vendored engine files.

## 10. tip 91e3d58 absorb (2026-12-10) -- figure-with-letters + HTML block protection

Base `8a588e8..91e3d58` (40 untagged commits after `v3.41.0`/`439a243`). Engine pin only: `scripts/patterns.js` unchanged, `scripts/validate.js` byte-identical to the tip after EOL normalisation (packaging banner preserved, verified by strip-and-hash of the body against the raw blob).

Adopted (minor, both non-blocking fidelity fixes):
- #590 -- `NUMBER` matches only digits (with optional exponent), so figures with attached letters/units (`200ms`, `$5M`, `16GB`, `2nd`) compare by digits. `number-missing`/`number-added` now warn on a real digit change and stay silent on a spelling-out or unit-only change of the same figure; `2nd` -> `second` warns as `2` -> `two` already did.
- #522/#588 -- `protectedRegions()` detects CommonMark HTML blocks (marker-ended types and type-6/7 tags), so re-indenting markup inside a block is protected like fenced/indented code. `claimProse()` masks only the markup, keeping claim text (comments included) visible to claim checks, so a dropped negation inside a comment still warns. Type-7 tags cannot interrupt a paragraph, so an autolink does not swallow it.

Held: none new. The two changed primary paths were `CHANGELOG.md` and `detector/validate.js` only.

Conflict decisions: none. Both fixes strengthen preservation fidelity without adding an authorship signal.

Probe: `scripts/vtip3-probe.js` covers attached-unit digit warnings, figure equivalence, ordinal spelling-out, HTML re-indent protection, the html-block protected-region kind and a comment claim flip. 8 checks, all pass.

Verification: `bash scripts/smoke.sh` green (30 passed / 0 failed); `check-engine-pin.sh` note updated to tip `91e3d58` (its `DRIFT validate.js` line is the known packaging-banner artifact, not real drift). Detector skill 1.3.6 -> 1.3.7; package version 2.14.12 -> 2.14.13.

## 11. tip 31c6a9a absorb (2026-12-26) -- held fence resolved; role-inflation + CommonMark fence fixes

Base `4c6a9b4..31c6a9a` (post-`v3.43.0`, tag `4bb8904`; full `31c6a9aab87c6dcb17a42d1769d351613b4e2751`). The vendored `patterns.js` blob had matched `4c6a9b4` since 2026-12-13; SOURCES carried a stale `91e3d58` label. The engine pin is now `31c6a9a`; `patterns.js` blob `8c5a1236af234cc00bb4063556bf6eb8043a5b88` and `validate.js` body blob `9f280fde73cc1d6adbc1cb7fc37a37dcc8a09658` (packaging banner preserved, strip-and-hash compared).

Adopted (opinion):
- `role-inflation` (#529, moderate): the 59th detector type, medium severity, lowest nonzero weight (2). It matches play/plays/played/playing plus a vital/crucial plus role/part in a bounded window; `key`/`important`/`significant`/`major` and "the crucial role of" stay clean. A supported medical use is a documented false positive that stays in the minimal label. Absorbed into `references/categories.md` (type count 58 -> 59), localized in house voice.
- `--!>` comment-end masking (#603, minor): HTML-block claim masking accepts `--!>` like `-->`; the CommonMark comment block itself still ends only at `-->`, so the protected region stays open past `--!>`. Absorbed.
- List-item fence masking rewrite (#501/#604, moderate): accepts CRLF, bare CR, U+2028/U+2029, standalone HTML comments and ignore-marker pairs; prose after a simple list-item fence is scored instead of silently dropped. Absorbed.
- Mid-paragraph `?`/`!` hard-wrap continuation (#572, minor): a wrapped run continues across a mid-paragraph question mark or exclamation point while ellipses stay terminal. Absorbed.
- Wrapped inline-code ignore markers (#619/#621, moderate): a code span wrapping onto the next paragraph line that holds `<!--` or `<pre>` is code and no longer hides a later ignore-start marker. Absorbed.

Fixture/harness regeneration:
- `scripts/engine-fixtures.js` refreshed verbatim from upstream `detector/patterns.test.js` at `31c6a9a` (blob `44d2cbf482cd74a66af8a59569d1ddecc124aa94`): 413 checks, up from 278 pinned to `9d5a999`. The refreshed upstream suite loads `./fixtures/snapshots.js` and `fixtures/differential-snapshots.json`, which are now vendored verbatim under `scripts/fixtures/` (blobs `e3c94211621e2a0275f82bc58e892dbebec0156d` and `fc72836447e91b7c40259e6f75503e3969d362e0`).
- The four old failures (`#123` plain-mode blockquote paragraph scoring, `#189` multiline blockquote LF and CRLF offsets, `#235` sentence-span boundary shape) were stale `9d5a999` expectations, not engine bugs: the refreshed suite at the same tip passes all 413 checks against the new engine.
- `scripts/vtip3-probe.js` was corrected. The previous version inverted its #590/#522 expectations (it asserted `200ms -> 20ms` was silent, `$40M -> $40 million` warned, and a simple `div` was not an html-block), which contradicted the installed engine and upstream's own tests. It now covers #590 figure comparison, #522 HTML-block protection, #603 `--!>` masking, #529 role-inflation and #619 wrapped inline-code ignore markers.

Held: the `check-style.js` grouped-number / sentence-final-period fix and corpus fetch retry pacing remain outside `primary_paths` and are not vendored. Upstream `detector/validate.test.js` is not vendored because it reads the frozen rewrite corpus; smoke plus `vtip3-probe.js` cover the validator delta.

Conflict decisions: none. The engine stays signals-only; role-inflation is a low-weight style signal, never authorship proof.

Verification: `bash scripts/smoke.sh` green (30 passed / 0 failed); `node scripts/engine-fixtures.js` 413 checks passed; `check-engine-pin.sh` patterns match (validate DRIFT is the packaging-banner artifact); `references/scoring-and-limits.md` re-measured from `scripts/severity-bands.js`; `python tests/test_voice_contracts.py` green after aligning stale README skill versions. Detector skill 1.3.8 -> 1.3.9; package version 2.14.22 -> 2.14.23.
