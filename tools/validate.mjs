#!/usr/bin/env node
// PyQuest content validator.
// - Loads every data/stages/*.js file in a sandbox
// - Checks the schema (ids, hints, ladder composition, quiz shape)
// - Executes every Python snippet with the system python3 and verifies
//   expectedOutput / solutions / tests are actually correct.
// Usage: node tools/validate.mjs [stage01 stage02 ...]

import { readFileSync, readdirSync, writeFileSync, mkdtempSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const stagesDir = join(root, "data", "stages");
const only = process.argv.slice(2);

let errors = 0;
let warnings = 0;
const fail = (where, msg) => { errors++; console.error(`  ✘ ${where}: ${msg}`); };
const warn = (where, msg) => { warnings++; console.warn(`  ⚠ ${where}: ${msg}`); };

const tmp = mkdtempSync(join(tmpdir(), "pyquest-"));
process.on("exit", () => rmSync(tmp, { recursive: true, force: true }));

function runPython(code, stdinLines = []) {
  const file = join(tmp, "snippet.py");
  writeFileSync(file, code);
  const res = spawnSync("python3", [file], {
    input: stdinLines.join("\n") + (stdinLines.length ? "\n" : ""),
    encoding: "utf8",
    timeout: 5000,
    cwd: tmp, // file-writing exercises must not litter the project root
  });
  return {
    ok: res.status === 0 && !res.error,
    output: res.stdout ?? "",
    stderr: res.stderr ?? "",
    timedOut: res.error?.code === "ETIMEDOUT",
  };
}

const normalize = (s) =>
  String(s ?? "").split("\n").map((l) => l.replace(/\s+$/, "")).join("\n").replace(/\n+$/, "");

function expectOutput(where, code, stdin, expected) {
  const res = runPython(code, stdin || []);
  if (!res.ok) {
    fail(where, `code failed to run: ${res.timedOut ? "TIMEOUT" : res.stderr.trim().split("\n").pop()}`);
    return false;
  }
  if (normalize(res.output) !== normalize(expected)) {
    fail(where, `output mismatch.\n      expected: ${JSON.stringify(normalize(expected))}\n      got:      ${JSON.stringify(normalize(res.output))}`);
    return false;
  }
  return true;
}

// Mirror of buildTestHarness in js/exercises.js
function buildHarness(ex) {
  const lines = ["", "__results = []"];
  if (ex.testSetup) lines.push(ex.testSetup);
  for (const t of ex.tests) {
    lines.push(
      "try:",
      `    __exp = (${t.expected})`,
      `    __got = (${t.expr})`,
      `    __results.append((${JSON.stringify(t.expr)}, __got == __exp, repr(__exp), repr(__got)))`,
      "except Exception as __e:",
      `    __results.append((${JSON.stringify(t.expr)}, False, 'expected', type(__e).__name__ + ': ' + str(__e)))`
    );
  }
  lines.push(
    "for __expr, __ok, __exp_r, __got_r in __results:",
    "    if not __ok:",
    "        print('TESTFAIL::' + __expr + ' :: expected ' + __exp_r + ' got ' + __got_r)",
    "print('TESTS_DONE')"
  );
  return lines.join("\n");
}

function loadStageFile(path) {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(readFileSync(path, "utf8"), sandbox, { filename: path });
  const stages = sandbox.window.PYQUEST_STAGES || [];
  if (stages.length !== 1) throw new Error(`expected exactly 1 stage pushed, got ${stages.length}`);
  return stages[0];
}

const VALID_TYPES = ["predict", "mcq", "parsons", "fill", "fix", "code"];
const seenIds = new Set();

function validateStage(stage, fname) {
  const w = (s) => `${fname} ${s}`;

  for (const field of ["id", "number", "title", "topic", "icon", "lesson", "exercises", "quiz"]) {
    if (stage[field] === undefined) fail(w("stage"), `missing field "${field}"`);
  }
  if (!/^stage\d{2}$/.test(stage.id || "")) fail(w("stage"), `bad id "${stage.id}"`);

  // lesson
  const pages = stage.lesson?.pages || [];
  if (pages.length < 2) warn(w("lesson"), `only ${pages.length} lesson pages (expected 3-5)`);
  pages.forEach((pg, i) => {
    if (!pg.title || !pg.html) fail(w(`lesson p${i + 1}`), "missing title/html");
    if (pg.code) {
      const res = runPython(pg.code, pg.stdin || []);
      if (!res.ok) fail(w(`lesson p${i + 1}`), `demo code fails: ${res.timedOut ? "TIMEOUT" : res.stderr.trim().split("\n").pop()}`);
    }
  });

  // exercises
  const exs = stage.exercises || [];
  if (exs.length < 6 || exs.length > 10) warn(w("exercises"), `${exs.length} exercises (expected 7-9)`);
  const counts = {};
  exs.forEach((ex, i) => {
    const id = ex.id || `#${i}`;
    const wx = (s) => `${fname} ${id}${s ? " " + s : ""}`;
    counts[ex.type] = (counts[ex.type] || 0) + 1;

    if (!ex.id) fail(wx(), "missing id");
    else if (seenIds.has(ex.id)) fail(wx(), "duplicate exercise id");
    seenIds.add(ex.id);
    if (!VALID_TYPES.includes(ex.type)) { fail(wx(), `unknown type "${ex.type}"`); return; }
    if (!ex.title || !ex.prompt) fail(wx(), "missing title/prompt");
    if (!Array.isArray(ex.hints) || ex.hints.length !== 3) fail(wx(), `hints must be exactly 3 (got ${ex.hints?.length})`);
    if (!ex.explain) warn(wx(), "missing explain");

    switch (ex.type) {
      case "predict":
        if (ex.expectedOutput === undefined) { fail(wx(), "missing expectedOutput"); break; }
        expectOutput(wx(), ex.code, ex.stdin, ex.expectedOutput);
        break;

      case "mcq":
        if (!Array.isArray(ex.options) || ex.options.length < 2) fail(wx(), "needs >= 2 options");
        else if (!(ex.answerIndex >= 0 && ex.answerIndex < ex.options.length)) fail(wx(), "answerIndex out of range");
        break;

      case "parsons": {
        const sol = ex.solutionLines || [];
        if (sol.length < 2) fail(wx(), "solutionLines too short");
        if (new Set(sol).size !== sol.length) fail(wx(), "duplicate lines in solutionLines (order check needs unique lines)");
        for (const d of ex.distractors || []) {
          if (sol.includes(d)) fail(wx(), `distractor identical to a solution line: ${d}`);
        }
        if (ex.stdin?.length) fail(wx(), "parsons must not use input()");
        if (sol.join("\n").includes("input(")) fail(wx(), "parsons must not use input()");
        expectOutput(wx(), sol.join("\n"), [], ex.expectedOutput);
        break;
      }

      case "fill": {
        let code = ex.code || "";
        for (const b of ex.blanks || []) {
          const marker = `{{${b.id}}}`;
          const n = code.split(marker).length - 1;
          if (n !== 1) fail(wx(), `marker ${marker} appears ${n} times (must be exactly 1)`);
          code = code.replace(marker, b.answer);
        }
        if (/\{\{\d+\}\}/.test(code)) fail(wx(), "unreplaced {{N}} marker remains — blank ids don't match code");
        expectOutput(wx(), code, ex.stdin, ex.expectedOutput);
        break;
      }

      case "fix": {
        if (!ex.solution) { fail(wx(), "missing solution"); break; }
        expectOutput(wx("solution"), ex.solution, ex.stdin, ex.expectedOutput);
        const buggy = runPython(ex.code, ex.stdin || []);
        if (buggy.ok && normalize(buggy.output) === normalize(ex.expectedOutput)) {
          fail(wx(), "buggy code already produces the expected output — there's no bug!");
        }
        break;
      }

      case "code": {
        if (!ex.solution) { fail(wx(), "missing solution"); break; }
        if (ex.tests) {
          if (!Array.isArray(ex.tests) || ex.tests.length < 2) warn(wx(), "fewer than 2 tests");
          const res = runPython(ex.solution + "\n" + buildHarness(ex), ex.stdin || []);
          if (!res.ok) fail(wx("tests"), `solution+tests failed to run: ${res.stderr.trim().split("\n").pop()}`);
          else {
            const fails = res.output.split("\n").filter((l) => l.startsWith("TESTFAIL::"));
            if (!res.output.includes("TESTS_DONE")) fail(wx("tests"), "harness never completed");
            fails.forEach((f) => fail(wx("tests"), f.replace("TESTFAIL::", "solution fails test: ")));
          }
        } else if (ex.expectedOutput !== undefined) {
          expectOutput(wx("solution"), ex.solution, ex.stdin, ex.expectedOutput);
        } else {
          fail(wx(), "code exercise needs tests or expectedOutput");
        }
        break;
      }
    }
  });

  if (!exs.some((e) => e.boss)) fail(w("exercises"), "no boss exercise");
  if (exs.length && !exs[exs.length - 1].boss) warn(w("exercises"), "boss is not the last exercise");
  for (const t of ["predict", "parsons", "fill", "fix"]) {
    if (!counts[t]) warn(w("exercises"), `no "${t}" exercise — ladder incomplete`);
  }

  // quiz
  const qs = stage.quiz?.questions || [];
  if (qs.length !== 5) warn(w("quiz"), `${qs.length} questions (expected 5)`);
  qs.forEach((q, i) => {
    if (!q.prompt || !Array.isArray(q.options)) fail(w(`quiz q${i + 1}`), "missing prompt/options");
    else if (!(q.answerIndex >= 0 && q.answerIndex < q.options.length)) fail(w(`quiz q${i + 1}`), "answerIndex out of range");
    if (!q.explain) warn(w(`quiz q${i + 1}`), "missing explain");
  });
}

// ---- main ----
const files = readdirSync(stagesDir)
  .filter((f) => f.endsWith(".js"))
  .filter((f) => only.length === 0 || only.some((o) => f.includes(o)))
  .sort();

if (files.length === 0) {
  console.error("No stage files found.");
  process.exit(1);
}

for (const f of files) {
  console.log(`\n— ${f}`);
  try {
    const stage = loadStageFile(join(stagesDir, f));
    validateStage(stage, f);
    console.log(`  (${stage.exercises?.length ?? 0} exercises, ${stage.lesson?.pages?.length ?? 0} lesson pages, ${stage.quiz?.questions?.length ?? 0} quiz questions)`);
  } catch (e) {
    fail(f, `failed to load: ${e.message}`);
  }
}

console.log(`\n${errors} error(s), ${warnings} warning(s) across ${files.length} stage file(s).`);
process.exit(errors ? 1 : 0);
