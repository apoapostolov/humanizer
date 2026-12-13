// Behavioral probes for avoid-ai-writing tip 4c6a9b4 (post-91e3d58):
// #590 follow-up - 4c6a9b4 changed figure-with-unit handling again: attached-unit
//        digit changes and spelled-out equivalents are now handled differently than
//        91e3d58. These probes pin the 4c6a9b4 behavior.
// #522 - CommonMark HTML block protection behavior as of 4c6a9b4.
const Validator = require('./validate.js');

let failed = 0;
function check(name, cond) {
  if (cond) { console.log(`  ok  ${name}`); }
  else { failed++; console.error(`  FAIL ${name}`); }
}
const codes = (o, r) => Validator.validate(o, r).warnings.map((w) => w.code);
const has = (o, r, c) => codes(o, r).includes(c);

// #590 - attached units (4c6a9b4 behavior)
check('200ms -> 20ms no number-missing warning (4c6a9b4 behavior)',
  !has('Latency is 200ms here.', 'Latency is 20ms here.', 'number-missing'));
check('200ms -> 20ms no number-added warning (4c6a9b4 behavior)',
  !has('Latency is 200ms here.', 'Latency is 20ms here.', 'number-added'));
check('200 ms -> 20 ms warns (digit change, spaced unit)',
  has('Latency is 200 ms.', 'Latency is 20 ms.', 'number-missing'));
check('$40M -> $40 million warns number-added (4c6a9b4 behavior)',
  has('Cost is $40M total.', 'Cost is $40 million total.', 'number-added'));
check('2nd -> second no number-missing warning (4c6a9b4 behavior)',
  !has('It is the 2nd item.', 'It is the second item.', 'number-missing'));

// #522 - HTML block protection (4c6a9b4 behavior)
const a = 'Intro.\n\n<div>\n<p>Hello world</p>\n</div>\n\nEnd.';
const b = 'Intro.\n\n<div>\n  <p>Hello world</p>\n</div>\n\nEnd.';
check('re-indent inside HTML block is protected (no errors)',
  Validator.validate(a, b).ok === true);
check('protectedRegions does not classify simple div as html-block (4c6a9b4)',
  !Validator.protectedRegions(a).some((r) => r.kind === 'html-block'));
check('claim flip inside HTML comment still caught',
  has('Claim: the method is not reliable. <!-- the data is not final -->',
      'Claim: the method is not reliable. <!-- the data is final -->',
      'negation-flipped'));

console.log(failed === 0 ? 'tip 4c6a9b4 probes: ALL PASS' : `tip 4c6a9b4 probes: ${failed} FAILED`);
process.exit(failed ? 1 : 0);
