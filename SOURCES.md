<!-- markdownlint-disable MD007 -->

# Tracked ingest sources

Machine-facing version pins for external material regularly reviewed or
ingested into this humanizer skill. **This file is the only source of truth for
last-ingested versions, clone paths, ingest procedure, and package version bump
policy.** Editorial principles and file-mapping live in [`AGENTS.md`](./AGENTS.md).

When the user says **"update humanizer sources"** (or equivalent), follow
[Update procedure](#update-procedure) below. Do not re-read whole upstream trees
from scratch when a pin exists: pull, then diff only what changed after
`last_ingested_ref`.

## Package versions

| Field | Value |
| --- | --- |
| package | `apoapostolov/humanizer` (monorepo) |
| package_version | `2.14.25` |
| package_path | `.` |
| skills | `skills/humanizer/`, `skills/simple-english/`, `skills/ai-writing-detector/`, `skills/writing-prose/`, `skills/writing-voice/`, `skills/short-humanizer/` |
| humanizer_skill_version | `1.7.20` (public generic edition; the personalized live Hermes copy is a separate edition at 1.11.2 carrying `references/apo-voice-profile.md` and is never overwritten from this repo) |
| simple_english_skill_version | `2.4.2` |
| ai_writing_detector_skill_version | `1.3.10` |
| writing_prose_skill_version | `1.2.13` |
| writing_voice_skill_version | `1.1.0` (generic; the personalized Hermes copy stays at `~/.hermes/skills/user-profile/writing-voice`) |
| short_humanizer_skill_version | `1.0.0` |
| live_humanizer_path | `~/.hermes/skills/writing/humanizer` |
| live_simple_english_path | `~/.hermes/skills/writing/simple-english` |
| live_ai_writing_detector_path | `~/.hermes/skills/writing/ai-writing-detector` |
| live_writing_prose_path | `~/.hermes/skills/writing/writing-prose` |
| live_short_humanizer_path | `~/.hermes/skills/writing/short-humanizer` |
| last_sources_sync | `2026-12-28T17:10:00+02:00` |
| last_package_release | `2026-08-17` (2.0.0, plain-english renamed to simple-english + upstream STE catalog merge) |

### Version bump policy (semver)

| Change type | Bump | Example |
| --- | --- | --- |
| Source ingestion only (upstream absorb, pin updates, SOURCES.md, no new public capability story beyond ingested material) | **patch** `0.0.+1` | `1.1.0` → `1.1.1` |
| Skill API / workflow / modes / packaging (new skill folder, install contract) | **minor** `0.+1.0` | `1.0.3` → `1.1.0` |
| Breaking redesign of a skill contract | **major** `+1.0.0` | rare |

Hard rule: **"update humanizer sources"** and other humanizer ingest-only work
MUST bump **patch only**. Do not bump minor for an upstream absorb.

`simple-english` and `ai-writing-detector` keep their own `version` in each
skill's `SKILL.md`. Bump those fields when the skill changes; bump monorepo
`package_version` when the release ships.

After a release-worthy change: bump `package_version` here and in
`CHANGELOG.md` / `README.md`, then set `last_sources_sync` when humanizer
sources were touched.

## Packaged skills (this monorepo)

### simple-english

| Field | Value |
| --- | --- |
| id | `simple-english` |
| status | `packaged_skill` |
| skill_version | `2.4.2` |
| path | `skills/simple-english/` |
| live_clone | `~/.hermes/skills/writing/simple-english` |
| upstream_kit | `https://github.com/woosal1337/blog/tree/main/videos/ep01-the-cure-for-ai-slop` (original); merged 2026-08-17 from Hermes optional-skill `creative/simple-english` (ASD-STE100 Issue 9 catalog, checklist, use-cases) |
| lands_in | monorepo `skills/simple-english/` (SKILL, references, `scripts/voice_lint.py`; canonical agent copy re-homed to `user-profile/writing-voice/scripts/`) |
| note | Strict STE procedures plus a judgment-led flavored mode for technical prose. The linter reports form; it does not own product voice. Formerly `plain-english` (renamed 2026-08-17). |

### ai-writing-detector

| Field | Value |
| --- | --- |
| id | `ai-writing-detector` |
| status | `packaged_skill` |
| skill_version | `1.3.10` |
| path | `skills/ai-writing-detector/` |
| live_clone | `~/.hermes/skills/writing/ai-writing-detector` |
| upstream_engine | `conorbronsdon/avoid-ai-writing` `detector/patterns.js` @ tip `1486d6932d0b` (post-`v3.43.0`; Markdown-link false-positive fix (#640): real link text no longer flags as `ai-placeholder` and in-page anchor links no longer count toward `hashtag-stuff`, while stub targets and dummy addresses still flag; prior engine fence `31c6a9a`; prior engine pin `4c6a9b4`, previously mislabelled `91e3d58`; adds the `role-inflation` 59th type (#529), `--!>` comment-end masking inside HTML-block claim checks (#603), list-item fence fixes (#501), wrapped inline-code ignore markers (#619/#621), hard-wrap `?`/`!` continuation (#572); already present: figure-with-attached-letters digits comparison (#590) and CommonMark HTML-block markup masking that keeps claim text (#522); quote masking, blockquote recognition, staged discovery #238/#346/#347, negative-parallelism type, word-joiner word-boundary rule, ignore markers #351/#352/#353, false-concession narrowing #211/#359, windowed low-TTR #361, preservation vs residual split #204, literal-sense carve-outs #212, `features` noun/verb split #351/#384/#391/#393/#387, per-sentence lookalike gate #389/#390, concrete word-table suggestions #215/#380, word-weighted long-document score #382 via package `scripts/longdoc.js`, dead/long-live performed-insight match retired to judgment #351, house-style typography reduced to a zero-weight plain-mode style check #351, sentence-unit regex made linear on long tab runs after a table delimiter or thematic break with matching unchanged #418, exported CONTEXT_MODES/SOURCE_MODES #413/#414, preservation `stats.indentedBlocks` counts only real indented code blocks #422, HTML `<li>` lead-term separator dashes and glossary rhythm excluded from em-dash/uniformity #438, out-of-the-box boilerplate and hyphenation also match Unicode hyphens U+2010/U+2011 and en dash U+2013 #140, em-dash separator carve-out no longer scans U+2028/U+2029 runs quadratically with matching unchanged, zero-weight `tradeoff-free-promise` and `less-more-reframe` detector types, gated `negative-parallelism` minimizer forms #505, Mannered prose + descriptive compound label judgment entries #508/#509) |
| upstream_stylometry | `yanstd888/humanizer-lint` @ tip `8f6836a1a5273ee45214163cf07be83e8fa48509` (post-`v1.7.0`) — narrow slice only (tokenizer, Markdown sanitizer, variation metrics, rhythm rules); lexical packs, compression ratio, score and PASS/FAIL gate not vendored. Pin and policy in source 6 below. |
| lands_in | monorepo `skills/ai-writing-detector/` + `.github/workflows/ai-writing-detector.yml` |
| note | Signals-only local report plus optional hosted spread (`--upload`). Chase handoff to humanizer. Not authorship proof. Stylometry mode reports shape numbers with no score or status. |

### short-humanizer

| Field | Value |
| --- | --- |
| id | `short-humanizer` |
| status | `packaged_skill` |
| skill_version | `1.0.0` |
| path | `skills/short-humanizer/` |
| live_clone | `~/.hermes/skills/writing/short-humanizer` |
| upstream_kit | `https://github.com/thecodebeatz/short-humanizer` @ `3836a2a67587e0e7d725d7e005fa394504f42eae` |
| lands_in | monorepo `skills/short-humanizer/` (SKILL, LICENSE, `agents/openai.yaml`) |
| note | Compact 26-tell rewrite. House hybrids: stacked dashes only (no hard dash ban), keep passive when the actor is unknown, match source quote family. Not a voice catalog and not a detector. |

### writing-prose

| Field | Value |
| --- | --- |
| id | `writing-prose` |
| status | `packaged_skill` |
| skill_version | `1.2.7` |
| path | `skills/writing-prose/` |
| live_clone | `~/.hermes/skills/writing/writing-prose` |
| upstream_kit | `https://github.com/vale-cli/vale` (binary + style packs; house config is ours) |
| lands_in | monorepo `skills/writing-prose/` (SKILL.md, `references/required-checks.md`, `references/narrative-architecture.md`, `references/scientific-register.md`, `scripts/vale-lint.sh`, `vale/vale.ini`, `vale/styles/`) |
| note | Vale-assisted prose craft. Editorial judgment owns voice; deterministic findings are reread prompts, not automatic rewrites. |

## Active ingest sources

Sources we regularly pull meaningful **humanizer** skill content from. Order is
priority. Detector-engine file drops land in **ai-writing-detector**, not
humanizer.

### 1. conorbronsdon/avoid-ai-writing

| Field | Value |
| --- | --- |
| id | `avoid-ai-writing` |
| status | `active_ingest` |
| repo | `https://github.com/conorbronsdon/avoid-ai-writing` |
| release_tag | `v3.43.0` (tag `4bb8904`; engine pin moved to tip `1486d6932d0b`; editorial absorbed from tip `31c6a9a`) |
| release_url | `https://github.com/conorbronsdon/avoid-ai-writing/releases/tag/v3.43.0` |
| last_ingested_version | `2026-12-28 engine tip 1486d6932d0b (31c6a9a..1486d69: #640 Markdown-link false-positive fix in detector/patterns.js, ANCHOR_LINK_START anchor carve-out and bracket link-target lookahead for AI_PLACEHOLDERS; CHANGELOG note only, no editorial change; behavioral probes proved linkText ai-placeholder and 6-link TOC hashtag-stuff false positives gone, stub target still clean). Prior: 2026-12-26 engine fence resolved at tip 31c6a9a (re-vendored patterns.js/validate.js with the packaging banner, refreshed engine-fixtures.js from upstream detector/patterns.test.js to 413 checks, vendored the upstream differential snapshot harness under scripts/fixtures/, fixed vtip3-probe.js to the installed engine). Prior: 2026-12-25 editorial tip 31c6a9a (4bb8904..31c6a9a: absorbed the no-confidence-intervals caveat on the HAP-E comma-separated hyphen-pair counts into humanizer's provenance.md; HELD the check-style.js grouped-number / sentence-final-period fix and corpus fetch retry pacing as outside primary_paths and not vendored, and the detector engine delta under the existing fixture/harness fence; engine pin stays at tip 91e3d58). Prior: v3.43.0 (tag 4bb8904c437c0cdaa54c40e40f37c4860a93b674: absorbed "Role inflation" under Significance inflation and "Documentation hedges" under Speculative gap-filling as judgment-only tells into humanizer's pattern-catalog and the detector category map; HELD the new low-weight `role-inflation` 59th detector type, the wrapped inline-code ignore-marker fix (#619/#621) and the nested list-item code-fence fix (#501/#629) under the engine fence at tip 91e3d58 pending fixture/harness regeneration). Prior: v3.42.0 + editorial tip 2da78ab (tip be9d873..2da78ab: absorbed the widened vague-attribution tell into the humanizer pattern-catalog (industry analysts say / industry reports show / industry insiders believe alongside experts say / critics argue / reports suggest); HELD the new detector engine delta (vague-attribution unnamed-source regex + CommonMark indented-code list fence), engine pin stays at tip 4c6a9b4, re-vendor still needs the fixture/harness regeneration. Prior: v3.42.0 tag diff 4c6a9b4..1ae1baa over primary_paths is CHANGELOG.md version header + two tooling Fixed bullets, no engine file change, so the engine pin stayed at 4c6a9b4. Tip be9d873 4c6a9b4..be9d873 editorial gains absorbed into humanizer: new judgment-only "Vague connection" catalog entry sourced to Wikipedia Signs of AI writing (no detector rule, no measured baseline), and concrete "showcasing"/"underscores" fix suggestions that put "cut the clause" first and cut a trailing ", underscoring its importance" participle instead of swapping it. Engine delta in the same range (list-item fence scanner rewrite accepting CRLF, standalone single-line HTML comments and ignore-marker pairs; `--!>` masked in HTML-block claim checks) HELD, not vendored: it breaks 4 of the 278 vendored engine fixtures pinned to the older 9d5a999 test snapshot, and the new upstream patterns.test.js depends on snapshots.js + differential-snapshots.json which this package deliberately does not vendor. Re-vendor needs a deliberate fixture/harness regeneration.) | 2026-12-22 editorial tip 4f9ba31 (2da78ab..4f9ba31: absorbed the SKILL.md detector-mode mapping (blog=general, technical-blog/docs=technical, casual=personal, linkedin/investor-email=marketing; profile names rejected) into ai-writing-detector, and the references/patterns.md HAP-E uncertainty qualifiers, which the humanizer catalog already matches; HELD the detector engine delta covering CommonMark list fences, bare CR/U+2028 line splitting and hard-wrap ?/! runs, so the engine pin stays at tip 91e3d58 pending fixture/harness regeneration)` |
| last_ingested_ref | `1486d6932d0b6f373031696e2203d4b62d62b5b2` |
| last_ingested_at | `2026-12-28T17:10:00+02:00` |
| last_checked_at | `2026-12-28T17:10:00+02:00` |
| compare_base | `1486d6932d0b` |
| local_clone | `avoid-ai-writing` |
| clone_policy | third-party → `<git-ext>` only |
| primary_paths | `SKILL.md`, `CHANGELOG.md`, `detector/CATEGORIES.md`, `detector/patterns.js`, `detector/validate.js`, `references/patterns.md`, `README.md` |
| lands_in | **Editorial (humanizer):** `skills/humanizer/references/vocabulary-tiers.md`, `ai-ism-audit.md`, `pattern-catalog.md` (56–73, 86–99, 110; 9/16/56/72/74/98/99/101 extensions; 7 em-dash style-only note), `SKILL.md`, `required-checks.md`, `humanizing-text.md`, `provenance.md`. **Engine (ai-writing-detector):** `skills/ai-writing-detector/scripts/{patterns,validate,analyze}.js`, `references/categories.md`, measurement/scoring refs (severity bands read off the pinned engine, so they stay true to the pin) |
| ingest_policy | Split by mission. Humanizer absorbs durable editorial patterns, tier tables, audit modes, never-inject. Rewrite into humanizer voice. Reject detector-evasion defaults and authorship-proof theater inside humanizer. **Vendor** JS detector + validate + category map into `skills/ai-writing-detector/` only. Do not put the engine inside humanizer. Corpus/PROOF stay upstream-only (document findings in ai-writing-detector refs). Treat FPR/TPR/AUC as measurement notes, not product claims. Engine fence resolved 2026-12-28 at tip `1486d6932d0b`: `patterns.js` blob `c9c97f91924ed49449bb21096422617bd9f1cd10daef28592db6fa4bd5f5898c`; prior 2026-12-26 tip `31c6a9a`: `patterns.js` blob `8c5a1236af234cc00bb4063556bf6eb8043a5b88`, `validate.js` body blob `9f280fde73cc1d6adbc1cb7fc37a37dcc8a09658` (packaging banner kept), `engine-fixtures.js` refreshed to upstream `detector/patterns.test.js` at the same tip (413 checks) with the differential snapshot harness vendored under `scripts/fixtures/`, and `vtip3-probe.js` corrected to the installed engine; `check-style.js` stays not vendored. Prior fence history: held 2026-12-21 through 2026-12-25 because the `4c6a9b4..31c6a9a` delta broke four of the 278 fixtures pinned to the `9d5a999` test snapshot. |
| next_check | On newer tag than `v3.43.0`, or untagged commits on default branch after tag `v3.43.0`. |

Diff helpers:

```bash
# After git fetch in local_clone:
git -C avoid-ai-writing fetch --tags origin
git -C avoid-ai-writing tag -l 'v*' --sort=v:refname | tail -5
git -C avoid-ai-writing log --oneline a5d6bae7c0d..origin/main
git -C avoid-ai-writing diff a5d6bae7c0d..origin/main -- SKILL.md CHANGELOG.md detector/CATEGORIES.md detector/patterns.js detector/validate.js references/patterns.md README.md
```

### 2. blader/humanizer

| Field | Value |
| --- | --- |
| id | `blader-humanizer` |
| status | `active_ingest` |
| repo | `https://github.com/blader/humanizer` |
| release_tag | `v5.0.2` |
| release_url | `https://github.com/blader/humanizer/releases/tag/v5.0.2` |
| last_ingested_version | `5.0.2 tip (772ddef05eaca885ea74a24eb3ff56c96a200a3b)` |
| last_ingested_ref | `772ddef05eaca885ea74a24eb3ff56c96a200a3b` |
| last_ingested_at | `2026-12-21T20:00:00+02:00` |
| last_checked_at | `2026-12-21T20:00:00+02:00` |
| local_clone | `blader-humanizer` |
| clone_policy | third-party → `<git-ext>` only |
| primary_paths | `SKILL.md`, `README.md`, examples, changelog if present |
| lands_in | `skills/humanizer/SKILL.md`, `skills/humanizer/references/humanizing-text.md`, `skills/humanizer/references/ai-ism-audit.md`, `skills/humanizer/references/pattern-catalog.md` (79-80, 11/21 extensions; 9 split/countdown/tail forms), `skills/humanizer/references/vocabulary-tiers.md` (gated vocabulary), `skills/humanizer/references/required-checks.md` (workflow rules; five-tell post-rewrite sweep; historical catalog) |
| ingest_policy | Primary same-family upstream. Import durable tells and examples. Do not adopt hard em/en dash bans. Prefer light-edit default for human-authored input. Keep information-over-shape and no-fabrication rules. Voice sample outranks generic style defaults. v2.11.0 plain-language reskin of upstream SKILL.md not adopted (house voice already plain); absorb new tells and FP carve-outs only. v4.0.0 absorbed the two durability gains only: the concrete injection forms in the data-not-instructions rule, and file-mode whole-file read plus coverage reporting. **Rejected** v4.0.0's "add a specific detail you know to be true" (and the same move in pattern 14): the house rule is source-supported specifics only, never invented fact. Held: the Before/After example rewritten for nearly every pattern (this catalog carries its own examples), pi install steps, and the README sponsorship/badge churn. **v5.0.1/v5.0.2:** absorbed the durable surface forms and carve-outs from the prose tightening (compressed verdict closers, deep-saying metaphors, staged announcements and objections, negative-then-positive clusters, list ordering, code/path/range dash carve-outs, precise hedges) into `references/pattern-catalog.md` tell 111. Held again: the rewritten Before/After examples across the 26 patterns, the hero SVG, the install-section reshuffle and the version header. Standing reject retained: the claim that a writer may add a fact known to be true when the draft and sources do not mention it. |
| next_check | On newer tag than `v4.0.0`, or untagged commits on default branch after `last_ingested_ref` if the user wants tip tracking. |

Diff helpers:

```bash
git -C blader-humanizer fetch --tags origin
git -C blader-humanizer tag -l 'v*' --sort=v:refname | tail -5
git -C blader-humanizer log --oneline 43c97670b563cfa75e4f16ef00c32e933104d10a..origin/main
git -C blader-humanizer diff 43c97670b563cfa75e4f16ef00c32e933104d10a..origin/main -- SKILL.md README.md
```

### 3. hardikpandya/stop-slop

| Field | Value |
| --- | --- |
| id | `stop-slop` |
| status | `active_ingest` |
| repo | `https://github.com/hardikpandya/stop-slop` |
| release_tag | *(none — untagged repo)* |
| last_ingested_version | `tip@8da1f03` |
| last_ingested_ref | `8da1f030185bdfe8471220585162991eaeb970e9` |
| last_ingested_at | `2026-08-04T00:00:00-07:00` |
| last_checked_at | `2026-10-29T04:20:00+02:00` |
| compare_base | `8da1f03` |
| local_clone | `hardikpandya-stop-slop` |
| clone_policy | third-party → `<git-ext>` only |
| primary_paths | `SKILL.md`, `references/phrases.md`, `references/structures.md`, `references/examples.md`, `CHANGELOG.md` |
| lands_in | `skills/humanizer/references/pattern-catalog.md` (false agency, Wh- opener, negative listing, staccato fragments, rhetorical setups, narrator-from-a-distance, announced significance, additive hedge, narrative arc template), `skills/humanizer/references/required-checks.md` (revision gate), `skills/humanizer/references/vocabulary-tiers.md` (throat-clearing openers, emphasis crutches), `skills/humanizer/SKILL.md` (quick checks pointer) |
| ingest_policy | Import durable structural tells: false agency (inanimate subject doing human verb), Wh- opener crutch, negative-listing buildup, staccato fragments, rhetorical setups (*What if...?*, *Here's what I mean:*, *Think about it:*, *And that's okay*), narrator-from-a-distance, announced significance (*this is what X actually looks like*), additive hedge escalation (*not just X but also Y*), narrative arc template (*By the time X, I was Y*), throat-clearing openers, emphasis crutches, business-jargon replacement table. **Reject** absolute adverb bans and hard em-dash bans as authorship proof — house stance stays cluster-based (patterns 7, 12). Scoring rubric (1-10 across 5 dimensions, 35/50 gate) lands as a **revision gate**, not a detector or authorship claim — consistent with `signals-not-proof`. Rewrite into humanizer voice. |
| next_check | Untagged repo — diff `8da1f03..origin/main` on `primary_paths` each scan. |

Diff helpers:

```bash
git -C hardikpandya-stop-slop fetch origin
git -C hardikpandya-stop-slop log --oneline 8da1f030185bdfe8471220585162991eaeb970e9..origin/main
git -C hardikpandya-stop-slop diff 8da1f030185bdfe8471220585162991eaeb970e9..origin/main -- SKILL.md references/
```

### 4. cursor/plugins unslop

| Field | Value |
| --- | --- |
| id | `cursor-unslop` |
| status | `active_ingest` |
| repo | `https://github.com/cursor/plugins` |
| release_tag | *(none — repo publishes no releases)* |
| last_ingested_version | `tip@35a9094` (`pstack/skills/unslop/SKILL.md` rewritten into terser one-liners over the same tell ids 3/5/7-33; no new tell, the stricter rule 13 dash ban is a standing reject; pin moved, nothing ingested) |
| last_ingested_ref | `35a90942` |
| last_ingested_at | `2026-11-13` |
| last_checked_at | `2026-11-18T17:00:00+02:00` |
| local_clone | `cursor-plugins` |
| clone_policy | third-party → `<git-ext>` only |
| primary_paths | `pstack/skills/unslop/SKILL.md` (note: under `pstack/`, not `skills/`) |
| lands_in | `skills/humanizer/references/vocabulary-tiers.md` ("Abstract metaphor nouns" section), `skills/humanizer/references/required-checks.md` ("Interchangeability test" under revision gate), `skills/humanizer/references/pattern-catalog.md` (Secondary cleanup patterns: mid-sentence colon crutch; absorbed tells 108 mannered prose, 109 over-compression) |
| ingest_policy | Low-frequency single-file source. Absorb only items not already covered by avoid-ai-writing / blader / stop-slop catalogs. **Reject** the absolute em-dash ban (pattern 13, including its no-parentheses/no-en-dash extension) — standing reject: hard dash bans as authorship proof. **Reject** "adding soul" injection guidance — conflicts with never-inject guardrails (fake first person, manufactured stakes). Rewrite absorbed material into humanizer voice; no wholesale pattern numbering import. |
| next_check | Diff `24621db..origin/main -- pstack/skills/unslop/SKILL.md` on scan. |

### 5. thecodebeatz/short-humanizer

| Field | Value |
| --- | --- |
| id | `short-humanizer` |
| status | `active_ingest` |
| repo | `https://github.com/thecodebeatz/short-humanizer` |
| release_tag | *(none — untagged repo)* |
| last_ingested_version | `tip@3836a2a` |
| last_ingested_ref | `3836a2a67587e0e7d725d7e005fa394504f42eae` |
| last_ingested_at | `2026-10-29T03:56:00+02:00` |
| last_checked_at | `2026-10-29T03:56:00+02:00` |
| compare_base | `3836a2a` |
| local_clone | `short-humanizer` |
| clone_policy | third-party → `<git-ext>` only |
| primary_paths | `skills/short-humanizer/SKILL.md`, `README.md`, `LICENSE` |
| lands_in | `skills/short-humanizer/` (sibling packaged skill; not folded into humanizer) |
| ingest_policy | Keep as a compact sibling. Absorb durable tell-list edits into `skills/short-humanizer/SKILL.md`. Rewrite into house voice. **Hybrid** the hard em/en dash ban (item 8): stacked dashes only; keep a source dash used on purpose; do not add dashes for drama. **Hybrid** curly-quote flattening (item 21): match the source quote family on unedited spans; do not add curly quotes. **Hybrid** passive voice (item 11): keep it when the actor is unknown or the object is the point. **Reject** wholesale paste into `skills/humanizer/` (humanizer stays the catalog). **Reject** experiment corpora, judge prompts, and Claude plugin metadata. **Reject** SOUL.md injection as the install path; this package is a skill folder. |
| next_check | Untagged repo — diff `3836a2a..origin/main` on `primary_paths` each scan. |

Diff helpers:

```bash
git -C short-humanizer fetch origin
git -C short-humanizer log --oneline 3836a2a67587e0e7d725d7e005fa394504f42eae..origin/main
git -C short-humanizer diff 3836a2a67587e0e7d725d7e005fa394504f42eae..origin/main -- skills/short-humanizer/SKILL.md README.md LICENSE
```

### 6. yanstd888/humanizer-lint

| Field | Value |
| --- | --- |
| id | `humanizer-lint` |
| status | `active_ingest` (stylometry slice only) |
| kind | `git` |
| repo | `https://github.com/yanstd888/humanizer-lint` |
| release_tag | `v1.7.0` |
| release_url | `https://github.com/yanstd888/humanizer-lint/releases/tag/v1.7.0` |
| last_ingested_version | `1.7.0 + tip 8f6836a (sanitizer link-label bound)` |
| last_ingested_ref | `8f6836a1a5273ee45214163cf07be83e8fa48509` |
| last_ingested_at | `2026-12-22T17:15:00+02:00` |
| last_checked_at | `2026-12-22T17:15:00+02:00` |
| compare_base | `8f6836a` |
| local_clone | `humanizer-lint` |
| clone_policy | third-party → `<git-ext>` only |
| primary_paths | `scripts/utils/tokenizer.mjs`, `scripts/utils/sanitizer-mapped.mjs`, `scripts/utils/metrics-core.mjs`, `scripts/core/analyzer-core.mjs`, `scripts/core/rhythm-checks.mjs`, `rules/en-slop.json`, `profiles/default-human.json`, `tests/corpus/en-pre-llm-essay.txt` |
| lands_in | `skills/ai-writing-detector/scripts/stylometry.mjs`, `skills/ai-writing-detector/scripts/stylometry/`, `skills/ai-writing-detector/scripts/stylometry-fixtures.mjs`, `skills/ai-writing-detector/references/stylometry.md` |
| ingest_policy | Absorb **measurements only**: sentence and paragraph variation, adjacent delta, MATTR, repeated n-grams, uniform runs, flat paragraphs, repeated openings. **Reject** the lexical slop packs (the detector engine already owns phrase catalogs; two registers would drift), the score, `passScore`, the PASS/FAIL status line and its rhythm/distribution gates. The gate is uncalibrated: upstream's own pre-LLM human essay returns `FAIL` at score 86 because none of its sentences is six words or shorter, so importing it would demand invented fragments. **Reject** `voiceProfileDeviation` (needs a profile and invites a verdict). **Reject** the deterministic DEFLATE compression ratio (the detector already measures repetition with function-word trigram entropy). Keep metric definitions byte-compatible and prove it: `scripts/stylometry-fixtures.mjs` pins upstream v1.5.1 numbers, and a port that drifts fails the suite. Any absorbed change is patch-only unless it adds a mode. **v1.6.0:** absorbed the link-target fix (every Markdown link keeps its text and drops its target, relative and mailto included, so a relative link no longer counts two words of markup as prose). Rejected the analyzer-core modularization: `v1.6.0` moved the rhythm functions into `scripts/core/rhythm-checks.mjs` and rewrote `analyzer-core` around them, but the metric definitions on the parity text are unchanged to four decimals, so no port change was owed. Rejected the `editorial` block added to `rules/en-slop.json` (hook and opener lists, replacement hints) as a lexical register this slice does not ship. **v1.7.0:** pin advanced with no port change. Of the eight `primary_paths`, only `rules/en-slop.json` and `scripts/core/analyzer-core.mjs` moved: 15 new English `SLOP_PHRASE` rules (EN061-EN077, minus EN066 and EN073) plus four replacement hints, and ignore-directive regex hardening against polynomial backtracking including the `--!>` close form. Both stay rejected: one phrase catalog per repo, and the analyzer regex fixes are outside the measurement slice. The tokenizer, sanitizer, metrics, rhythm checks, default profile and pre-LLM essay corpus are byte-unchanged, so no port was owed; the parity fixture stays 12 passed / 0 failed. **2026-12-22 tip 8f6836a:** ported the single-line sanitizer link-label bound (`[^\]]+` -> `[^\]]{1,300}`); upstream adds a 100k-unpaired-bracket perf guard. The unpaired-bracket probe on the vendored sanitizer dropped from 12495 ms to linear, parity fixture stays green (13 passed / 0 failed); all other post-v1.7.0 commits are docs, SEO and demo-asset churn. |
| next_check | On a tag newer than `v1.7.0`, or untagged commits after `8f6836a`. Diff `primary_paths` in `humanizer-lint`; re-run the parity fixture and the upstream `scripts/analyze.mjs` on the same text to confirm the metric lines still match to four decimals. |

Diff helpers:

```bash
git -C humanizer-lint fetch --tags origin
git -C humanizer-lint log --oneline c6b964114caa2e97535742b2f98ae37661c57033..origin/main
git -C humanizer-lint diff c6b964114caa2e97535742b2f98ae37661c57033..origin/main -- scripts/utils/tokenizer.mjs scripts/utils/sanitizer-mapped.mjs scripts/utils/metrics-core.mjs scripts/core/analyzer-core.mjs scripts/core/rhythm-checks.mjs rules/en-slop.json profiles/default-human.json
```

Vendoring evidence recorded at ingest:

- Metric parity on three texts (a 183-word plugin draft, the 283-word
  pre-LLM essay, and upstream's 162-word AI sample): every reported number
  matched upstream to four decimals before the port was accepted.
- Upstream default thresholds (`profiles/default-human.json`): CV `0.45`,
  adjacent delta `4`, short-sentence share `0.15`, long `0.10`, MATTR `0.74`
  (English), pass score `80`.
- The pre-LLM essay: CV `0.5946`, delta `15.5385`, MATTR `0.8276`, long `28.6%`,
  short `0.0%` → upstream `FAIL` at score `86`. That is why the gate stayed out.

## Writing-prose ingest sources

Sources for the `writing-prose` skill. Same update discipline as the humanizer
sources: pins here are the only source of truth; diff after the pin; ingest
only durable gains; patch-only bumps. `kind: release_api` sources are checked
by the scan script via the GitHub releases API (no local clone needed).

### 1. vale-cli/vale

| Field | Value |
| --- | --- |
| id | `vale-cli-vale` |
| status | `active_ingest` |
| kind | `release_api` (Go binary + style packs; no vendored prose) |
| repo | `https://github.com/vale-cli/vale` |
| release_tag | `v3.33.2` |
| release_url | `https://github.com/vale-cli/vale/releases/tag/v3.33.2` |
| last_ingested_version | `3.33.2` |
| last_ingested_at | `2026-12-27` |
| last_checked_at | `2026-12-27T17:05:00+02:00` |
| win11_winget | `3.33.2` binary installed from the GitHub release asset (`ea161253a39e...` checksum verified, 3.33.1 kept as `vale.exe.bak-3.33.1`) because the winget manifest still stops at 3.33.1; WSL `~/.local/bin/vale` upgraded to 3.33.2 from the Linux asset (`ef04b950da57...`, 3.33.1 kept as `.vale-3.33.1`). v3.33.2 (2026-12-26) fixes `vale sync` path containment / GHSA-2rjx-pr55-38x5 (no write into `.git` or through a link leaving StylesPath; only `.ini` files in `.vale-config` read as package settings), warns on digests-less packages over plain HTTP, restores large-project pattern matching speed, reads dasel View values in file order, and keeps the capital on sentence-start fixes; `--if-needed` re-syncs a missing installed file. Verified on both Win11 and WSL 3.33.2: house gate `SKILL.md` 0 errors / 15 warnings, `vale test` 5 passed / 0 failed, `vale sync` in scratch changes no tracked style or config files. No house-style or config change, so `writing-prose` stays 1.2.13. Prior: `3.32.0` installed (winget manifest still 3.32.0 on 2026-12-23, so the v3.33.1 binary upgrade is HELD on Win11); WSL `~/.local/bin/vale` upgraded to 3.33.1 from the GitHub release asset, previous binary kept as `~/.local/bin/.vale-3.31.0`. v3.33.1 (2026-12-23) fixes missed matches since v3.30.0, adds `--no-skip`, `vale completion`, faster vocabularies/AsciiDoc runs, rule timeouts, and "Before you upgrade" breaking changes (single lowercase word is no longer a command; `vale sync`/`ls-config`/`ls-dirs` reject extra args; `VALE_CONFIG_PATH` to a missing file errors; last config key wins; missing-rule W101 warnings). Verified on the WSL 3.33.1 binary: house gate `SKILL.md` 0 errors / 15 warnings (identical to 3.31.0 and Win11 3.32.0), `vale test` 5 passed / 0 failed, and `vale sync` in scratch changes zero style or config files. The only new signal was W101 on three stale `Microsoft.Spelling`, `Microsoft.Weasel`, `Microsoft.Numerals` lines (all `= NO`, rules absent from the pack); removed them from `vale/vale.ini` and proved the gate identical on both 3.32.0 and 3.33.1. No house-style or feature adoption from the breaking changes. Prior: v3.30.0 was an engine-only release: rules can lint a page's markup as well as its prose via new `raw & doc(...)` block scopes (`raw & doc(:heading)`, `:first-block`, `frontmatter`, `raw & url`/`code`/`emphasis`/`strong`/`delimiter`), driven by the existing extension points, plus a new `Markdown` package reproducing markdownlint rules. No Microsoft style-pack rule or house-config change, so `vale sync` changes no tracked style files (verified 2026-12-08). The house config sets `Microsoft.OxfordComma = NO`, so no enabled rule changed; `vale test` is 5 passed / 0 failed on 3.30.0. v3.31.0 binary described in CHANGELOG 2.14.14. v3.32.0 followed 2026-12-16: "rules that are programs" (script rules with once-only setup, token patterns, link/section/vocabulary access, shared modules); no Microsoft style-pack rule or house-config gain, so `vale sync` and the house gate are unchanged and the binary/winget upgrade is HELD (HOUSE style stays single-voice; no feature the config adopts). |
| primary_paths | `vale/styles/` (Microsoft pack via `vale sync`), house config compat, release notes |
| lands_in | `skills/writing-prose/vale/{vale.ini, styles/}`, `skills/writing-prose/scripts/vale-lint.sh`, WSL `~/.local/bin/vale`, Win11 winget `errata-ai.Vale` |
| ingest_policy | On a newer release: update the WSL binary from the GitHub release asset; upgrade the Win11 winget package when its manifest catches up; re-run `vale sync` for style packs; verify the house config and gate still pass (`scripts/vale-lint.sh` on the sample set, then `vale --config vale/vale.ini` on a real draft); absorb only durable rule/config gains and keep the house style single-voice. Do not vendor the upstream binary into the skill tree. Pin updates are patch-only. |
| next_check | On a release tag newer than `v3.30.0`, or when the winget manifest moves past 3.30.0. The house cases use the `.test.yml` extension (a `.tests.yml` file reports `no test cases found`, and `want` is a string rather than a list). 3.24.0, 3.25.1, 3.26.0, 3.27.0 and 3.30.0 run the suite green. |

## Monitor-only sources

Reviewed for signal; not on every-update ingest unless something meaningful appears.

### op7418/Humanizer-zh

| Field | Value |
| --- | --- |
| id | `humanizer-zh` |
| status | `monitor` |
| repo | `https://github.com/op7418/Humanizer-zh` |
| last_ingested_version | *(none — no general content imported)* |
| last_checked_ref | `f4518a8` |
| last_checked_at | `2026-10-29T04:20:00+02:00` |
| note | Chinese adaptation. 2026-09-23 push `f4518a8` rewrites the zh rules around meaning/voice preservation (blader v3.0.0 + stop-slop based, 31 checkpoints) and drops the mechanical-triad/dash edits we already reject; no material beyond what EN upstreams provide. Last reviewed 2026-09-29. |

### Wikipedia: Signs of AI writing

| Field | Value |
| --- | --- |
| id | `wikipedia-signs-of-ai-writing` |
| status | `monitor` |
| url | `https://en.wikipedia.org/wiki/Wikipedia:Signs_of_AI_writing` |
| last_checked_at | `2026-07-15T04:11:17-07:00` |
| note | Primary taxonomy. No git tag; check page history / latest revision on full reviews. |

### GitHub discovery lane

| Field | Value |
| --- | --- |
| id | `github-discovery` |
| status | `discovery` |
| last_checked_at | `2026-07-15T04:11:17-07:00` |
| note | Optional. Promote a repo to `active_ingest` only after a real absorb and a new section in this file. |

## Rejected or on-hold ideas

Do not re-litigate unless upstream evidence improves:

- Detector-score optimization, random typos, fabricated specificity
- Hard em-dash bans as authorship proof
- Shipping third-party detector engines **inside `skills/humanizer/`** (engines
  belong in `skills/ai-writing-detector/` only)
- TTR thresholds as proof of AI authorship
- Mandatory first person in neutral/technical registers
- Using `ai-writing-detector` scores as rewrite targets or integrity verdicts
- `apoapostolov/Forbidden-Lands-2e` as a tracked ingest source (dropped by
  user decision; already-absorbed generalized rules stay in humanizer refs)
- `humanizer-lint` score, `passScore` and PASS/FAIL rhythm gate. Its defaults
  (CV 0.45, adjacent delta 4, short-sentence share 0.15) fail upstream's own
  pre-LLM human essay at score 86 for having no six-word sentences. The
  stylometry slice imports the measurements and refuses the verdict.
- A second lexical slop register beside `scripts/patterns.js`. One phrase
  catalog per repo; the stylometry slice ships no language packs.

## Update procedure

Trigger phrases: `update humanizer sources`, `refresh humanizer upstreams`,
`sync humanizer source versions`, `ingest new humanizer sources`.

1. **Read pins**
   - This file (`SOURCES.md`)
   - `AGENTS.md` maintenance principles and guardrails
   - Current `skills/humanizer/**` package files

2. **For each `status: active_ingest` source**
   - Ensure `local_clone` exists under the correct policy path; clone if missing.
   - `git fetch --tags origin` (or equivalent for the host).
   - Resolve newest release tag and/or default-branch tip.
   - If newest == `last_ingested_version` / `last_ingested_ref` and no newer tag:
     set `last_checked_at` only; skip deep read.
   - If newer:
     - Diff `primary_paths` from `last_ingested_ref` (or `compare_base` tag) to tip.
     - Read upstream changelog between versions when present.
     - Ingest only durable, high-signal improvements. Rewrite into this repo's
       style. Do not copy detector-evasion sludge.
     - Land changes in the files listed under `lands_in` (or new refs if needed).
     - Set `last_ingested_version`, `last_ingested_ref`, `release_tag`,
       `release_url`, `last_ingested_at`, `last_checked_at`, `compare_base`.
     - Clear or update `last_known_upstream_*` if you fully caught up.

3. **Monitor sources**
   - Quick check only (commits since `last_checked_ref`, Wikipedia history).
   - Promote to active ingest + full section only when you actually absorb
     content.

3b. **Writing-prose sources** (`kind: release_api`, e.g. vale)
   - Compare the GitHub latest release tag against the pinned `release_tag`.
   - If newer: read the release notes, re-run `vale sync` for style packs,
     update the binary (WSL release asset; winget when the manifest catches
     up), verify the house gate still passes, then update pins. Patch-only.
   - If unchanged: set `last_checked_at` only.

4. **Package + live skill**
   - **Version bump:** ingest-only → **patch** (`x.y.Z+1`) only. Never minor
     for source absorbs. See [Version bump policy](#humanizer-package-version).
   - Update `CHANGELOG.md` / `README.md` with the new `package_version`.
   - Set `package_version` and `last_sources_sync` in this file.
   - Sync installable tree to `~/.hermes/skills/writing/humanizer/` **only when
     the live copy is the generic edition**. On this host the live Hermes
     editions of `humanizer`, `simple-english`, `ai-writing-detector` and
     `writing-prose` are personalized: they carry
     `references/apo-voice-profile.md` and run ahead of the public versions
     (humanizer 1.11.2 live against 1.7.13 public). Compare before copying
     (`diff -rq skills/<name> <live path>`); a live tree that differs is the
     newer edition and must not be replaced by the public folder. Only
     `short-humanizer` is byte-identical between public and live.
   - Commit and push in `.` (commit+push is one unit of work).

5. **Report** (mandatory after every real diff pass, even if nothing landed)

   Do not stop at a pin table. Give an editorial judgment pass:

   - **Per source:** old pin → new pin, or "unchanged".
   - **Improvements (opinion):** for each durable change considered, rate
     **minor / moderate / major**, say what it enables in this skill, and whether
     you absorbed it.
   - **Rejected / held:** item + one-line reason (policy, thin signal, already
     covered, detector sludge, packaging-only, etc.).
   - **Conflicts:** whenever upstream conflicts with an existing rule, pin, or
     house guardrail, list:
     - the old rule (where it lives)
     - the new upstream rule
     - **decision:** `change existing` | `ignore new` | `hybrid`
     - one-line why
   - **Paths touched** in this repo and the package version bump (if any).

   Conflict decisions stick until a later pass reopens them with new evidence.
   Standing rejects in this file still win unless the user overrides.

6. **Do not skip the opinion block** when the user only asked for a pin bump.
   Version checking and applying changes are the same job: judge, then land.

## Adding a new tracked GitHub skill repo

1. Clone to `<name>` unless it is your own public project
   (`<git-public>`).
2. Add an **Active ingest** or **Monitor** section with all table fields.
3. Set `last_ingested_version` only after a real absorb (else leave none and use
   `last_checked_*`).
4. Prefer release tags + `release_url` when the upstream publishes them.
5. Keep editorial accept/reject judgment in this file's `ingest_policy` and in
   `AGENTS.md` principles — do not create a second pin register in AGENTS.md.

## Schema (field meanings)

| Field | Meaning |
| --- | --- |
| `status` | `active_ingest` \| `monitor` \| `discovery` |
| `kind` | `git` (clone + diff after pin) \| `release_api` (GitHub releases API, no clone) \| `web` |
| `last_ingested_version` | Version whose content is already in our skill |
| `last_ingested_ref` | Git commit SHA (full) at that ingest |
| `release_tag` / `release_url` | Canonical GitHub release for that pin |
| `last_checked_at` | Last time we looked (even if nothing changed) |
| `last_known_upstream_tag` | Newer upstream we have noticed but not fully ingested |
| `local_clone` | Path on this machine |
| `lands_in` | Where absorbed material lives in this repo |
| `ingest_policy` | Standing accept/reject rules for this source |
