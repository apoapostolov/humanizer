#!/usr/bin/env bash
# Production smoke tests for ai-writing-detector.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"

# node.exe is a native binary: convert MSYS paths to C:/ form.
if command -v cygpath >/dev/null 2>&1; then
  ROOT="$(cygpath -m "$ROOT")"
fi
ANALYZE="$ROOT/scripts/analyze.js"
VALIDATE="$ROOT/scripts/validate-cli.js"
FIX="$ROOT/fixtures"

pass=0
fail=0

run_check() {
  local name="$1"
  shift
  if "$@"; then
    printf 'PASS  %s\n' "$name"
    pass=$((pass + 1))
  else
    printf 'FAIL  %s\n' "$name"
    fail=$((fail + 1))
  fi
}

echo "ai-writing-detector smoke (root=$ROOT)"

run_check "analyze slop sanitized + tier1 markers" node -e "
const {execFileSync}=require('child_process');
const out=execFileSync(process.execPath,['$ANALYZE','--json','$FIX/slop.md'],{encoding:'utf8'});
const r=JSON.parse(out);
if (r.interpretation!=='signals_only') process.exit(1);
if (r.document_classification) process.exit(2);
if (!r.bands || r.bands.tier1_markers<1) process.exit(3);
if (typeof r.score!=='number') process.exit(4);
if (!r.disclaimer) process.exit(5);
if (!r.source) process.exit(6);
"

run_check "analyze human low signal" node -e "
const {execFileSync}=require('child_process');
const out=execFileSync(process.execPath,['$ANALYZE','--json','$FIX/human-ops.md'],{encoding:'utf8'});
const r=JSON.parse(out);
if (r.interpretation!=='signals_only') process.exit(1);
if (r.issue_count>3) process.exit(2);
"

run_check "short input too_short warning" node -e "
const {execFileSync}=require('child_process');
const out=execFileSync(process.execPath,['$ANALYZE','--json'],{input:'Hi',encoding:'utf8'});
const r=JSON.parse(out);
if (!r.reliability||!r.reliability.too_short) process.exit(1);
if (!r.warnings||!r.warnings.length) process.exit(2);
"

run_check "raw includes engine_raw; default omits" node -e "
const {execFileSync}=require('child_process');
const def=JSON.parse(execFileSync(process.execPath,['$ANALYZE','--json','$FIX/slop.md'],{encoding:'utf8'}));
const raw=JSON.parse(execFileSync(process.execPath,['$ANALYZE','--json','--raw','$FIX/slop.md'],{encoding:'utf8'}));
if (def.engine_raw) process.exit(1);
if (def.document_classification) process.exit(2);
if (!raw.engine_raw) process.exit(3);
if (!raw.engine_raw.document_classification) process.exit(4);
"

run_check "fail-above exit 3" node -e "
const {execFileSync}=require('child_process');
try {
  execFileSync(process.execPath,['$ANALYZE','--json','--fail-above','1','$FIX/slop.md'],{encoding:'utf8'});
  process.exit(1);
} catch (e) {
  if (e.status!==3) process.exit(2);
}
"

run_check "batch multi-file schema + summary" node -e "
const {execFileSync}=require('child_process');
const out=execFileSync(process.execPath,['$ANALYZE','--json','$FIX/slop.md','$FIX/human-ops.md'],{encoding:'utf8'});
const r=JSON.parse(out);
if (r.schema!=='ai-writing-detector.analyze.batch.v1') process.exit(1);
if (!r.results || r.results.length!==2) process.exit(2);
if (r.results[0].interpretation!=='signals_only') process.exit(3);
if (!r.summary || r.summary.files!==2) process.exit(4);
if (typeof r.summary.max_score!=='number') process.exit(5);
if (!Array.isArray(r.summary.by_source) || r.summary.by_source.length!==2) process.exit(6);
"

run_check "quiet one line" node -e "
const {execFileSync}=require('child_process');
const out=execFileSync(process.execPath,['$ANALYZE','--quiet','$FIX/human-ops.md'],{encoding:'utf8'}).trim();
if (!out.startsWith('score=')) process.exit(1);
if (out.includes('\\n')) process.exit(2);
"

run_check "summary-only batch" node -e "
const {execFileSync}=require('child_process');
const out=execFileSync(process.execPath,['$ANALYZE','--json','--summary-only','$FIX/slop.md','$FIX/human-ops.md'],{encoding:'utf8'});
const r=JSON.parse(out);
if (r.results) process.exit(1);
if (!r.summary || r.summary.files!==2) process.exit(2);
"

run_check "min-severity filters listed issues" node -e "
const {execFileSync}=require('child_process');
const all=JSON.parse(execFileSync(process.execPath,['$ANALYZE','--json','$FIX/slop.md'],{encoding:'utf8'}));
const hi=JSON.parse(execFileSync(process.execPath,['$ANALYZE','--json','--min-severity','high','$FIX/slop.md'],{encoding:'utf8'}));
if (hi.issue_count>all.issue_count) process.exit(1);
if (hi.score!==all.score) process.exit(2);
if (hi.min_severity!=='high') process.exit(3);
for (const s of hi.samples||[]) {
  if (s.severity && s.severity!=='high') process.exit(4);
}
"

run_check "validate prose pass" node -e "
const {execFileSync}=require('child_process');
execFileSync(process.execPath,['$VALIDATE','$FIX/validate-before.md','$FIX/validate-after-ok.md']);
"

run_check "validate code fail" node -e "
const {execFileSync}=require('child_process');
try {
  execFileSync(process.execPath,['$VALIDATE','$FIX/validate-before.md','$FIX/validate-after-bad-code.md']);
  process.exit(1);
} catch (e) {
  if (e.status!==1) process.exit(2);
}
"

run_check "validate quiet" node -e "
const {execFileSync}=require('child_process');
const out=execFileSync(process.execPath,['$VALIDATE','--quiet','$FIX/validate-before.md','$FIX/validate-after-ok.md'],{encoding:'utf8'}).trim();
if (out!=='ok=1 errors=0 warnings=0') process.exit(1);
"

run_check "validate fail-on-warnings exit 0 when clean" node -e "
const {execFileSync}=require('child_process');
execFileSync(process.execPath,['$VALIDATE','--fail-on-warnings','$FIX/validate-before.md','$FIX/validate-after-ok.md']);
"

run_check "report module loads" node -e "require('$ROOT/scripts/report.js')"
run_check "pattern regressions" node "$ROOT/scripts/pattern-probe.js"

run_check "long document chunked and scored (#382)" node "$ROOT/scripts/longdoc-probe.js"

# Verbatim upstream engine fixtures + differential snapshot harness: proves
# the vendored engine still matches its pin on every documented behavior.
run_check "upstream engine fixtures (413)" node "$ROOT/scripts/engine-fixtures.js"

run_check "fence requires blank closing (#77)" node "$ROOT/scripts/fence-probe.js"

run_check "false concession + residual policy + input contract (#211/#204/#234)" node "$ROOT/scripts/concession-probe.js"

run_check "v3.38.0 dead/long-live + typography-as-style (#351)" node "$ROOT/scripts/v3380-probe.js"
run_check "v4.3.0 HTML list / glossary rhythm (#438)" node "$ROOT/scripts/v4380-probe.js"

run_check "tip 209815c bounded sentence-unit scan + mode exports (#413/#414/#418)" node "$ROOT/scripts/v3418-probe.js"
run_check "tip a5d6bae Unicode hyphen out-of-box + U+2028/U+2029 (#140)" node "$ROOT/scripts/vtip-probe.js"

run_check "tip 9d5a999 preservation indented-block accuracy (#422)" node "$ROOT/scripts/v3422-probe.js"

run_check "long document is not a clean zero through the CLI" node -e "
const {execFileSync}=require('child_process');
const fs=require('fs');
const os=require('os');
const path=require('path');
const p=path.join(os.tmpdir(),'aid-longdoc-smoke.md');
const para=Array(120).fill('Ordinary sentence about the pipeline and its output.').join(' ');
const slop='The dashboard serves as a robust and comprehensive hub that showcases a vibrant tapestry of synergy. ';
const parts=[];
for (let i=0;i<120;i++) parts.push((i%7===0?slop:'')+para);
fs.writeFileSync(p, parts.join('\\n\\n'), 'utf8');
const r=JSON.parse(execFileSync(process.execPath,['$ANALYZE','--json',p],{encoding:'utf8'}));
fs.unlinkSync(p);
if (r.word_count <= 10000) process.exit(1);
if (!r.long_document || r.long_document.chunks_scored < 2) process.exit(2);
if (r.long_document.declined) process.exit(3);
if (r.score === 0 && r.issue_count === 0) process.exit(4);
if (r.reliability.engine_too_long) process.exit(5);
"

run_check "v3.41.0 new detector types + gated minimizer (#505-#507)" node "$ROOT/scripts/v3410-probe.js"

run_check "tip 8a588e8 two types + destination hard-wrap + claim warnings" node "$ROOT/scripts/vtip2-probe.js"

run_check "tip 31c6a9a figure-with-letters + HTML block + role-inflation (#590/#522/#529)" node "$ROOT/scripts/vtip3-probe.js"

run_check "check-engine-pin runs" bash -c "
  set +e
  out=\$(bash '$ROOT/scripts/check-engine-pin.sh' 2>&1)
  code=\$?
  set -e
  echo \"\$out\" | grep -q 'patterns_sha='
  # 0=match or local_only, 1=drift vs optional clone — both OK for smoke
  test \"\$code\" -eq 0 -o \"\$code\" -eq 1
"

run_check "stylometry fixtures (parity, sanitizer, guardrails)" node "$ROOT/scripts/stylometry-fixtures.mjs"

echo ""
echo "passed=$pass failed=$fail"
if [[ "$fail" -gt 0 ]]; then
  exit 1
fi
exit 0
