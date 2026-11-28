// Self-test of the gate: runs gates.sh against fixture configurations and asserts the exit code,
// the last stdout line and that the verdict appears exactly once.
// Usage: node --test .github/factory/gates.test.mjs

import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { describe, test } from 'node:test';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

const factoryDirectory = dirname(fileURLToPath(import.meta.url));
const gatesScript = join(factoryDirectory, 'gates.sh');
const bash = execFileSync('bash', ['-c', 'command -v bash'], { encoding: 'utf8' }).trim();
const emptyPath = { PATH: '/nonexistent' };

const CONFIG_VERDICT =
  'FACTORY_GATES: level=full status=MISCONFIGURED passed=0 failed=0 failing=none skipped=none misconfigured=config';

function temporaryDirectory(t) {
  const directory = mkdtempSync(join(tmpdir(), 'gates-test-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  return directory;
}

function startProcess(command, args, options = {}) {
  const child = spawn(command, args, {
    env: options.env ?? process.env,
    stdio: [options.stdin ?? 'ignore', 'pipe', 'pipe'],
    timeout: 20_000
  });
  let stdout = '';
  let stderr = '';
  child.stdout.on('data', (chunk) => (stdout += chunk));
  child.stderr.on('data', (chunk) => (stderr += chunk));
  const finished = new Promise((done) => {
    child.on('close', (exitCode) => {
      // Exactly one final newline is removed, so an empty last line stays visible.
      const lines = stdout.replace(/\n$/, '').split('\n');
      const verdictCount = lines.filter((line) => line.includes('FACTORY_GATES:')).length;
      done({ exitCode, stderr, lines, lastLine: lines.at(-1), verdictCount });
    });
  });
  return { child, finished };
}

function startGate(directory, configText, options) {
  const config = join(directory, 'gates.conf');
  writeFileSync(config, configText);
  return startProcess(bash, [gatesScript, config], options);
}

function runGate(directory, configText, options) {
  return startGate(directory, configText, options).finished;
}

async function waitForFile(path) {
  for (let attempt = 0; attempt < 250 && !existsSync(path); attempt++) {
    await delay(20);
  }
  assert.ok(existsSync(path), `${path} was never created`);
}

// The fixture must create the file "started" as soon as its check is running.
async function terminateRunningGate(directory, configText) {
  const gate = startGate(directory, configText);
  await waitForFile(join(directory, 'started'));
  gate.child.kill('SIGTERM');
  return gate.finished;
}

function assertVerdict(result, exitCode, line) {
  assert.equal(result.lastLine, line);
  assert.equal(result.verdictCount, 1);
  assert.equal(result.exitCode, exitCode);
  assert.equal(result.stderr, '');
}

// Each test spells out its fixture and its expected verdict; that repetition is intended.
describe('gate', { concurrency: true }, () => {
  test('T2-AC-01: all checks pass', async (t) => {
    const result = await runGate(
      temporaryDirectory(t),
      'lint  required true\ntest  required true\nbuild required true\n'
    );
    assertVerdict(
      result,
      0,
      'FACTORY_GATES: level=full status=GREEN passed=3 failed=0 failing=none skipped=none misconfigured=none'
    );
  });

  test('T2-AC-02: one check fails, the others still run and count', async (t) => {
    const result = await runGate(
      temporaryDirectory(t),
      'lint  required true\ntest  required false\nbuild required true\n'
    );
    assertVerdict(
      result,
      1,
      'FACTORY_GATES: level=full status=RED passed=2 failed=1 failing=test skipped=none misconfigured=none'
    );
  });

  test('T2-AC-03: a required check that cannot start is misconfigured', async (t) => {
    const result = await runGate(
      temporaryDirectory(t),
      'lint  required true\ntest  required factory-gates-no-such-command\nbuild required true\n'
    );
    assertVerdict(
      result,
      2,
      'FACTORY_GATES: level=full status=MISCONFIGURED passed=2 failed=0 failing=none skipped=test misconfigured=test'
    );
  });

  test('MISCONFIGURED takes precedence over RED', async (t) => {
    const result = await runGate(
      temporaryDirectory(t),
      'lint  required false\ntest  required factory-gates-no-such-command\nbuild required true\n'
    );
    assertVerdict(
      result,
      2,
      'FACTORY_GATES: level=full status=MISCONFIGURED passed=1 failed=1 failing=lint skipped=test misconfigured=test'
    );
  });

  test('an optional check that cannot start is only skipped', async (t) => {
    const result = await runGate(
      temporaryDirectory(t),
      'lint  required true\naudit optional factory-gates-no-such-command\n'
    );
    assertVerdict(
      result,
      0,
      'FACTORY_GATES: level=full status=GREEN passed=1 failed=0 failing=none skipped=audit misconfigured=none'
    );
  });

  test('an optional check that fails turns the verdict red', async (t) => {
    const result = await runGate(
      temporaryDirectory(t),
      'lint  required true\naudit optional false\n'
    );
    assertVerdict(
      result,
      1,
      'FACTORY_GATES: level=full status=RED passed=1 failed=1 failing=audit skipped=none misconfigured=none'
    );
  });

  test('T2-AC-04: output without a final newline keeps the verdict on its own line', async (t) => {
    const result = await runGate(temporaryDirectory(t), 'lint required printf no-newline\n');
    assertVerdict(
      result,
      0,
      'FACTORY_GATES: level=full status=GREEN passed=1 failed=0 failing=none skipped=none misconfigured=none'
    );
  });

  test('the error output of a check is part of stdout, in the order it was written', async (t) => {
    const result = await runGate(
      temporaryDirectory(t),
      'lint required echo first; echo error-detail >&2; echo last; false\n'
    );
    assertVerdict(
      result,
      1,
      'FACTORY_GATES: level=full status=RED passed=0 failed=1 failing=lint skipped=none misconfigured=none'
    );
    const start = result.lines.indexOf('first');
    assert.deepEqual(result.lines.slice(start, start + 3), ['first', 'error-detail', 'last']);
  });

  test('a missing configuration is misconfigured and names the reason', async (t) => {
    const config = join(temporaryDirectory(t), 'missing.conf');
    const result = await startProcess(bash, [gatesScript, config]).finished;
    assertVerdict(result, 2, CONFIG_VERDICT);
    assert.ok(result.lines.includes(`gates: cannot read configuration: ${config}`));
  });

  test('an invalid entry runs no check at all', async (t) => {
    const directory = temporaryDirectory(t);
    const result = await runGate(
      directory,
      `lint required touch '${directory}/ran'\ntest maybe    true\n`
    );
    assertVerdict(result, 2, CONFIG_VERDICT);
    assert.equal(existsSync(join(directory, 'ran')), false);
  });

  test('a configuration without checks is never green', async (t) => {
    const result = await runGate(temporaryDirectory(t), '# no checks\n');
    assertVerdict(result, 2, CONFIG_VERDICT);
  });

  test('without node the starter reports a misconfiguration', async () => {
    const result = await startProcess(bash, [gatesScript], { env: emptyPath }).finished;
    assertVerdict(
      result,
      2,
      'FACTORY_GATES: level=full status=MISCONFIGURED passed=0 failed=0 failing=none skipped=none misconfigured=node'
    );
  });

  test('a check whose shell cannot be started did not run', async (t) => {
    const config = join(temporaryDirectory(t), 'gates.conf');
    writeFileSync(config, 'lint required true\n');
    const gatesModule = join(factoryDirectory, 'gates.mjs');
    const result = await startProcess(process.execPath, [gatesModule, config], { env: emptyPath })
      .finished;
    assertVerdict(
      result,
      2,
      'FACTORY_GATES: level=full status=MISCONFIGURED passed=0 failed=0 failing=none skipped=lint misconfigured=lint'
    );
  });

  test('T2-AC-06: checks do not read the stdin of the caller', async (t) => {
    // The stdin pipe of the gate is never closed; a check reading it would never end.
    const result = await runGate(temporaryDirectory(t), 'lint required cat\n', { stdin: 'pipe' });
    assertVerdict(
      result,
      0,
      'FACTORY_GATES: level=full status=GREEN passed=1 failed=0 failing=none skipped=none misconfigured=none'
    );
  });

  test('T2-AC-04: a terminated run reports the unfinished checks', async (t) => {
    const directory = temporaryDirectory(t);
    const result = await terminateRunningGate(
      directory,
      `lint  required true\nslow  required touch '${directory}/started'; sleep 30\nbuild required true\n`
    );
    assertVerdict(
      result,
      2,
      'FACTORY_GATES: level=full status=MISCONFIGURED passed=1 failed=0 failing=none skipped=slow,build misconfigured=slow,build'
    );
  });

  test('a terminated run stops the sub-processes of its check', async (t) => {
    const directory = temporaryDirectory(t);
    const result = await terminateRunningGate(
      directory,
      `slow required touch '${directory}/started'; (sleep 1; touch '${directory}/survived') & wait\n`
    );
    assert.equal(result.exitCode, 2);
    await delay(1500);
    assert.equal(existsSync(join(directory, 'survived')), false);
  });

  test('T2-AC-04: output written after the termination still precedes the verdict', async (t) => {
    const directory = temporaryDirectory(t);
    const result = await terminateRunningGate(
      directory,
      `slow required trap '' TERM; touch '${directory}/started'; sleep 1; echo late-check-output\n`
    );
    assertVerdict(
      result,
      2,
      'FACTORY_GATES: level=full status=MISCONFIGURED passed=0 failed=0 failing=none skipped=slow misconfigured=slow'
    );
    assert.ok(result.lines.includes('late-check-output'));
  });

  test('a terminated run kills sub-processes that ignore it and write elsewhere', async (t) => {
    const directory = temporaryDirectory(t);
    const survivor = `(trap '' TERM; sleep 3; touch '${directory}/survived') > /dev/null 2>&1 &`;
    const result = await terminateRunningGate(
      directory,
      `slow required ${survivor} touch '${directory}/started'; wait\n`
    );
    assert.equal(result.exitCode, 2);
    await delay(2000);
    assert.equal(existsSync(join(directory, 'survived')), false);
  });

  test('a check that exceeds the time limit is stopped and counts as failed', async (t) => {
    const result = await runGate(
      temporaryDirectory(t),
      'timeout-seconds 1\nlint  required true\nslow  required sleep 30\nbuild required true\n'
    );
    assertVerdict(
      result,
      1,
      'FACTORY_GATES: level=full status=RED passed=2 failed=1 failing=slow skipped=none misconfigured=none'
    );
    assert.ok(result.lines.includes('=== slow: failed (timeout after 1 s) ==='));
  });

  test('a terminated run is not reported as a timeout when the limit passes meanwhile', async (t) => {
    const directory = temporaryDirectory(t);
    const result = await terminateRunningGate(
      directory,
      `timeout-seconds 1\nslow required trap '' TERM; touch '${directory}/started'; sleep 30\n`
    );
    assertVerdict(
      result,
      2,
      'FACTORY_GATES: level=full status=MISCONFIGURED passed=0 failed=0 failing=none skipped=slow misconfigured=slow'
    );
  });

  test('a time limit that is not a positive number is a configuration error', async (t) => {
    const result = await runGate(temporaryDirectory(t), 'timeout-seconds 0\nlint required true\n');
    assertVerdict(result, 2, CONFIG_VERDICT);
  });

  test('a check that ignores the termination is killed', { timeout: 15_000 }, async (t) => {
    const directory = temporaryDirectory(t);
    const result = await terminateRunningGate(
      directory,
      `slow required trap '' TERM; touch '${directory}/started'; sleep 30\n`
    );
    assertVerdict(
      result,
      2,
      'FACTORY_GATES: level=full status=MISCONFIGURED passed=0 failed=0 failing=none skipped=slow misconfigured=slow'
    );
  });
});
