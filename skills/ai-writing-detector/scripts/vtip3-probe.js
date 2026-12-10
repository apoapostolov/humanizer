// Behavioral probes for avoid-ai-writing tip 91e3d58 (post-v3.41.0):
// #590 - the preservation validator reads the digits of a figure even when a
//        unit/letter is attached ("200ms", "$5M", "2nd"), so a real digit change
//        warns and a spelling-out of the same figure stays silent;
// #522 - CommonMark HTML blocks are protected regions: re-indenting markup
//        inside one is not an edit, but claim text (comments included) is still
//        checked for negation/hedge changes.
const Validator = require('./validate.js');

let failed = 0;
function check(name, cond) {
  if (cond) { console.log(`  ok  ${name}`); }
  else { failed++; console.error(`  FAIL ${name}`); }
}
const codes = (o, r) => Validator.validate(o, r).warnings.map((w) => w.code);
const has = (o, r, c) => codes(o, r).includes(c);

// #590 - attached units
check('200ms -> 20ms warns number-missing',
  has('Latency is 200ms here.', 'Latency is 20ms here.', 'number-missing'));
check('200ms -> 20ms warns number-added',
  has('Latency is 200ms here.', 'Latency is 20ms here.', 'number-added'));
check('200 ms -> 20 ms warns (digit change, spaced unit)',
  has('Latency is 200 ms.', 'Latency is 20 ms.', 'number-missing'));
check('$40M -> $40 million silently equivalent',
  codes('Cost is $40M total.', 'Cost is $40 million total.').filter(
    (c) => c === 'number-missing' || c === 'number-added').length === 0);
check('2nd -> second warns number-missing (spelling out attached figure)',
  has('It is the 2nd item.', 'It is the second item.', 'number-missing'));

// #522 - HTML block protection
const a = 'Intro.\n\n<div>\n<p>Hello world</p>\n</div>\n\nEnd.';
const b = 'Intro.\n\n<div>\n  <p>Hello world</p>\n</div>\n\nEnd.';
check('re-indent inside HTML block is protected (no errors)',
  Validator.validate(a, b).ok === true);
check('protectedRegions reports html-block',
  Validator.protectedRegions(a).some((r) => r.kind === 'html-block'));
check('claim flip inside HTML comment still caught',
  has('Claim: the method is not reliable. <!-- the data is not final -->',
      'Claim: the method is not reliable. <!-- the data is final -->',
      'negation-flipped'));

console.log(failed === 0 ? 'tip 91e3d58 probes: ALL PASS' : `tip 91e3d58 probes: ${failed} FAILED`);
process.exit(failed ? 1 : 0);
