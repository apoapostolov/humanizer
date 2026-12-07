// Behavioral probes for avoid-ai-writing v3.41.0: the three zero-weight new
// detector types and the gated negative-parallelism minimizer forms (#505-#507).
const AIDetector = require('./patterns.js');

let failed = 0;
function check(name, cond) {
  if (cond) { console.log(`  ok  ${name}`); }
  else { failed++; console.error(`  FAIL ${name}`); }
}
const issues = (t, type) => AIDetector.analyzeText(t).issues.filter((i) => i.type === type);

// tradeoff-free-promise: benefit + denial of cost naming an abstract quality.
const tf = 'Teams can ship faster without sacrificing quality, and nobody has to compromise on the release date this quarter at all.';
const tf2 = 'The new pipeline improves performance without compromising security across every deployment in the region this year.';
check('tradeoff-free-promise fires on an abstract quality', issues(tf, 'tradeoff-free-promise').length >= 1);
check('tradeoff-free-promise fires on security', issues(tf2, 'tradeoff-free-promise').length >= 1);
for (const clean of [
  'The clause says without compromising the confidentiality obligations in section 4 of the agreement between the parties.',
  'We shipped the release without sacrificing the demo, which the team kept for the stakeholder meeting on Friday morning.',
]) {
  check('tradeoff-free-promise clean: ' + clean.slice(0, 32), issues(clean, 'tradeoff-free-promise').length === 0);
}

// less-more-reframe: joined frame with the same word on both sides.
const lm = 'The release is less about features and more about trust, according to the team that shipped it to customers this year.';
const lm2 = 'It reads less like documentation and more like a sales pitch in the section that describes the pricing options today.';
check('less-more-reframe fires on about/about', issues(lm, 'less-more-reframe').length >= 1);
check('less-more-reframe fires on like/like', issues(lm2, 'less-more-reframe').length >= 1);
for (const clean of [
  'The onboarding copy sounds less like a robot after the editor rewrote the welcome email for new customers this week.',
  'It is less of a bug and more of a design decision in the version that the maintainers shipped to production today.',
]) {
  check('less-more-reframe clean: ' + clean.slice(0, 32), issues(clean, 'less-more-reframe').length === 0);
}

// negative-parallelism minimizer forms are gated: one alone passes, two stack.
const one = 'The tool is meant to guide decisions rather than simply report numbers to the analyst who reviews the export each month.';
check('lone minimizer stays clean', issues(one, 'negative-parallelism').length === 0);
const two = 'The tool is meant to guide decisions rather than simply report numbers. It is designed to surface tradeoffs rather than merely confirm a hunch.';
check('two minimizers in one paragraph fire', issues(two, 'negative-parallelism').length >= 1);
const tech = 'The group is simply connected, and the module is simply typed, which the compiler verifies before it emits any object code today.';
check('technical "simply" stays clean', issues(tech, 'negative-parallelism').length === 0);

console.log(failed === 0 ? 'v3.41.0 probes: ALL PASS' : `v3.41.0 probes: ${failed} FAILED`);
process.exit(failed ? 1 : 0);
