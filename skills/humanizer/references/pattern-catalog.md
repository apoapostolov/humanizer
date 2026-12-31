<!-- markdownlint-disable MD013 -->

# Humanization pattern catalog

Use this catalog when a draft needs systematic diagnosis. It supports the editing
sequence in [humanizing-text.md](humanizing-text.md); it does not replace that
sequence.

Patterns are contextual prompts, not proof of AI authorship. Diagnose clusters and
reader impact. Preserve intentional rhetoric, genre conventions, technical terms,
quoted language, and the writer's established voice. Do not score or rewrite
quoted examples, code blocks, or attributed excerpts unless the brief includes
them.

## Contents

- [Words and claims](#words-and-claims-patterns-1-6)
- [Sentence movement](#sentence-movement-patterns-7-16)
- [Paragraphs and point of view](#paragraphs-and-point-of-view-patterns-17-27)
- [Dialogue and setting](#dialogue-and-setting-patterns-28-38)
- [Openings and endings](#openings-and-endings-patterns-39-43)
- [Lists and compression](#lists-and-compression-patterns-44-55)
- [Extended publication and social tells](#extended-publication-and-social-tells)
- [Secondary cleanup patterns](#secondary-cleanup-patterns)
- [Delivery and provenance](#delivery-and-provenance)
- [How to use the catalog](#how-to-use-the-catalog)
- [Absorbed tells 100-110](#absorbed-tells-100-110)

## Words and claims: patterns 1-6

### 1. Significance inflation

**Tell:** Ordinary details are called pivotal, profound, timeless, legendary,
transformative, or representative of a broader shift.

**Repair:** Name the concrete change and its consequence.

**Boundary:** Bare *in the evolution of* is ordinary English. The inflation
shape needs an inflating word immediately before it (*chapter*, *milestone*,
*role*, *turning point*); neutral scientific and historical uses stay clean.
(Adapted from avoid-ai-writing v3.37.0 post-release tip, MIT.)

**Role inflation:** *plays a vital role in*, *played a crucial role in*, or the
*part* variant rates a contribution without saying what it was. Name the
specific action or mechanism if the source gives one; otherwise cut the clause
or flag the gap. Keep the phrase when evidence follows it, as medical and
academic prose often supplies ("Vitamin K plays a crucial role in clotting:
without it, the liver makes prothrombin that barely binds calcium"). *Key*,
*important*, *significant*, and *major* are plain ways to rank a cause, and
*the crucial role of* is ordinary English. Judgment only here: upstream
v3.43.0 ships a low-weight `role-inflation` regex that cannot read whether
evidence follows, and that engine delta stays held. (Adapted from
avoid-ai-writing v3.43.0, MIT.)

### 2. Genre-register drift

**Tell:** Stock genre language replaces the vocabulary of the actual world,
profession, publication, or speaker.

**Repair:** Use named practices, materials, institutions, tools, and stakes.

### 3. Corporate and motivational register

**Tell:** Words such as *impactful*, *empower*, *leverage* (verb; not the noun, as in "leverage ratio"), *optimize*,
*meaningful*, *deeply*, or *genuinely* replace a specific action or result.

**Repair:** State who did what and what changed.

### 4. Imported psychological vocabulary

**Tell:** A narrator or character uses therapeutic or diagnostic language that
does not fit the speaker, period, genre, or evidence.

**Repair:** Render observed behavior, sensation, memory, and choice. Keep exact
clinical terms when the context requires them.

### 5. Promotional language

**Tell:** Neutral prose sounds like a brochure through words such as *vibrant*,
*renowned*, *stunning*, *groundbreaking*, *thriving*, or *world-class*.

**Repair:** Replace praise with a fact the reader can evaluate.

### 6. Abstract noun preference

**Tell:** *Community*, *resilience*, *innovation*, *culture*, *hope*,
*transformation*, or *impact* carries the sentence without a visible act or object.

**Repair:** Show the exchange, decision, object, or outcome that supports the
abstraction.

## Sentence movement: patterns 7-16

### 7. Em-dash cluster

**Tell:** Dashes manufacture drama, rhythm, or parenthetical depth several times
in one passage.

**Repair:** Keep a dash for a real interruption or turn. Use a period, comma,
colon, or reordered sentence elsewhere. Dash frequency is a style judgment,
never an authorship signal: upstream scores it at zero weight for the same
reason the house rule already states below.

### 8. Rule-of-three padding

**Tell:** Claims, adjectives, or examples arrive in polished triads because three
sounds complete.

**Repair:** Keep the number of points the content earns. One precise detail often
beats three generic ones.

### 9. Negative-then-positive clarification

**Tell:** Repeated *It is not X. It is Y.* and *X rather than Y* constructions
manufacture emphasis or sophistication without sharpening the distinction. The
same move hides at larger scales: a split-sentence contrast (*This does not
mean every choice is equal. It means no system confirms which is right.*), a
multi-negation countdown stacking several rejections before the reveal (*It is
not the price. It is not the features. It is the trust.*), and a clipped
negative tail tacked onto a sentence (*The options come from the selected
item, no guessing.*).

**Repair:** State the claim directly or make the contrast factual. Cut a
countdown straight to the positive claim. Write a clipped tail as a real
clause (*without forcing the user to guess*) or cut it.

**Carve-outs:** Keep a contrast when the negative half corrects a belief the
reader actually holds, when it carries the argument, or when both halves carry
information. When the positive claim is not supplied, report the empty contrast
instead of inventing a differentiator; repetition alone does not authorize
removing a contrast with content. Negations
enumerating spec constraints in a list (*no dependencies, no telemetry*) are
list content, not a reveal. (Split-sentence, countdown, and tail forms adapted
from avoid-ai-writing v3.33.0 and blader/humanizer v3.0.0, MIT. Contrast
carve-out extended from the avoid-ai-writing post-v3.38.0 tip, MIT.)

### 10. Copula avoidance

**Tell:** *Serves as*, *stands as*, *functions as*, *represents*, *boasts*, or
*offers* replaces *is* or *has*.

**Repair:** Prefer the plain verb unless the substitute adds meaning.

**Boundary:** *Features* is a copula substitute only as a verb ("the app
features a dashboard", "This Windows 11 app features support for dark mode").
The plural noun is ordinary product writing, so "three new features", a
*Features* heading, "we ship features", counted subjects ("The two platform
features"), and partitives ("All of the system features") stay clean. A year
or version in the product name does not make the subject plural.
(Adapted from avoid-ai-writing v3.37.0 post-release tip, MIT.)

### 11. Elegant variation and repeated openings

**Tell:** Synonyms rotate to avoid repeating the correct name, technical term, or
role. Related: several consecutive sentences open on the same subject, often
*she* or *he*, because each sentence restarts from zero instead of joining the
one before it.

**Repair:** Repeat the right word; consistency is clearer than decorative
variation. For repeated openings, merge the sentences, change the subject when
that helps, or open on the action. Fix the repeated sentence pattern, not the
word: the repaired sentence may still start with *She*. Keep deliberate
repetition that builds rhythm or pressure, as in *She came. She saw. She
conquered.* (Extension adapted from blader/humanizer, MIT.)

### 12. Hedging stack

**Tell:** *Perhaps*, *possibly*, *arguably*, *somewhat*, *in some ways*, and *to
an extent* accumulate until the sentence makes no usable claim.

**Repair:** Keep only uncertainty supported by the evidence.

### 13. Gerund opening

**Tell:** Paragraphs start with static retrospective phrases such as *Having
worked on...*, *Knowing that...*, or *Feeling the weight...*.

**Repair:** Open on the action, observation, or claim that moves the passage.

### 14. Balanced compound conclusion

**Tell:** A paragraph ends on a polished balance such as challenge and
opportunity, fear and hope, or old and new.

**Repair:** Land on the fact, consequence, image, or next decision.

### 15. Trailing qualifier

**Tell:** A sentence gives final emphasis to *for the most part*, *as best they
could*, *to a degree*, or *where possible*.

**Repair:** Move necessary qualification earlier or end on the hard fact.

### 16. Not-just-X-but-Y construction

**Tell:** *Not just X, but Y* repeatedly signals nuance or escalation without
adding evidence.

**Repair:** State the stronger claim directly and support it.

**Carve-outs:** Keep a contrast that carries the argument or corrects a real
misconception, and retain both supplied propositions when simplifying a frame,
including a stated value judgment. Repetition alone does not authorize removal.
Never invent a differentiator to fill an empty second half. (Adapted from the
avoid-ai-writing post-v3.38.0 tip, MIT.)

## Paragraphs and point of view: patterns 17-27

### 17. Topic-sentence paragraph

**Tell:** Every paragraph announces its subject, supplies examples, and closes
with a summary.

**Repair:** Start where the thought becomes useful and stop when it has done its
work.

### 18. Continuity bridge sentence

**Tell:** *Furthermore*, *building on this*, *against this backdrop*, or *with
that in mind* exists only to connect neighboring paragraphs.

**Repair:** Cut the bridge. Reorder the paragraphs if the connection remains
unclear.

### 19. Thematic restatement ending

**Tell:** The final sentence explains what the preceding scene or passage meant.

**Repair:** End on the evidence and trust the reader to infer the theme.

### 20. Even-rhythm paragraph

**Tell:** Sentences share the same length, cadence, and grammatical shape.

**Repair:** Let sentence length follow thought. Use short sentences for hard
turns and longer ones for connected reasoning.

**Evidence:** Sentence-length variation is the one shape measurement separated
cleanly, and it held in every register tested. Treat the even paragraph as a
reliable target ([provenance.md](provenance.md)).

### 21. Signposting sentence

**Tell:** *It is important to note*, *the key point is*, *here is what matters*,
or *let's dive in* announces emphasis before delivering content. The casual
register counts too: *heads up*, *quick note*, *before I forget*, or *one thing
that bit me, so pay attention to this part* announces the point instead of
making it. Remove the announcement, not just its formal tone.

**Repair:** Begin with the important content.

### 22. Backstory dump on first mention

**Tell:** A person, place, product, or institution arrives with a complete
history before the present action can continue.

**Repair:** Introduce what matters now. Reveal history when it changes the
reader's understanding or a character's choice.

### 23. Emotion announcement

**Tell:** The narrator names emotion instead of rendering what a person notices,
does, or cannot do.

**Repair:** Use bodily response, attention, gesture, and choice when useful. Keep
a direct emotion word when blunt self-naming suits the voice.

### 24. Sympathetic narrator insert

**Tell:** *Little did she know*, *fate had other plans*, or *things were about to
change* reassures, foreshadows, or explains from outside the scene.

**Repair:** Remove the intrusion or foreshadow through a concrete detail.

### 25. Over-explained motivation

**Tell:** The narrator supplies a full reason for each action rather than letting
behavior, context, or prior events carry it.

**Repair:** Show the choice and enough evidence for the reader to infer why.

### 26. Analytical self-awareness

**Tell:** A first-person narrator perfectly diagnoses their own defenses,
projections, motives, and emotional substitutions.

**Repair:** Match the speaker's plausible self-knowledge. Let gaps and
contradictions remain when they belong to the voice.

### 27. Explanatory memory flashback

**Tell:** A memory arrives exactly when needed to explain the present emotion or
deliver backstory.

**Repair:** Keep memory fragmentary and triggered by a specific sensation,
object, phrase, or action.

## Dialogue and setting: patterns 28-38

### 28. Expressive dialogue tag

**Tell:** A tag adds a clause such as *her voice heavy with sorrow* or *his words
carrying authority*.

**Repair:** Use *said*, *asked*, no tag, or an action beat. Put emotion in the line
and situation.

### 29. Dialogue that explains shared backstory

**Tell:** Characters tell each other facts they both know so the reader can catch
up.

**Repair:** Give the question to someone who lacks the information, or reveal it
through disagreement, action, or consequence.

### 30. Perfect grammar in all speech

**Tell:** Every speaker uses complete, polished sentences and the same register.

**Repair:** Distinguish speakers through cadence, vocabulary, omission, and what
each assumes. Avoid cartoon dialect and random errors.

### 31. Dialogue tags used for emotion

**Tell:** Characters constantly hiss, bark, scoff, groan, exclaim, or stammer.

**Repair:** Use a marked tag only when the sound or act matters. Otherwise use
*said* or an action beat.

### 32. Character who summarizes for the reader

**Tell:** A character recaps the plot, argument, or problem in a polished list.

**Repair:** Let the reader assemble the situation. If a recap is necessary, make
it serve a real action.

### 33. Generic atmospheric opener

**Tell:** A scene starts with free-floating weather, darkness, silence, or mood.

**Repair:** Anchor atmosphere to a body, tool, task, or decision.

### 34. Over-complete information

**Tell:** The draft answers every likely question and inventories every aspect of
a place, system, or person at first mention.

**Repair:** Select what matters now. Add the rest when it changes a decision.

### 35. Culture or belief as flavor

**Tell:** Religion, ritual, identity, or custom appears as decoration without
obligation, authority, practice, disagreement, or cost.

**Repair:** Show what people do, who expects it, who pays, and what happens when
someone refuses.

### 36. Monster as obstacle

**Tell:** Genre fiction or game writing treats a creature only as content to
defeat.

**Repair:** Give it an ecology, appetite, bargain, history, limit, or competing
interest when the world needs that depth.

### 37. Setting as protagonist service

**Tell:** A place or community exists mainly to offer clues, opportunities, or
validation to the protagonist.

**Repair:** Give the setting pressures and routines that continue without the
protagonist.

### 38. Problem framed as content invitation

**Tell:** *This presents an opportunity*, *the party may investigate*, or *the
reader can explore* turns a concrete problem into a packaged activity.

**Repair:** Present the situation, actors, stakes, and worsening pressure. Let the
reader or character choose whether to engage.

## Openings and endings: patterns 39-43

### 39. Sentimental resolution

**Tell:** A difficult passage ends with an unearned warm gesture, reassurance, or
claim that everyone will endure.

**Repair:** Let the consequence remain. Use warmth only when a specific action
earned it.

### 40. Editorial narrative close

**Tell:** *And so began...*, *history would remember...*, *the night kept its
secrets*, or *an uncertain future awaited* steps outside the passage to close it.

**Repair:** End on the last action, fact, image, or decision.

### 41. Repeated weather openings

**Tell:** Every scene begins with rain, cold, dawn, darkness, or a lowering sky.

**Repair:** Vary openings among action, dialogue, sound, object, interruption,
claim, and physically experienced weather.

### 42. Parallel opening-and-ending echo

**Tell:** A scene opens and closes on the same image or phrase to create automatic
symmetry.

**Repair:** Let the ending follow what changed. Keep an echo when transformation
of that image is the scene's real structure.

### 43. Lesson stated directly

**Tell:** The close says what the character learned or what the audience should
understand.

**Repair:** Cut the lesson. Strengthen the preceding evidence if the meaning
disappears without it.

## Lists and compression: patterns 44-55

### 44. Flat comma chain

**Tell:** Four or more equal-looking units create the appearance of detail without
rank, sequence, or pressure.

**Repair:** Choose the decisive detail, build a sequence, or use a scannable list
when every member matters.

### 45. Adjective barrage

**Tell:** Several labels precede one noun while none identifies a useful material,
condition, scale, ownership, or function.

**Repair:** Keep modifiers that change the reader's image or decision. Put
atmosphere in what the thing does.

### 46. Pseudo-inventory

**Tell:** A room, product, setting, or plan lists plausible components merely to
prove completeness.

**Repair:** Name an item when its condition, owner, use, cost, or absence matters.
Use a real list for a real inventory.

### 47. Category drift

**Tell:** One series treats people, objects, abstractions, causes, and outcomes as
equivalent members.

**Repair:** Separate conceptual kinds. State the material event, then its social
or conceptual consequence.

### 48. Unordered causal pile

**Tell:** Causes or results appear without order, weight, dependency, or a point
where someone can intervene.

**Repair:** Build the chain: cause, response, consequence, current pressure.

### 49. Example dump

**Tell:** A long run of examples substitutes for a rule or representative case.

**Repair:** State the principle and use one revealing example. Group necessary
examples by function.

### 50. Headless modifier train

**Tell:** Multiple qualifications arrive before the reader reaches the noun or
main action.

**Repair:** Put the noun and verb early. Move history, source, and exceptions into
later clauses or sentences.

### 51. Serial verb chain

**Tell:** A character watches, listens, considers, remembers, realizes, and
decides while no visible action changes the scene.

**Repair:** Show the clue and the resulting action. Keep a fast chain when speed
is the point and the last verb changes the situation.

### 52. Decorative and-chain

**Tell:** Repeated *and* lengthens a list without creating labor, panic, ritual,
breath, or speaker-specific rhythm.

**Repair:** Break the sequence into stages and end on failure or decision. Keep
the chain only when its breath pattern does useful work.

### 53. Parenthetical list inflation

**Tell:** A parenthesis, bracket, or dash hides a second catalog after the main
sentence has made its point.

**Repair:** Keep a short necessary example or exception. Give larger sets their
own sentence, list, or table.

### 54. List as paragraph substitute

**Tell:** One sentence or bullet contains several independent procedures,
conditions, outcomes, and exceptions.

**Repair:** Separate trigger, action, result, and exception. Use numbered steps
for real sequences.

### 55. False completeness

**Tell:** *All*, *every*, *comprehensive* (not the accounting terms "comprehensive income" and "comprehensive loss"), *many aspects*, or an open-ended list
claims mastery the passage does not provide.

**Repair:** State the actual scope. Use *all* only for a closed, defined set.

## Extended publication and social tells

Use with [ai-ism-audit.md](ai-ism-audit.md) and
[vocabulary-tiers.md](vocabulary-tiers.md). These extend the core 55 patterns
with publication, social, and credibility shapes absorbed from
avoid-ai-writing, hardikpandya/stop-slop, and blader/humanizer.
Still contextual prompts, not authorship proof.

### 56. Hedge-stacked prediction

**Tell:** A modal stacks with a hedge adverb: *could potentially*, *may
eventually*, *might ultimately*.

**Repair:** Keep one hedge. Make a usable claim. A qualifier that carries a
distinct condition, a different timing, or the writer's confidence stays; a
requested blunt voice is not authority to upgrade a hypothesis to a result.

### 57. Real or actual adjective inflation

**Tell:** *Real*, *actual*, *genuine*, or *true* intensifies an abstract noun
without naming the fake contrast (*real utility*, *genuine tokenomics*). The
word *actually* works the same way as an emphasis-only filler (*this actually
makes the process simpler*). The default fix for *actually* is deletion, not
substitution: just state the fact. Keep *actually* when it marks a specific
correction or expectation gap the sentence names (*we expected a cache hit; it
was actually a miss*), though a direct contrast may still be clearer.

**Repair:** Drop the intensifier and add the specific claim, or name the contrast
explicitly when it is honest.

### 58. Moral-adjective category error

**Tell:** Moral adjectives or adverbs modify non-agent technical nouns (*honest
shape*, *flagged honestly*). Related: assumptions that *stop being true*, or
unverifiable *every* / *all* scope.

**Repair:** Name the concrete property. Prefer *no longer holds*. State real
scope.

### 59. Invented contrast-pair mirror

**Tell:** One half of a pair is a real term of art; the other is a phantom
opposite for symmetry (*false precision rather than genuine accuracy*).

**Repair:** Use a real opposite or state the positive claim alone.

### 60. Generic future-narrative closer

**Tell:** Modal + *become* + *one of the most important narratives / trends /
chapters* with no falsifiable content.

**Repair:** State a checkable prediction or cut the closer.

### 61. Lingering-attention claim

**Tell:** The opener claims duration of attention (*the line I keep coming back
to*, *can't stop thinking about this*) without saying why the thing matters.

**Repair:** Open on the thing itself, or attach the reason.

### 62. Hashtag stuffing

**Tell:** A short post ends with a long block of broad category hashtags
(roughly six or more). The block often mixes one specific tag with empty
category tags (`#AI` `#Innovation` `#FutureTech`).

**Not this tell:** Issue or PR numbers (`#88`), six- or eight-digit hex colours
that include a digit (`#1a2b3c`), C preprocessor lines (`#include`), Markdown
headings, URL fragments, `owner/repo#88`, and anything inside a fence or inline
code span. Short hex-shaped words and channel-style tokens (`#decade`,
`#general`) can still be real tags.

**Repair:** Keep two or three specific tags, or none.

### 63. Bare noun-phrase bullet list

**Tell:** Five or more short adjective-noun bullets with no verbs and no
checkable claim, all the same shape.

**Repair:** Convert to prose or full claims. Leave real inventories, parameters,
changelogs, and todos.

### 64. Vague third-party validation

**Tell:** Unnamed external authority plus superlative (*independent testing
confirms*, *analysts agree we lead*).

**Repair:** Name source, test, and result, or cut the claim.

### 65. Self-labeling significance

**Tell:** After listing items, the prose points back and labels one as
*contrarian*, *clever*, or *the real story*.

**Repair:** Cut the label. Lead with or expand the item that should carry weight.

### 66. Parenthetical hedge aside

**Tell:** Parentheses manufacture nuance without commitment (*(and, increasingly,
Z)*).

**Repair:** Give the aside its own sentence or cut it.

### 67. Numbered-list inflation

**Tell:** *Three key takeaways* or *five things to know* pads content to a round
count.

**Repair:** Keep only discrete parallel items the content earns.

### 68. Title-case subhead habit

**Tell:** Section headings use title case when house style and surrounding text
use sentence case. Same tell on Markdown `#` / `##` lines as on bare title
lines. Ordinary short proper titles and headings that open with *The* are not
the AI section-header habit; the strong form has a mid-title function word
(*And*, *Of*, *For*) across four or more content words
(*Benefits And Strategic Considerations*).

**Repair:** Match house style; default to sentence case for subheads.

### 69. Historical analogy stack

**Tell:** Rapid-fire past technologies or companies borrow weight without
analysis.

**Repair:** Keep one parallel and say what it explains, or cut.

### 70. Paragraph-reshuffle immunity

**Tell:** Body paragraphs can swap order without the reader noticing missing
dependency.

**Repair:** Build a through-line, or make the piece an explicit list.

### 71. Treadmill restatement

**Tell:** A paragraph restates the premise in new words without a new fact,
claim, or turn.

**Repair:** Lead with the new unit or cut the paragraph.

### 72. Load-bearing metaphor

**Tell:** Hyphenated *load-bearing* labels abstract dependencies (*load-bearing
assumption*) outside structural engineering.

**Repair:** Say essential, critical, or what breaks if removed. Keep literal
building uses.

**Boundary:** Flag hyphenated *load-bearing* only when it immediately modifies
*assumption*, *claim*, *invariant*, *premise*, *constraint*, *dependency*,
*argument*, or *abstraction* (including plurals). Unhyphenated *load bearing*
is ordinary English. Unlisted nouns, intervening modifiers, mixed
physical-or-abstract nouns (*structure*, *element*, *frame*, *foundation*),
and predicative uses (*the wall is load-bearing*) pass. This deliberately
misses some metaphors to avoid flagging ordinary writing. (Adapted from
avoid-ai-writing v3.33.0, MIT.)

### 73. Narrated candor

**Tell:** The prose announces its own disclosure instead of disclosing:
*Two caveats I would rather flag than let you discover later*, *I want to be
upfront*, *To be fully transparent*, *Rather than bury this, I'll say it
plainly*, *I could have left this out, but*, *Being honest about the
limitations here*. The content is often only *Two caveats:*; the rest advertises
the writer's forthrightness. Often arrives as a matched antithesis (*flag*
rather than *let you discover*).

This sits with chatbot helpfulness performance and sycophantic reader-flattery:
those perform helpfulness or praise; this performs candor about oneself.

**Repair:** Cut the frame. State the caveat, limit, or fact. Deletion test: if
cutting the frame loses no information, it was never content.

**Carve-outs:** Keep substantive admissions (*I haven't tested this on
Windows*, *this is a mitigation, not a fix*). Keep conventional conflict-of-
interest openings that carry a material fact (*In the interest of full
disclosure, I own shares in the company discussed here*). Ordinary comparatives
about work are not this pattern (*I'd rather fix it than let you inherit the
mess*). The empty frame with nothing behind it still counts.

Judgment-only: the same words appear in idiomatic disclosure language. Decide
whether the clause carries information or only announces that information is
coming.

### 74. False agency

**Tell:** An inanimate or abstract subject performs a human verb: *the
complaint becomes a fix*, *a bet lives or dies*, *the decision emerges*, *the
culture shifts*, *the conversation moves toward*, *the data tells us*, *the
market rewards*. AI leans on this because it avoids naming the actor.

**Repair:** Name the human. *The team fixed it that week* beats *the complaint
becomes a fix*. If no specific person fits, use *you* to put the reader in the
seat. (Adapted from hardikpandya/stop-slop, MIT.)

Judgment-only P2: flag an obscured accountable decision-maker, as in *the
decision emerged after the offsite* with no decider named. Apply only when a
specific person or team exercised judgment and naming them matters to the
passage. Name the actor only when the source identifies them; otherwise ask
who decided instead of inventing a decider. Preserve conventional
personification (*the data shows adoption is early*), literal system behavior,
collective shorthand (*the market rewards shipping*), emergent change (*the
culture shifted*), and causal dependence (*a bet lives or dies on
distribution*). A consequential choice attributed to an abstraction, with its
responsible actor missing, still flags. (P2 extension adapted from
avoid-ai-writing v3.33.0, MIT.)

### 75. Wh- opener crutch

**Tell:** Sentences start with *What, When, Where, Which, Who, Why,* or *How*
as an announcement scaffold: *What makes this hard is...*, *Why this matters
is...*, *How we fix it is...*. The question word defers the subject.

**Repair:** Lead with the subject or verb. *What makes this hard is the
approval chain* → *The approval chain is the hard part*. Paragraphs starting
with *So* and sentences starting with *Look,* are the same tic. (Adapted from
hardikpandya/stop-slop, MIT.)

### 76. Negative-listing buildup

**Tell:** The writer lists what something is *not* before revealing what it
*is*: *Not a dashboard... Not a portal... A single page.* Or *It wasn't X. It
wasn't Y. It was Z.* A rhetorical striptease that delays the point.

**Repair:** State Z directly. The reader does not need the runway. Distinct
from pattern 9 (single negative-then-positive) in that the buildup runs
multiple negations. (Adapted from hardikpandya/stop-slop, MIT.)

### 77. Staccato fragmentation

**Tell:** Sentence fragments stacked for emphasis: *[Noun]. That's it. That's
the [thing].* / *X. And Y. And Z.* / *This unlocks something. [Word].*
Manufactured profundity.

**Repair:** Complete sentences, and trust content over presentation. One
fragment can carry real emphasis; a run of them is a rhythm tell. (Adapted from
hardikpandya/stop-slop, MIT.)

### 78. Unnecessary hyphenation

**Tell:** Three subtypes. Welded open noun phrases are hyphenated when the
standard form is open (*research-impact aggregator* becomes *research impact
aggregator*). Compounds whose established form is closed keep the hyphen by
mistake (*code-base* becomes *codebase*, *data-set* becomes *dataset*).
Attributive compounds used adverbially or as nouns keep the hyphen where it
does not belong (*in real-time* becomes *in real time*), while the same compound
before a noun stays hyphenated (*real-time analytics* is correct).

**Repair:** Treat a clear hit as P2 copyediting, not evidence of machine
authorship. Preserve established and technical compounds (*high-quality*,
*third-party*, *family-owned*). Spelling varies by dialect and house style, so
ambiguous pairs are judgment calls. Predicative after the noun stays open
(*the report is high quality*). Hyphenate attributive-before-noun only.

### 79. Shadowboxing objections

**Tell:** The text answers an objection nobody raised: *This isn't mainly about
X*, *I'm not arguing that Y*, *To be clear*, *Don't get me wrong*, *You could
frame this differently, but*, *Some might say... but*. The named objection
appears nowhere else and nobody in the text holds it.

**Repair:** Remove the unsupported defense. If it contains a real claim, state
that claim directly. Keep an objection when the text names its source or answers
it in full; a direct claim such as *the API is not thread-safe* is not this
pattern. (Adapted from blader/humanizer, MIT.)

### 80. Editorial scar tissue

**Tell:** The draft still records the writer's earlier drafting choices: *A
tempting approach would be to... but*, *One might be tempted to*, *An obvious
approach would be*, *You might think... but*, *It would be easy to just*, *Some
would suggest*. An option no reader would consider gets introduced and rejected
in a clause, then never appears again. Several short unrelated rejections in one
passage are a stronger sign than one.

**Repair:** Remove the fake option and state the real constraint or current
behavior directly. Ask what new information each sentence adds; if it only
records an earlier edit, rewrite the paragraph around its main point. Keep real
alternatives a reader may genuinely weigh in a design doc, tutorial, or
argument. (Adapted from blader/humanizer, MIT.)

### 81. Rhetorical setup

**Tell:** The text announces insight instead of delivering it: *What if [the
problem is really X]?*, *Here's what I mean:*, *Think about it:*, *And that's
okay.* A Socratic question, redundant preview, condescending prompt, or
permission-granting tagline precedes a point that could stand alone. The
question is answered immediately, every time.

**Repair:** Make the point. Cut the scaffold and let readers draw the
conclusion. A genuine open question that the piece later answers with evidence
is not this pattern; the tell is the setup that exists only to stage the
answer. (Adapted from hardikpandya/stop-slop, MIT.)

### 82. Narrator from a distance

**Tell:** The prose floats above the scene: *Nobody designed this.*, *This
happens because...*, *This is why...*, *People tend to...*. A disembodied
observer describes behavior in general instead of putting the reader in the
room where it happens.

**Repair:** Put the reader in the scene. *You don't sit down one day and decide
to write sloppy* beats *Nobody designed this*. Where general statement is the
actual job (a spec, a summary), keep it; the tell is floating voice used where
specifics would carry more. (Adapted from hardikpandya/stop-slop, MIT.)

### 83. Announced significance

**Tell:** The text asserts its own difficulty or importance instead of showing
it: *This is genuinely hard*, *This is what leadership actually looks like*,
*This is what X actually looks like*, *actually matters*. Telling instead of
showing, in the register of profundity.

**Repair:** Cut the announcement. Show the hard part or the example. If the
claim survives only because the announcement is there, the passage was not
carrying it. (Adapted from hardikpandya/stop-slop, MIT.)

### 84. Additive hedge escalation

**Tell:** Escalating additive constructions: *not just X but also Y*, *not
merely X but Y*, *X isn't only Y, it's Z*. The negation inflates the second
item by pretending the first was ever in question.

**Repair:** State Y (or both items) directly. Distinct from pattern 9
(negative-then-positive contrast): the additive hedge stacks items rather than
correcting a real misconception. Keep genuine two-part scope (*not just the
client, the server too*) when both halves are load-bearing facts. (Adapted from hardikpandya/stop-slop, MIT.)

### 85. Template narrative arc

**Tell:** Prefab story templates carry the paragraph: *By the time X, I was
Y*, *It started with... It ended with...*, *At first... Then...*. The arc does
real narrative work the writer did not do; events slot into a shape that
arrived before them.

**Repair:** Report the events in their own order and let the sequence carry
the arc. Keep the template when the events genuinely follow it and the shape
is not doing the persuading. (Adapted from hardikpandya/stop-slop, MIT.)

### 86. Performed insight

**Tell:** Essayist tics that announce profundity instead of delivering it:
*sit with that for a moment*, *that's not nothing*, *you already know the
answer*, *the punchline is*, *worth naming*, *don't take my word for it*,
*that's the whole point*, *is the entire business model*, *that's the part
nobody mentions*, *the only metric that matters*, *X is dead; long live X*,
and sentence-initial *Turns out*. Each stages a reveal; none adds a fact.

**Repair:** State the claim the phrase was gesturing at. *That's not nothing*
becomes the actual size of the thing; *the punchline is* becomes the point,
unannounced.

**Carve-outs:** One hit can be a stylistic choice; several in one piece is the
tell. Quoted speech and genuinely comedic writing keep literal punchlines.
Staged-discovery variants such as *it turned out to be the least interesting
part* and *the real story was that...* use the same reveal frame; revise them
when the phrasing supplies drama without new information. Keep literal outcomes
such as *it turned out to be the most expensive option* and literal reports such
as *the real story was covered yesterday*. An essay title, a supported contrast,
or a literal succession announcement in *X is dead; long live Y* form names the
argument, so judge whether the wording substitutes for one rather than flagging
the phrase. (Adapted from avoid-ai-writing v3.28.0, v3.36.0, and v3.38.0, MIT;
source: Simon Willison's LLM cliché highlighter.)

### 87. Negation chain

**Tell:** A drumroll of negations performing decisiveness: *No fluff, no
filler, no jargon*, stacked *didn't ... didn't* clauses (*It didn't ask, it
didn't wait*), and the negated-then-repeated verb (*Don't call it a pivot.
Call it a correction*). Extends pattern 76 (negative-listing buildup); the
chain form is the rhetorical drumroll even without fragment shaping.

**Repair:** Say what the thing is. One negation earns its place when the reader
would otherwise assume the opposite; a chain of them is staging.

**Carve-outs:** Mid-sentence factual inventories (*takes no arguments, no
headers, and no body*) and sequential narration with restated subjects (*I did
not sleep well. I did not eat breakfast.*) are ordinary prose. (Adapted from
avoid-ai-writing, MIT.)

### 88. Dev-blog boilerplate

**Tell:** Stock simplicity slogans from developer marketing: *batteries
included*, *it just works*, *zero config*, *sane defaults*, *small enough to
fit in your head*. Each substitutes a slogan for a property you could
demonstrate.

**Repair:** Name the concrete behavior. *Installs with no config file* beats
*zero config*; *the whole API is six functions* beats *fits in your head*.

**Carve-outs:** Quoting a product's own tagline or discussing the phrase
itself. (Adapted from avoid-ai-writing, MIT.)

### 89. Stacked rhetorical questions

**Tell:** Two or more questions fired in a row, usually fragments after the
first: *Do I know how it works? Where it breaks? Which corners it cut?* A
performance of curiosity, not a real question. Extends pattern 81 (rhetorical
setup) to the chain form.

**Repair:** Keep at most one question, answer it, and convert the rest into the
statements they were hiding.

**Carve-outs:** Interviews, FAQs, and dialogue stack questions legitimately.
(Adapted from avoid-ai-writing, MIT.)

### 90. Same-opener sentence runs

**Tell:** Three or more consecutive sentences opening on the same word (*Maybe
nobody needed it. Maybe it solved the wrong problem. Maybe the timing was
off.*), or consecutive sentences on one repeated skeleton. Deliberate anaphora
is a rhetorical device; review a run that is not doing persuasive work as a
rhythm problem. Measured frequency runs the other way, higher in the matched
human text than in model continuations, so a run is never evidence of who wrote
the passage ([provenance.md](provenance.md)).

**Repair:** Keep the first, vary or merge the rest.

**Carve-outs:** Whether the repetition is earned is the judgment; pronoun-opener
runs (*He... He... He...*) are ordinary narration. (Adapted from
avoid-ai-writing, MIT.)

### 91. Stranded auxiliary contrast

**Tell:** A reversal landed on a bare auxiliary: *The tool died; the data
didn't.* One instance is a fine sentence; as a recurring rhythm the clipped
contrast poses as earned insight. Measured frequency is higher in the matched
human text, so density is the only readable signal, and it is an editing one
([provenance.md](provenance.md)).

**Repair:** Ration it. If the piece already has one, write the next contrast
out in full.

**Carve-outs:** The single deliberate instance is legitimate style; only
density across a piece distinguishes voice from tic. (Adapted from
avoid-ai-writing, MIT.)

### 92. Colon into a triple

**Tell:** A colon opening onto exactly three comma-separated items: *separate
ports, processes, and local state*. Modestly more frequent in model
continuations than in the matched human text, and rare in both, whether or not
the content has three parts ([provenance.md](provenance.md)).

**Repair:** Audit the list. If there are really two things, or four, write
that; if the items are padding, cut to the one that matters.

**Carve-outs:** Three-item lists are often simply true, especially in technical
writing. Weigh by genre, not per hit. (Adapted from avoid-ai-writing, MIT.)

### 93. Launch-copy dramatic introductions

**Tell:** The default LLM move for product and launch posts: *Enter Flowdesk*,
*Meet Flowdesk, your new favorite treasury dashboard*, *Say hello to Flowdesk*,
*Think Notion meets Figma*. The product is introduced like a game-show
contestant instead of being described. Sits next to the stale social-ad tells
(unlock, elevate, link in bio), but no other entry names the introduction move
itself.

**Repair:** Say what the thing does and for whom. *Meet Flowdesk, your new
favorite treasury dashboard* becomes *Flowdesk shows a fund's full treasury
position on one screen*.

**Carve-outs:** Bare *Enter X* is how UI and documentation instructions are
written (*Enter Password.*) and how dramatic scripts mark stage entrances, so it
flags only in launch and announcement copy, by judgment. Bare *Meet X, your new
[role]* is how humans introduce colleagues, pets, and babies. *Say hello to X*
covers ordinary human prose. (Adapted from avoid-ai-writing v3.29.0, MIT.)

### 94. Fake-casual register

**Tell:** The register models emit when asked for a lowercase-casual social
voice, once the vocabulary tiers are clean: one-word verdict closers as the
whole closing line (*wild.*, *insane.*), stage directions (*checks notes*,
*chef's kiss*, *mic drop*), wink asides *(yes, really)*, label-prefix openers
(*hot take*, *fun fact*, *pro tip*, *PSA*, *unpopular opinion*), *because of
course it does*, and the self-QA volley (*Is it fast? Yes. Is it cheap? Also
yes*). The drama is outsourced to the prop instead of carried by the content,
which is why it survives cleanup.

**Repair:** Delete the label and say the thing. Replace the verdict word with
the specific surprise. Cut the wink and the stage business.

**Carve-outs:** A writer whose established voice runs on these props keeps
them; the register is a tell for imposed casualness, not a ban on playfulness.
The deterministic detector covers only the mechanical props (six stage
directions, four parentheticals, both closed lists). (Adapted from
avoid-ai-writing v3.29.0, MIT.)

### 95. Dramatized contrast against the crowd

**Tell:** A claim propped on an invented lagging crowd, usually stamped with a
date: *shipped it in 2022, while everyone else was still debating timelines*,
*built it in a weekend, while the industry wrote think-pieces*. The crowd is
invented, so the contrast costs nothing. Adjacent to significance inflation and
self-labeling significance, but the surface is its own: the trailing *while
everyone else...* clause with a dismissive verb.

**Repair:** State the fact and cut the crowd clause, or name the actual
competitor and what they did. If the crowd cannot be named, it was invented.

**Carve-outs:** Literal simultaneity is ordinary narrative and stays
unflagged: *she read while everyone else watched the movie*. The deterministic
branch requires the dismissive verb in its -ing form plus *still*; the other
two branches match their own stereotyped wording (*wrote think-pieces*,
*played catch-up*). (Adapted from avoid-ai-writing v3.29.0, MIT.)

### 96. Transformation crutch

**Tell:** Repeated unexplained relabeling across a passage: *the concern turns
into panic*, *a feature turns into a strategy*, *the risk becomes real*. The
passage asserts a change without the action, threshold, or consequence that
would make it one.

**Repair:** Ask what changed and read the surrounding passage before deciding
the explanation is missing. Rewrite from supplied facts; never invent a
mechanism or actor. If the explanation was already present elsewhere, leave
the sentence alone.

**Carve-outs:** Literal transformations (*water turns into ice*), supported
metaphors, and changes explained anywhere in the passage pass, including
deliberate summaries of explained changes. Judgment-only P2, not authorship
evidence. (Adapted from avoid-ai-writing v3.31.0, MIT.)

### 97. Consequence-free restatement

**Tell:** *This matters because* or *here is why that matters* introduces a
restatement of importance rather than a reason: *This matters because it is
important.* The frame promises stakes and delivers the premise again. Same
family: a sentence after an example that names what the example showed
(*This shows the importance of...*, *The message was clear:*, *It was a
lesson in patience.*).

**Repair:** Cut the empty frame, or replace it with an explanation already
present in the source. Never invent stakes. Preserve the frame when a concrete
consequence follows (*This matters because retries can charge the customer
twice*). Judgment-only P2 clarity check. (Adapted from avoid-ai-writing
v3.31.0, MIT.)

### 98. Repeated empty concessions

**Tell:** Concession pairs staged to sound honest without saying where the
claim fails: *Not always. Not perfectly.* repeated across a passage. One
honest hedge becomes a rhythm of performed humility.

**Repair:** Fold repeated empty concessions into a limitation already stated
in the source, or cut them. Keep every supplied assessment and limitation; a
generic-sounding concession is still the writer's claim. Never invent a failure
case or drop a stated assessment because its wording is ordinary.

**Carve-outs:** Meaningful concessions (*Not during failover. Not for expired
tokens*) and an isolated intentional pair pass. Judgment-only P2. (Adapted
from avoid-ai-writing v3.31.0, MIT.)

### 99. Repeated setup/reversal punchlines

**Tell:** Two or more paraprosdokian reversals in one piece, especially in
hooks, closers, or final list items: each sentence sets an expectation in its
first half and flips it in the second, so repeated flips replace concrete
claims with generic surprise or deflation. This concerns setup and payoff
across sentences; pattern 77 covers runs of same-shape fragments.

**Repair:** Keep at most one reversal and give the rest concrete claims. A
repair must not shrink the supplied scope: *We planned for every failure mode.
Except the one that happened* becomes *We planned for every failure mode except
the one that happened*, not a generic admission that one was missed. Treat as a
clarity and rhythm edit, not proof of authorship.

**Carve-outs:** Supported reversals, isolated intentional lines, and genuine
comedy, fiction, speeches, and quotations pass. Repetition alone is not a
finding. Judgment-only P2. (Adapted from avoid-ai-writing v3.30.0, MIT.)

## Secondary cleanup patterns

Use these patterns after the first cleanup pass. They are common ways a rewrite
can remain artificial even after the obvious vocabulary has gone.

- **Cleanup-pass uniformity:** Every paragraph ends with a quotable one-liner,
  balanced antithesis, or run of short declarative fragments. Keep only emphasis
  the argument earns; combine manufactured punchlines and let some sentences end
  without a flourish.
- **Aphorism formula:** Constructions such as *X is the language of Y*, *X is the
  currency of Y*, or *X is not a tool but a mirror* make an ordinary claim sound
  profound. Replace the formula with the concrete relationship.
- **Fake-candid opener:** *Honestly?*, *Here's the thing*, *Let's be real*, or a
  rhetorical question creates theatrical intimacy before a routine point. Start
  with the point unless the opener belongs to the writer's demonstrated voice.
- **Replacement tic:** A removed cliché is replaced everywhere by the same new
  bridge or landing phrase, such as *the real question* or *what this means in
  practice*. The usual repair is omission, not a standard substitute.
- **Diff-anchored writing:** Documentation or comments narrate that something
  *was added*, *was changed*, or *replaces the old approach* when the document is
  not a changelog or migration guide. Describe the current behavior and keep
  history only when readers need it to act. Same family: method narration
  (*drawn from each vendor's published pricing; anything unconfirmed is flagged
  rather than guessed*) and legends the reader can already see (*the table below
  compares*, *this section is organized by owner*). Keep a source credit the
  reader can follow and a caveat that changes what they should do; cut the
  account of how you worked, and state a convention once, only when it cannot
  be inferred. A single description of the page is weak alone.
- **Speculative gap filling:** Missing information becomes stock biography or
  motive: someone *keeps a low profile*, *values privacy*, or *likely* followed a
  plausible path. State the gap once or omit it; do not turn absence into fact.
- **Documentation hedges:** Product docs hide the same gap behind *typically*,
  *usually*, or *is designed to*, written because nobody checked what the
  product does ("The importer typically skips duplicate rows."). If the source
  or user supplies the behavior, state it. Otherwise flag the sentence for a
  check; do not delete the hedge and leave a guess that reads as fact. Keep the
  hedge when the behavior genuinely varies or the sentence states intent
  ("Exports usually finish within a minute, but files over 2 GB take longer";
  "The cache is designed to survive one node failure, not two"). These words
  are ordinary in accurate docs, so this is a judgment check with no detector
  rule. Source: [Mintlify's docs style guide](https://github.com/mintlify/docs/blob/2971e4729fbe0f592c3e58f6d5866976601c2471/style-guide/voice-and-tone.md#ai-writing-tells)
  (2026; editorial guidance, no model family named).
- **Speculative scenario opener:** *Imagine a world where*, *picture a future in
  which*, or similar framing lists desirable outcomes instead of supporting a
  claim. State the proposition and evidence directly. Preserve fiction, useful
  thought experiments, and concrete instructional examples.
- **Novelty inflation:** *Coined*, *introduced*, *the idea nobody is naming*, or
  an undefined invented label makes an established concept sound newly
  discovered. Verify a real priority claim; otherwise describe the application
  or mechanism without claiming invention.
- **Generic endorsement closer:** *This is worth your time*, *bookmark this*,
  *don't miss this*, or *thank me later* performs enthusiasm without explaining
  the recommendation. Name the relevant value and audience or remove the
  sign-off.
- **Evidence-strength drift:** Verbs such as *proves*, *demonstrates*, or
  *confirms*, unsupported thresholds, and citation dumps claim more than the
  evidence carries. Match the verb and scope to the evidence, name the baseline,
  and explain the relevant source.
- **Mid-sentence colon crutch:** A colon used as a connector between two full
  clauses, often with comparison framing: "Coming from traditional automation:
  instead of registering handlers, you describe conditions." The colon adds
  nothing a period or comma would not. Colons stay legitimate before lists,
  examples, and glosses; rewrite the connective use so the point stands on its
  own.

## Delivery and provenance

Check these publication-level patterns after the prose itself is sound:

- **Superficial `-ing` analysis:** Remove participial tails that claim to
  highlight, underscore, showcase, foster, or ensure something without evidence.
- **Vague attribution:** Name the source behind *experts say*, *critics argue*,
  *reports suggest*, *industry leaders agree*, *industry analysts say*, *industry reports
  show*, or *industry insiders believe*, or remove the borrowed authority.
- **Vague connection:** A person or organization tied to a role, institution, or
  movement by *associated with*, *connected with*, *connected to*, *in connection
  with*, or *in association with*, with the actual relationship left out ("was
  associated with the leadership of Harbor Labs"). When the source names the
  relationship, write it; when it does not, flag the gap. Do not upgrade the
  phrase to a specific role or invent a relationship. Treat it as P1 when it hides
  a role the source states, P2 otherwise. Keep these phrases where they are not
  standing in for a missing relationship: statistical association ("the variant
  is associated with higher risk"), a stated cultural association ("red is
  associated with good fortune"), the plain modifier ("costs associated with the
  migration"), and "in connection with" in ordinary legal or news English
  ("arrested in connection with the robbery"). Judgment only, no detector rule:
  the phrase is common in scientific, medical, and legal writing, and what
  matters is the missing relationship, which a pattern cannot see. Source:
  Wikipedia's "Signs of AI writing" (editorial, no model family named, no human
  baseline measured).
- **Notability roll call:** Replace outlet names, follower counts, and prestige
  claims with the relevant statement, work, or event.
- **Formulaic challenges and prospects:** Replace generic obstacles, resilience,
  and outlook sections with dated facts, decisions, and uncertainty.
- **Passive voice when agency matters:** Name the actor when responsibility,
  causation, or sequence matters. Keep passive voice when the actor is unknown,
  irrelevant, or deliberately backgrounded.
- **False range:** Replace dramatic *from X to Y* constructions unless the
  endpoints define a real spectrum.
- **Mechanical formatting:** Remove decorative bold labels, title case, emoji,
  repeated label-colon lists, unnecessary small tables, skipped heading levels,
  and thematic breaks that merely precede headings. A heading written for
  effect (*The decision, on one screen*) should name what the section holds
  (*How the six options compare*). Keep hierarchy and tables
  that help readers scan or compare.
- **Typographic over-polish:** Match surrounding quotation marks, punctuation,
  capitalization, and spacing.
- **Assistant residue:** Remove pleasantries, refusals, offers, knowledge-cutoff
  disclaimers, response announcements, prompt restatements, sycophantic praise,
  recap-flattery, exposed reasoning scaffolds, and fake quotations. Keep a brief,
  earned thank-you when the exchange calls for one.
- **Tool fingerprint residue:** Remove internal citation or attachment tokens and
  AI-tool tracking parameters from URLs. Replace a meaningful token with a real,
  verifiable citation; keep the clean destination URL when the link still helps.
- **Template residue:** Resolve placeholders, bracketed instructions, sample
  dates, subject-line scaffolding, unfinished lists, and abrupt cutoffs.
- **Conversational block shape:** In chat, issue comments, direct messages, and
  casual email, break distinct thoughts where the surrounding conversation would.
  Do not impose short-paragraph quotas on formal prose.
- **Voice discontinuity:** Match surrounding register, dialect, spelling, polish,
  and point of view.
- **Fragmented headers:** Delete a one-line restatement beneath a heading when the
  following paragraph already contains the substance.
- **Hyphenated modifier stacking:** Clusters such as *high-quality,
  data-driven, client-facing* pile compound modifiers on one noun. The
  individual hyphens may be correct; the density is what to reread. Measured
  comma-separated hyphen-pair counts were higher in the matched human text, so
  treat this as a clarity edit with no authorship weight
  ([provenance.md](provenance.md)).
- **Audit-report inflation:** Do not attach an exhaustive narrative of minor edits
  unless the user needs an audit trail. Report only consequential choices,
  evidence gaps, and changes the writer may want to reverse.

## How to use the catalog

1. Mark only patterns that materially weaken the draft.
2. Group them by editing layer instead of reporting every local occurrence.
3. Fix meaning and evidence before rhythm and polish.
4. Repair selection and relationships before swapping synonyms.
5. Re-read for voice continuity and publication residue.
6. Stop when the passage is clear, credible, and fit for purpose.

## Absorbed tells 100-110

Compact repairs from avoid-ai-writing, humanize, and humanizer-skill. Same
status as the numbered catalog: editorial prompts, not authorship proof.

### 100. Vague association

**Tell:** *associated with*, *linked to*, *in connection with* with no named
relationship.

**Repair:** Use the relationship the source names. If it names none, keep the
vague wording. Do not invent a CEO, consultant, or role to sound concrete.

### 101. Empty concession sandwich

**Tell:** *While X is impressive, Y remains a challenge* when both halves are
vague. A lone pair is ordinary prose. The tell is repetition, and the vague close
has to sit in a later clause of the same sentence.

**Repair:** Specify both halves, or keep the supplied assessment and flag the
scope it leaves unstated; the writer's positive or negative judgment is source
meaning, not filler to choose between. Distinct from empty "Not always. Not
perfectly." (Assessment carve-out from the avoid-ai-writing post-v3.38.0 tip,
MIT.)

### 102. Significance-adverb density

**Tell:** *Notably*, *Interestingly*, *Importantly*, *Significantly* as a
run, not a single hit.

**Repair:** Treat as a density tell. One in a long piece can stay. Several in
a short piece go. Replace the survivor with the fact.

### 103. Parallel reason chains

**Tell:** Three or more consecutive `subject + because/when + reason`.

**Repair:** Break the chain. Vary the join.

### 104. Intensifier / diminisher opposition

**Tell:** *X obsessively / Y barely at all* as a fake contrast engine.

**Repair:** State the actual difference without the theatrical poles.

### 105. Participial reframe

**Tell:** *Laid out that way*, *Seen this way*, *Put differently* as a
throat-clear before the real sentence.

**Repair:** Start at the claim.

### 106. Hedged-enumeration openers

**Tell:** *There are several ways to*, *a few things to consider*, *It is
generally a good idea to*.

**Repair:** Answer first. Drop the throat-clear.

### 107. Re-explaining what the reader knows

**Tell:** In a reply, the answer rebuilds context the reader already has: it
restates the problem, walks the diagnosis, lays out the evidence, and reaches
the decision in the last line. Each sentence reads fine on its own, which is
why the shape survives sentence-level cleanup. Related: pasting a query,
command, or numbers to prove the plan will work; re-walking background the
other person wrote or agreed to.

**Repair:** Lead with the decision. Keep only the reasoning that would change
whether the reader agrees: usually one fact they lack and any link they need
to act. The diagnosis and the proof belong in the ticket or document that
follows. A reviewer raising a topic is not a request for the full write-up.

**Carve-outs:** Act when the surrounding conversation is visible or the text
is plainly a reply; when you cannot tell, ask or leave the text alone. A
standalone document for readers with no shared context is exempt, and one
line of framing in a long thread is ordinary. (Adapted from blader/humanizer
v3.1.0 §26, MIT.)

### 108. Mannered prose

**Tell:** Metaphor or flourish where a literal phrase exists. Figurative verbs
(*rides along*, *stands on*), personified code (*the plan holds it*),
aphoristic fragments (*wire it or delete it*), and stock framing phrases.
*A dial worth turning* says *a parameter worth varying* with less clarity.

**Repair:** Say what you mean. Check the sentence for a literal equivalent and
use it; keep the image when it carries real meaning a plainer phrase would
lose.

**Carve-outs:** Not the same as pattern 72, which covers only the hyphenated
*load-bearing* label, and not the secondary-cleanup aphorism formula. Sustained
metaphor that organizes a whole passage is a writer's chosen device; flag the
isolated flourish. (Adapted from cursor/plugins unslop, MIT.)

### 109. Over-compression

**Tell:** Dropped articles, verbless fragments, symbol-speak, and unexplained
abbreviations that make the reader decode instead of read: *Parser rejects bad
date → exit 2, no write*.

**Repair:** Write whole sentences with their articles and verbs, and spell out
arrows and abbreviations.

**Carve-outs:** Recognized shorthand in code comments, console transcripts,
changelogs, and dense tables can stay when the audience already reads it that
way; that is a register judgment, not a defect. Related to pattern 77, which
repairs the same habit in the opposite direction. (Adapted from
cursor/plugins unslop, MIT.)

### 110. Stock reaction frame

**Tell:** A stock introduction carries the writer's stance instead of a fact:
*What surprised me most was...*, *The most interesting part...*, *What I love
about this is...*. The frame is soft; the judgment inside it is the writer's.

**Repair:** Cut the frame when the supplied fact already carries its whole
meaning, and rephrase only while keeping the reaction, preference, or ranking.
A stated judgment stands as source meaning even when its reason is missing, so
never drop it, and never trade a named emotion for theatrical body language to
satisfy *show, don't tell*. Add an expectation or a cause only when the source
supplies one.

**Carve-outs:** Fiction, deliberate rhetorical openings, and frames whose
preference is stated elsewhere in the source pass. When the judgment cannot be
reconstructed safely, keep it and report the gap. (Adapted from the
avoid-ai-writing post-v3.38.0 tip, MIT.)

## Absorbed tell 111: blader v5.0.1 surface forms

The v5.0.1 prose pass tightened its own rules around staged setups, verdict
closers, and mixed quote marks. These are surface forms for tells already in
this catalog, not new signals. The rewritten Before/After examples stay held:
this catalog carries its own examples.

**111a. Compressed verdict closers.** A passage ends on *That is the real win*,
*Let that sink in*, *This matters because...*, a closing *Overall* or
*Ultimately*, or the same event drawn out into tiny sentences followed by a
one-line payoff. Name the outcome instead. Preserve a writer's established
rhythm and a consequence the reader could not infer.

**111b. Deep-saying metaphors.** *At its core*, *what really matters*, *the
deeper issue*, *the currency of*, and *the architecture of* make an ordinary
claim sound profound. A metaphor that makes an unfamiliar idea easier to
understand can stay. Say what happened when the image only adds weight.

**111c. Staged announcement and objection.** *I'm thrilled to announce*, *Let's
dive in*, *Here's the thing*, *Honestly?*, and *the part worth sharing* announce
the next sentence; name what the vague *the part* points to. *I'm not saying*,
*don't get me wrong*, *some might say*, and *a tempting approach would be*
introduce an objection nobody raised. Keep a tradeoff the reader faces or a real
objection the writer answers. *Look* and *honestly* can be ordinary speech.

**111d. Cluster carve-outs.** *Less X, more Y* and *rather than simply* join the
negative-then-positive forms in pattern 9, as does a denial followed by a
correction in the next sentence. Keep three real list items with their order and
relative importance; watch for the same habit across paragraphs, each with an
example, an imagined benefit, and a lesson. Keep hyphens and dashes in code,
commands, paths, URLs, numeric ranges, and established notation such as
20–25 °C, 7–2, and pp. 12–18. Keep ordinary hedges such as
*perhaps* and *tends to* when they are precise, and preserve supported
uncertainty, scope, safety notices, legal conditions, and corrections. These are
weak-alone tells: a single match proves nothing. (Surface forms and carve-outs
adapted from blader/humanizer v5.0.1, MIT.)

For before-and-after demonstrations, load [examples.md](examples.md). For tiered
word replacements, load [vocabulary-tiers.md](vocabulary-tiers.md). For detect
or edit modes and severity triage, load [ai-ism-audit.md](ai-ism-audit.md).
