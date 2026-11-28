// Runs the checks from the configuration and prints one verdict as the last stdout line:
//   FACTORY_GATES: level=full status=<GREEN|RED|MISCONFIGURED> passed=<n> failed=<n> failing=<names|none> skipped=<names|none> misconfigured=<names|none>
// Exit codes: 0 GREEN, 1 RED (a check ran and failed), 2 MISCONFIGURED (a required check did not run).
// Started by gates.sh; usage and the reading of a verdict are described in gates.md.

import { spawn } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { fileURLToPath } from 'node:url';

/**
 * A check starts as 'not-run' and leaves that state only by running to its end. A check that
 * cannot start, is stopped or is never reached therefore never counts as passed.
 * @typedef {{ name: string, required: boolean, command: string, result: 'passed' | 'failed' | 'not-run' }} Check
 */

const KILL_AFTER_MS = 2000;
const DEFAULT_TIMEOUT_SECONDS = 300;
const factoryDirectory = dirname(fileURLToPath(import.meta.url));
const repositoryRoot = resolve(factoryDirectory, '../..');
const configPath = resolve(process.argv[2] ?? `${factoryDirectory}/gates.conf`);

let stopRequested = false;
/** Stops the check that is running at the moment; null between checks. @type {(() => void) | null} */
let stopRunningCheck = null;

/** @returns {{ checks: Check[], timeoutSeconds: number }} */
function loadConfiguration() {
  let text;
  try {
    text = readFileSync(configPath, 'utf8');
  } catch {
    throw new Error(`cannot read configuration: ${configPath}`);
  }
  /** @type {Check[]} */
  const checks = [];
  let timeoutSeconds = DEFAULT_TIMEOUT_SECONDS;
  text.split('\n').forEach((line, index) => {
    const entry = line.trim();
    if (entry === '' || entry.startsWith('#')) {
      return;
    }
    // At most six digits, so that the value in milliseconds stays within the range of a timer.
    const timeout = /^timeout-seconds\s+([1-9]\d{0,5})$/.exec(entry);
    const check = /^([A-Za-z0-9_-]+)\s+(required|optional)\s+(\S.*)$/.exec(entry);
    if (timeout !== null) {
      timeoutSeconds = Number(timeout[1]);
    } else if (check !== null) {
      checks.push({
        name: check[1],
        required: check[2] === 'required',
        command: check[3],
        result: 'not-run'
      });
    } else {
      throw new Error(`invalid entry in ${configPath}, line ${index + 1}`);
    }
  });
  if (checks.length === 0) {
    throw new Error(`no checks in ${configPath}`);
  }
  return { checks, timeoutSeconds };
}

function signalProcessGroup(child, signal) {
  try {
    process.kill(-child.pid, signal);
    return true;
  } catch {
    // The process group has already ended.
    return false;
  }
}

// Ends the process group of a check: asks it to end, waits for the grace period at most and kills
// what is left. Waiting for 'close' alone would miss processes that write their output elsewhere.
async function endProcessGroup(child, closed) {
  const deadline = Date.now() + KILL_AFTER_MS;
  signalProcessGroup(child, 'SIGTERM');
  // Signal 0 sends nothing; it only tells whether the group still has members.
  while (signalProcessGroup(child, 0) && Date.now() < deadline) {
    await delay(50);
  }
  signalProcessGroup(child, 'SIGKILL');
  // A process that left the group could keep the pipe open and delay the verdict forever.
  const cutOff = setTimeout(() => child.stdout.destroy(), Math.max(0, deadline - Date.now()));
  await closed;
  clearTimeout(cutOff);
}

function classify(exitCode) {
  if (exitCode === 0) {
    return 'passed';
  }
  // The shell's codes for "cannot execute" and "command not found": the check did not run.
  if (exitCode === 126 || exitCode === 127) {
    return 'not-run';
  }
  return 'failed';
}

// `closed` settles after the end of the process and of everything that could still write its output.
function startCommand(command) {
  // Own process group, so that a stop reaches the sub-processes; no stdin, so that no tool can
  // wait for an answer; "exec 2>&1" keeps error output in the order in which it was written.
  const child = spawn('bash', ['-c', `exec 2>&1\n${command}`], {
    cwd: repositoryRoot,
    env: { ...process.env, CI: 'true', NG_CLI_ANALYTICS: 'false' },
    detached: true,
    stdio: ['ignore', 'pipe', 'inherit']
  });
  let shellStarted = true;
  child.on('error', (error) => {
    shellStarted = false;
    process.stdout.write(`gates: cannot start the shell for this check: ${error.message}\n`);
  });
  child.stdout.pipe(process.stdout, { end: false });
  const closed = new Promise((resolveClosed) => {
    child.on('close', (exitCode, signal) => resolveClosed({ exitCode, signal, shellStarted }));
  });
  return { child, closed };
}

/** @param {Check} check */
async function runCheck(check, timeoutSeconds) {
  process.stdout.write(`\n=== check: ${check.name} ===\n$ ${check.command}\n`);
  const { child, closed } = startCommand(check.command);
  let stopping = null;
  let timedOut = false;
  const stop = () => {
    stopping ??= endProcessGroup(child, closed);
  };
  stopRunningCheck = stop;
  const timeLimit = setTimeout(() => {
    // A stop that is already under way keeps its cause.
    if (stopping === null) {
      timedOut = true;
      stop();
    }
  }, timeoutSeconds * 1000);

  const { exitCode, signal, shellStarted } = await closed;
  clearTimeout(timeLimit);
  stopRunningCheck = null;
  await stopping;

  let outcome = exitCode === null ? `signal ${signal}` : `exit ${exitCode}`;
  if (timedOut) {
    check.result = 'failed';
    outcome = `timeout after ${timeoutSeconds} s`;
  } else if (shellStarted && !stopRequested) {
    check.result = classify(exitCode);
  }
  process.stdout.write(`\n=== ${check.name}: ${check.result} (${outcome}) ===\n`);
}

/** @param {Check[] | null} checks null when the configuration could not be used */
function judge(checks) {
  const namesOf = (selected) => selected.map((check) => check.name);
  const loaded = checks ?? [];
  const notRun = loaded.filter((check) => check.result === 'not-run');
  const passed = loaded.filter((check) => check.result === 'passed').length;
  const failing = namesOf(loaded.filter((check) => check.result === 'failed'));
  const skipped = namesOf(notRun);
  const misconfigured =
    checks === null ? ['config'] : namesOf(notRun.filter((check) => check.required));

  let status = 'GREEN';
  let exitCode = 0;
  if (failing.length > 0) {
    status = 'RED';
    exitCode = 1;
  }
  if (misconfigured.length > 0) {
    status = 'MISCONFIGURED';
    exitCode = 2;
  }
  const list = (names) => (names.length > 0 ? names.join(',') : 'none');
  const line = `FACTORY_GATES: level=full status=${status} passed=${passed} failed=${failing.length} failing=${list(failing)} skipped=${list(skipped)} misconfigured=${list(misconfigured)}`;
  return { line, exitCode };
}

// Stops the running check together with its sub-processes; no further check starts afterwards.
function requestStop() {
  stopRequested = true;
  stopRunningCheck?.();
}

for (const signal of ['SIGTERM', 'SIGINT', 'SIGHUP']) {
  process.on(signal, requestStop);
}

/** @type {Check[] | null} */
let checks = null;
try {
  const configuration = loadConfiguration();
  checks = configuration.checks;
  for (const check of checks) {
    if (stopRequested) {
      break;
    }
    await runCheck(check, configuration.timeoutSeconds);
  }
} catch (error) {
  process.stdout.write(`gates: ${error.message}\n`);
}

const verdict = judge(checks);
// The leading newline keeps the verdict on its own line when the output before it lacks one.
process.stdout.write(`\n${verdict.line}\n`);
// Not process.exit(): it could cut off output that is still queued for a pipe.
process.exitCode = verdict.exitCode;
