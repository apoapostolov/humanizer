# Category map: SKILL.md ↔ detector

This table is the anti-drift contract between the human-readable rules in
`../SKILL.md` and the executable engine in `patterns.js`. When you add a rule to
the skill, decide here whether it's regex-detectable (give it a detector `type`)
or LLM-only judgment (mark it so). When you add a detector `type`, point it back
at the skill section it enforces.

The engine exposes 59 issue `type`s (see `TYPE_LABELS` in `patterns.js`). The
skill has more `###` sections than that — the gap is **not** missing coverage,
it's rules that are judgment calls a regex can't make. The three groups below
account for every entry on both sides.

Three counts coexist on purpose and should not be forced to match: the README's
**pattern-category count** (the human-facing prose catalog, derived from SKILL.md
and guarded in CI), the engine's **59 `type`s** (which split the vocabulary tiers
and add stylometric signals), and SKILL.md's `###` sections (which also include
writer-side tests with no detectable form). The
`categories.test.js` enforces the engine ↔ this-file mapping, and checks every
prose statement of the engine `type` total against `TYPE_LABELS`.

## A. Direct mapping (skill rule → detector `type`)

| Detector `type` | Label | SKILL.md section |
|---|---|---|
| `tier1` / `tier2` / `tier3` | AI vocabulary / Word cluster / Overused word | Words and phrases to replace (`tier2` matches each listed form exactly and fires only when two or more distinct entries share a paragraph, so a lone `practical` or `steady` stays clean; `tier3` fires per word at `max(3, floor(wordCount × 0.03))` uses of one listed form, so spread Tier 3 vocabulary stays clean; `load-bearing`: immediate abstract-noun allowlist only; literal, predicative, and unlisted forms pass; `comprehensive` passes before \"income\" or \"loss\", and `leverage` passes where the words next to it read as a noun, such as \"covenant leverage ratio\"; `technical` context mode suppresses eight technical-legitimate terms: `robust`, `comprehensive`, `seamless`, `ecosystem`, `leverage`, `facilitate`, `underpin`, `streamline`) |
| `tier1-clarity` | Wordiness | Words and phrases to replace (Tier 1B) — *partial; `features` flags only as a verb. Versioned and year-led product subjects stay verbs ("This Windows 11 app features support for...", "In 2024 the library features..."). Counted and partitive plurals stay nouns ("The two platform features...", "All of the system features..."). Indirect-question and other plural-subject forms stay clean* |
| `transition` | AI transition | Transition phrases to remove or rewrite |
| `template-phrase` | Template phrase | Template phrases (avoid) — *partial; in the step-towards/forward shape, only the listed vague-praise adjectives (such as "major", "crucial", "significant") before "step" flag; neutral adjectives ("first", "small") stay clean regardless of the following goal* |
| `tier3-phrase` / `tier3-phrase-cluster` | Boilerplate phrase / cluster | Template phrases (avoid) |
| `chatbot` | Chatbot artifact | Chatbot artifacts |
| `sycophantic` | Sycophantic tone | Sycophantic tone |
| `filler` | Filler phrase | Filler phrases |
| `hollow-intensifier` | Hollow intensifier | Filler phrases (intensifiers), except context-dependent `actually` (see §C) |
| `generic-conclusion` | Generic conclusion | Generic conclusions |
| `social-cta-closer` | Engagement-bait closer | Social endorsement closers |
| `future-narrative` | Generic future narrative | Generic future-narrative closers |
| `lets-construction` | "Let's" opener | "Let's" constructions |
| `reasoning-artifact` | Reasoning artifact | Reasoning chain artifacts |
| `significance-inflation` | Significance inflation | Significance inflation — *partial; the evolution-of shape requires an immediately preceding inflating word (such as "chapter", "milestone", "role", "turning point"); bare and neutral uses stay clean regardless of the following object* |
| `role-inflation` | Role inflation | Significance inflation — *partial: "play / plays / played / playing a vital / crucial role / part" only; other adjectives ("key", "important", "significant", "major") and "the crucial role of" need reading. Low weight (lowest nonzero), so one supported hit stays in the minimal label* |
| `novelty-inflation` | Novelty inflation | Novelty inflation *(the invented-concept-labels sub-rule is LLM-judgment only — open-ended coinages aren't regex-matchable)* |
| `real-actual-inflation` | "Real/actual" inflation | "Real/actual" adjective inflation |
| `vague-attribution` | Vague attribution | Vague attributions |
| `emotional-flatline` | Stock reaction framing | Stock reaction framing / Superficial -ing analyses *(stable API type; style-only for authorship scoring under the precision-first evidence policy)* |
| `lingering-attention` | Lingering-attention claim | Lingering-attention claims *(noun-anchored frames only — the bare "I keep coming back to X" stays LLM-judgment, since a following reason clause makes it legitimate and isn't regex-detectable)* |
| `cutoff-disclaimer` | Cutoff disclaimer | Cutoff disclaimers |
| `false-concession` | False concession | False concession structure *(both halves vague, vague close in a later clause of the same sentence; the bare `despite X challenges` opener is not matched, and a single pair is judgment)* |
| `rhetorical-question` | Rhetorical question | Rhetorical question openers |
| `formulaic-opener` | Formulaic opener | Formulaic challenges |
| `speculative-opener` | Speculative scenario opener | Speculative scenario openers |
| `confidence-calibration` | Confidence stacking | Confidence calibration phrases |
| `hedge-stack` | Hedge-stacked prediction | Hedge-stacked predictions |
| `parenthetical-hedge` | Parenthetical hedge | Parenthetical hedging |
| `hashtag-stuff` | Hashtag stuffing | Hashtag stuffing |
| `bullet-np-list` | Bullet-NP list | Bullet lists of bare noun phrases |
| `title-case-header` | Title Case header | Title case headings |
| `em-dash` / `formatting` | Em dash overuse / Formatting | Formatting |
| `uniformity` | Rhythm uniformity | Rhythm and uniformity |
| `low-ttr` | Low vocabulary diversity | Vocabulary diversity (stylometric) *(windowed: the mean distinct-token share over 200-token windows, so a long text is not flagged for being long)* |
| `ai-placeholder` | Unfilled placeholder | Unfilled placeholders |
| `ai-citation-markup` | Chatbot citation markup leak | Chatbot citation markup leaks |
| `ai-utm-source` | AI-tool URL parameter | AI-tool URL parameters |
| `smart-punct-signature` | Smart-punct signature | Formatting (curly quotation marks) — *style-only: plain mode, zero authorship weight* |
| `unnecessary-hyphenation` | Unnecessary hyphenation | Unnecessary hyphenation *(curated open, closed, and position-dependent subclasses only)* |
| `performed-insight` | Performed-insight phrase | Performed-insight phrases — *partial; literal-sense exclusions documented in SKILL.md* |
| `negation-chain` | Negation chain | Negation chains — *partial; three-item deterministic threshold documented in SKILL.md* |
| `negative-parallelism` | Negative parallelism | Negation chains *(one type in the catalog)* — *partial: joined reveal frames (`isn't just/merely/simply X, it's Y`) flag alone; plain joined contrasts and the split-sentence reveal flag only when another frame starts within three sentences in the same paragraph, so one real correction per piece passes. The minimizer contrasts "rather than merely / simply / just" and the copular "is not simply" (#505) are gated: one flags only when another frame starts within three sentences in the same paragraph or when the text holds two or more minimizers; correlatives and technical "simply connected / typed" terms stay clean, and pairing runs on every match position before deduplication. Bare "rather than" and "X, not Y" stay judgment, as do `not only X but Y` / `not X but Y`, the countdown and clipped negative tail* |
| `dev-blog-boilerplate` | Dev-blog boilerplate | Dev-blog boilerplate — *partial; literal-sense exclusion documented in SKILL.md* |
| `launch-intro` | Launch-copy introduction | Launch-copy dramatic introductions — *partial; `Meet X` needs a launch-copy head, `Think X meets Y` only; bare `Enter X.`, bare `Meet X, your new [role]`, and `Say hello to X` stay judgment calls* |
| `crowd-contrast` | Dramatized crowd contrast | Dramatized contrast against the crowd — *partial; dismissive-verb gate plus closed crowd list; literal simultaneity stays clean* |
| `fake-casual-prop` | Fake-casual prop | Fake-casual register — *partial; six stage directions plus four wink parentheticals only; verdict closers, label openers, self-QA volleys, and `because of course it does` stay judgment calls* |
| `tradeoff-free-promise` | Tradeoff-free promise | Tradeoff-free promises — *partial: "without sacrificing / compromising", an optional "on" and determiner, then one of quality, performance, security, flexibility, speed, control, accuracy, reliability, where the noun ends its phrase; concrete objects and the named-mechanism carve-out stay clean. "Without losing / requiring", unlisted qualities and frames without a joined "less/more" stay judgment. Zero authorship weight (#506)* |
| `trailing-significance-participle` | Trailing significance participle | Superficial -ing analyses — *partial: a comma, then a listed participle and a listed abstract noun within five words; literal readings and "ensuring"/"fostering" miss. Zero authorship weight (#542)* |
| `less-more-reframe` | "Less like X, more like Y" reframe | "Less like X, more like Y" reframes — *partial: the joined frame "less like / about / as X, and / but more like / about / as" with the same word on both sides, X at most 40 characters, outside double-quoted spans. A real comparison followed by its concrete difference is disclosed residue. Zero authorship weight: one study, one family (#507)* |

> **Partial map:** `smart-punct-signature` is style-only. In `plain` mode it
> requires curly punctuation, a prose em dash, an Oxford comma, the existing
> spacing and contraction checks, and at least 80 words; rendered-Markdown mode
> omits it because publication typography stays. It reports at `low` severity
> with zero authorship weight and no classifier corroboration, so score, label,
> probabilities, confidence, and AI sentence highlights stay unchanged.
> The SKILL.md Formatting rule treats curly quotes as a style prompt in
> plain-text contexts and excludes apostrophes. Co-occurrence does not establish
> machine authorship.
> `performed-insight` omits "the punchline", "worth naming", and
> "X is dead; long live Y" because legitimate uses need reading;
> `dev-blog-boilerplate` omits literal "batteries included." Those ambiguous
> surface forms remain judgment rules rather than deterministic matches.
> `negation-chain` requires three short sentence-initial "no …" items; two-item
> chains remain judgment calls.
> `negative-parallelism` flags a plain contrast only with a second frame within
> three sentences; a single "It isn't raining, it's snowing." stays clean. A lone
> minimizer contrast ("rather than merely", "is not simply") also stays clean
> unless a second frame is near or two or more minimizers stack.

## B. Detector-only (stylometric / fingerprint — no skill prose)

These extend the skill with signals that work as math over the whole document,
not as a phrase a human editor would look up:

| Detector `type` | Label | Why it's engine-only |
|---|---|---|
| `punct-distribution` | Punctuation distribution | Per-paragraph punctuation uniformity |
| `fnword-trigram-entropy` | Grammar repetition | Function-word trigram entropy |
| `cross-para-burstiness` | Cross-paragraph rhythm | Sentence-length variance across paragraphs |
| `normalization-flag` | Bypass-trick chars | Zero-width / homoglyph humanizer-bypass detection — *partial; the lookalike swap is decided per sentence and needs a sentence with no non-lookalike Cyrillic or Greek letter, so Russian technical prose beside English terms stays clean; fully substituted words beside Russian or Greek prose remain a documented limit* |
| `hard-wrap-artifact` | Hard-wrapped prose run | Destination-gated layout signal: only fires when the caller passes `destination: 'literal-newlines'`; zero authorship weight and score, label and highlights stay unchanged |

## C. Skill-only (LLM judgment — no detector `type`)

Rules that require reading for meaning, so they live in the skill prose and are
applied by the model, not the regex engine. Listed so future contributors don't
mistake their absence for a coverage gap:

- Significance inflation's hedge-then-puff, wider history, and influence-on-discussions forms *(keep factual follow-through and source-supported claims of importance or influence)*
- Synonym cycling
- Copula avoidance
- Promotional language
- Context-dependent `actually` as a hollow intensifier *(delete it when it only adds emphasis; keep it when it carries a named correction or expectation gap). The same token performs both jobs, so matching it unconditionally would flag ordinary corrective prose.*
- Sentence structure: split-sentence negation without a minimizer ("The headline isn't the speed. The real story is Y.") / multi-negation countdown / tailing negation / "not only X but Y" and "not X but Y" correlatives *(the joined "It's not X, it's Y" frame is `negative-parallelism` in §A)*
- Mannered prose *(a figure of speech used where a literal phrase would say the same thing more exactly, e.g. "a dial worth turning" for "a parameter worth varying"; literary essays, columns, speeches, fiction, an established figurative voice and casual idioms pass. Judgment-only, no detector type (#508))*
- Novelty inflation: descriptive compound labels *(nouns stacked into a name the text never explains, e.g. "the editorial-row layouts"; terms defined on first use, glossary entries, established domain compounds and terms the reader can work out from context pass. Judgment-only sub-rule of `novelty-inflation` (#509))*
- Structural issues / Excessive structure / Inline-header lists / Numbered list inflation
- Moral-adjective category errors (including ontological slop on assumptions, gratuitous universal quantifiers)
- Invented contrast-pair mirroring
- Hyphenated modifier stacking
- Unnecessary hyphenation outside the detector's curated subclasses
- False ranges
- Notability name-dropping *(including online-presence padding and coverage described by outlet type; keep checkable facts, measured presence, and press kits)*
- Vague third-party validation
- Vague connection *(a person or organization tied to a role, institution, or movement by "associated with", "connected with", "connected to", "in connection with", or "in association with", with the actual relationship left out; statistical, cultural, and ordinary legal uses pass. Judgment only, no detector rule: the phrase is common in scientific, medical, and legal writing, and the missing relationship is what a regex cannot see)*
- Self-labeling significance
- Wall-of-text replies (missing line breaks) *(tried as a detector — "reply-length, >=4 sentences, zero newlines" — and reverted; it fires on any ordinary short paragraph, not just conversational-reply register, so it stayed judgment-only. See the NOTE in `patterns.js` near the bullet-NP-list block)*
- Recap-flattery opener
- Acknowledgment loops *(tried as a detector — "you're asking about", "the question of whether", "to answer your question" — and retired (#239): the first opens ordinary replies and support answers, the third opens replies to a named earlier question, and the second is standard analytical English. Both reply openers are document-initial in those examples, so position cannot separate them from the tell. Judging it needs reading whether the restatement adds anything before the answer arrives. The skill keeps the rule; see the deletion test and carve-outs in the humanizer catalog)*
- Narrated candor *(tried as a detector and reverted: the phrasings are shared with idiomatic conflict-of-interest disclosure ("in the interest of full disclosure, I own shares in...") and with the ordinary English comparative ("I'd rather die than let you drive"), so any regex tight enough to avoid those stopped matching the tell. Judging it needs reading whether the clause carries information or only announces that information is coming)*
- Immaculate typography in casual registers *(folded into the Formatting section — same weak-signal tier as curly quotes, not a standalone category)*
- Subjectless fragments and agentless passives *(docs and changelog registers are carve-outs — the fragment is the correct form there)*
- Diff-anchored writing *(changelogs, release notes, and migration guides are carve-outs)*
- List-label periods *(the period is correct when the label is itself a full sentence; telling a noun-phrase label from a short sentence needs reading)*
- Speculative gap-filling *(the same hedges are correct when the source itself is uncertain; the tell is a guess standing in for a missing fact, which a regex can't see)*
- Documentation hedges *(in product docs, "typically", "usually" and "is designed to" standing in for unchecked behavior; keep the hedge when behavior varies or the sentence states intent, and flag the gap rather than turning a guess into fact. Judgment only; upstream v3.43.0 adds no detector rule for it)*
- Role inflation's unsupported-contribution forms *("play(s) a vital/crucial role or part" rating a contribution without saying what it was; keep supported uses whose mechanism or evidence follows, and treat "key/important/significant/major" and "the crucial role of" as ordinary English. The guarded surface is the low-weight `role-inflation` detector type; the wider judgment stays here)*
- Infomercial engagement hooks *(the tell is a staged setup-and-reveal. The words themselves are ordinary English: "honestly" or "look" mid-sentence reads fine)*
- Manufactured punchlines and staccato drama (including repeated setup/reversal punchlines: P2 only when repetition replaces concrete claims; supported reversals and intentional comedy, fiction, speeches, and quotations pass)
- Performed-insight "X is dead; long live Y" form *(essay titles, supported contrasts, and literal succession announcements share the wording; judge whether it substitutes for an argument)*
- Repeated empty concession pairs (P2; meaningful concessions and isolated intentional pairs pass)
- Consequence-free "This matters because" / "here's why that matters" restatements (concrete consequences pass)
- Transformation crutch (P2 unexplained relabeling across a passage; literal and explained changes pass)
- False agency (P2 obscured accountable decision-makers; conventional personification, collective actors, emergent change, and causal dependence pass)
- Aphorism formulas *(a regex for "X is the Y of Z" would flag ordinary genitive copulas — "Paris is the capital of France")*
- Stacked rhetorical questions *(interviews, FAQs, and dialogue stack questions legitimately; a regex can't read register)*
- Same-opener sentence runs *(whether the anaphora is earned is the whole judgment; pronoun-opener runs are ordinary narration)*
- Stranded auxiliary contrast *(a single instance is legitimate style; only density across a piece distinguishes voice from tic)*
- Colon into a triple *(three-item lists are often simply true, especially in technical writing — weigh by genre, not per hit)*
- When to rewrite from scratch vs. patch
- Severity tiers (P0 / P1 / P2)
- Self-reference escape hatch
- Output format

> **Partial:** the skill's **Context profiles / Tolerance matrix / Auto-detection
> cues** are partly realized by the engine's `options.contextMode`
> (`general` / `technical`; `marketing` and `personal` are accepted but score
> like `general`). Only `technical` changes flagging: it skips Title Case
> header checks and suppresses eight technical-legitimate terms (`robust`,
> `comprehensive`, `seamless`, `ecosystem`, `leverage`, `facilitate`,
> `underpin`, `streamline`). Full profile-based tolerance remains an LLM-side
> judgment.
