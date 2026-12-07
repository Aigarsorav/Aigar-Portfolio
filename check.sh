#!/bin/bash
# Runs every check: type check, production build and the Playwright e2e tests.
# Prints one summary line per step and exits non-zero if anything fails.
set -u
cd "$(dirname "$0")"
FAIL=0
LOG="$(mktemp -t portfolio-check)"
trap 'rm -f "$LOG"' EXIT

step() {  # name, command...
  local name="$1"; shift
  if "$@" >"$LOG" 2>&1; then echo "$name: ok"; else echo "$name: FAILED"; tail -30 "$LOG"; FAIL=1; fi
}

step "type check" pnpm check
step "build" pnpm build

if [ $FAIL -eq 0 ]; then
  [ -d tests/e2e/node_modules ] || (cd tests/e2e && npm ci --silent --no-audit --no-fund && npx playwright install chromium) >/dev/null 2>&1
  (cd tests/e2e && npx --no-install playwright test --reporter=line) >"$LOG" 2>&1
  rc=$?
  passed=$(grep -Eo '[0-9]+ passed' "$LOG" | tail -1 | grep -Eo '[0-9]+' || echo 0)
  failed=$(grep -Eo '[0-9]+ failed' "$LOG" | tail -1 | grep -Eo '[0-9]+' || echo 0)
  echo "e2e tests: $passed passed, $failed failed"
  [ $rc -ne 0 ] && { FAIL=1; grep -E '✘|Error:|expect' "$LOG" | head -30; }
fi

[ $FAIL -eq 0 ] && echo "check: PASSED" || echo "check: FAILED"
exit $FAIL
