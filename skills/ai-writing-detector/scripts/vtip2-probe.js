// Behavioral probes for avoid-ai-writing tip 8a588e8 (post-v3.41.0):
// two zero-weight detector types, the destination-gated hard-wrap signal,
// and the validator's non-blocking claim-change warnings.
const AIDetector = require('./patterns.js');
const Validator = require('./validate.js');

let failed = 0;
function check(name, cond) {
  if (cond) { console.log(`  ok  ${name}`); }
  else { failed++; console.error(`  FAIL ${name}`); }
}
const issues = (t, type, opts) =>
  AIDetector.analyzeText(t, opts || {}).issues.filter((i) => i.type === type);

// trailing-significance-participle: a comma, a listed participle, a listed
// abstract noun within five words; zero authorship weight.
const tsp = 'The city opened a second rail line in 2019, highlighting its commitment to sustainable growth.';
check('trailing-significance-participle fires', issues(tsp, 'trailing-significance-participle').length >= 1);
for (const clean of [
  'She reflected on his role in the project for several minutes before answering the difficult question.',
  'The patch fixes the race, ensuring that two workers never claim the same job at the same time.',
]) {
  check('trailing-significance-participle clean: ' + clean.slice(0, 30),
    issues(clean, 'trailing-significance-participle').length === 0);
}

// hard-wrap-artifact: only fires when the caller arms a literal-newline
// destination; source bytes and other destinations stay silent.
const L = 'alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi omicron,';
const M = 'alpha beta gamma delta epsilon zeta eta theta iota kappa lambda mu nu xi omicron';
const wrapped = [L, M, L].join('\n');
check('hard-wrap-artifact armed by literal-newlines',
  issues(wrapped, 'hard-wrap-artifact', { destination: 'literal-newlines' }).length >= 1);
check('hard-wrap-artifact silent when unarmed',
  issues(wrapped, 'hard-wrap-artifact').length === 0);
check('hard-wrap-artifact silent on unknown destination',
  issues(wrapped, 'hard-wrap-artifact', { destination: 'rendered-markdown' }).length === 0);

// Preservation validator warnings: possible claim changes, non-blocking.
const warnCodes = (o, r) => Validator.validate(o, r).warnings.map((w) => w.code);
check('negation-flipped on lost negation',
  warnCodes('The patch does not fix the leak.', 'The patch fixes the leak.').includes('negation-flipped'));
check('hedge-dropped on lost hedge',
  warnCodes('This may reduce latency significantly.', 'This reduces latency significantly.').includes('hedge-dropped'));
check('approximation-dropped on exact figure',
  warnCodes('The build took about 40 seconds to finish.', 'The build took 40 seconds to finish.').includes('approximation-dropped'));
check('claim warnings do not block: clean rewrite stays ok',
  Validator.validate('The patch fixes the race condition.', 'This patch resolves the race condition.').ok === true);

console.log(failed === 0 ? 'tip 8a588e8 probes: ALL PASS' : `tip 8a588e8 probes: ${failed} FAILED`);
process.exit(failed ? 1 : 0);
