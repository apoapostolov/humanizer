// Behavioral probes for avoid-ai-writing tip 31c6a9a (engine pin):
// #590 - figure-with-letters comparison (attached units, spelled-out numerals,
//        respelled units).
// #522 - CommonMark HTML block protection, and #603 masking of `--!>` comment
//        ends inside one.
// #529 - the low-weight role-inflation detector type.
// #619/#621 - a wrapped inline-code span holding `<!--` does not hide a later
//        ignore-start marker.
const AIDetector = require('./patterns.js');
const Validator = require('./validate.js');

let failed = 0;
function check(name, cond) {
  if (cond) { console.log(`  ok  ${name}`); }
  else { failed++; console.error(`  FAIL ${name}`); }
}
const codes = (o, r) => Validator.validate(o, r, { skipResidual: true }).warnings.map((w) => w.code);
const has = (o, r, c) => codes(o, r).includes(c);
const issues = (t, type) => AIDetector.analyzeText(t).issues.filter((i) => i.type === type);

// #590 - a figure with letters attached is compared like a spaced one.
check('200ms -> 20ms warns number-missing',
  has('Latency is 200ms here.', 'Latency is 20ms here.', 'number-missing'));
check('200ms -> 20ms warns number-added',
  has('Latency is 200ms here.', 'Latency is 20ms here.', 'number-added'));
check('200 ms -> 20 ms warns number-missing',
  has('Latency is 200 ms.', 'Latency is 20 ms.', 'number-missing'));
check('$40M -> $40 million is a unit respelling, not a number change',
  !has('Cost is $40M total.', 'Cost is $40 million total.', 'number-missing')
  && !has('Cost is $40M total.', 'Cost is $40 million total.', 'number-added'));
check('2nd -> second warns number-missing (spelled-out numeral)',
  has('It is the 2nd item.', 'It is the second item.', 'number-missing'));
check('2nd -> second adds no numeric literal',
  !has('It is the 2nd item.', 'It is the second item.', 'number-added'));

// #522 - HTML block protection.
const a = 'Intro.\n\n<div>\n<p>Hello world</p>\n</div>\n\nEnd.';
const b = 'Intro.\n\n<div>\n  <p>Hello world</p>\n</div>\n\nEnd.';
check('re-indent inside HTML block is protected (no errors)',
  Validator.validate(a, b).ok === true);
check('protectedRegions classifies a simple div as html-block',
  Validator.protectedRegions(a).some((r) => r.kind === 'html-block'));
check('claim flip inside HTML comment still caught',
  has('Claim: the method is not reliable. <!-- the data is not final -->',
      'Claim: the method is not reliable. <!-- the data is final -->',
      'negation-flipped'));
check('claim flip inside HTML block still caught',
  has('Intro.\n\n<div>\nThe product does not collect data.\n</div>\n\nOutro.',
      'Intro.\n\n<div>\nThe product collects data.\n</div>\n\nOutro.',
      'negation-flipped'));

// #603 - both `-->` and `--!>` comment ends are masked inside an HTML block.
for (const end of ['-->', '--!>']) {
  const block = (figure) => `Intro.\n\n<div>\n<!-- note ${end}${figure} people joined the beta.\n</div>\n\nOutro.`;
  check(`${end} comment end inside an HTML block stays masked`,
    has(block('About 40'), block('40'), 'approximation-dropped'));
}
// CommonMark's comment block ends at `-->` only, so the region stays open.
const blockEnds = (end) => {
  const text = `Intro.\n\n<!-- note ${end}\nStill raw HTML.\n-->\n\nOutro.`;
  return Validator.protectedRegions(text)
    .filter((r) => r.kind === 'html-block')
    .map((r) => text.slice(r.start, r.end));
};
check('CommonMark comment block ends at -->',
  JSON.stringify(blockEnds('-->')) === JSON.stringify(['<!-- note -->']));
check('CommonMark comment block stays open past --!>',
  JSON.stringify(blockEnds('--!>')) === JSON.stringify(['<!-- note --!>\nStill raw HTML.\n-->']));

// #529 - role-inflation fires at medium severity, lowest nonzero weight.
check('role-inflation fires on "plays a vital role"',
  issues('Community radio plays a vital role in the cultural life of the northern valley.', 'role-inflation').length === 1);
check('role-inflation severity is medium',
  issues('Community radio plays a vital role in the cultural life of the northern valley.', 'role-inflation')[0].severity === 'medium');
check('role-inflation stays clean on "plays a key role"',
  issues('Soil acidity plays a key role in root rot, and the 2019 trial measured it at eleven sites.', 'role-inflation').length === 0);
const medical = AIDetector.analyzeText('Vitamin K plays a vital role in clotting: without it, the liver makes prothrombin that barely binds calcium, and small cuts bleed for longer than they should.');
check('one role-inflation hit stays in the lowest nonzero label',
  medical.label === 'Minimal AI signals' && medical.issues.some((i) => i.type === 'role-inflation'));

// #619/#621 - a wrapped inline-code span holding `<!--` is code, not a comment
// that hides a real ignore-start marker further down.
const SPECIMEN = "In today's ever-evolving landscape, we delve into the intricate tapestry of innovation. It's not just a tool, it's a paradigm.";
const IGNORE_START = '<!-- avoid-ai-writing:ignore-start -->';
const IGNORE_END = '<!-- avoid-ai-writing:ignore-end -->';
const wrappedCode = `Use \`a\nb <!-- c\` here.\n\n${IGNORE_START}\n${SPECIMEN}\n${IGNORE_END}`;
check('wrapped code span holding <!-- does not hide a later ignore marker',
  AIDetector.analyzeText(wrappedCode).stats.ignoredRegions === 1);

console.log(failed === 0 ? 'tip 31c6a9a probes: ALL PASS' : `tip 31c6a9a probes: ${failed} FAILED`);
process.exit(failed ? 1 : 0);
