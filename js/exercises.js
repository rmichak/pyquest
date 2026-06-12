// Exercise rendering + grading for every exercise type.
// Each type exposes: render(container, ex) -> ctx, and check(ex, ctx) -> Promise<result>
// result: { pass: bool, feedbackHtml: string }
(function () {
  "use strict";

  // ---------- helpers ----------

  function escapeHtml(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  function normalizeOutput(s) {
    return String(s ?? "")
      .split("\n")
      .map((l) => l.replace(/\s+$/, ""))
      .join("\n")
      .replace(/\n+$/, "");
  }

  function codeBlockHtml(code) {
    return '<pre class="code-block"><code>' + escapeHtml(code) + "</code></pre>";
  }

  // Strip Pyodide-internal frames so students see a clean traceback.
  function cleanTraceback(tb) {
    if (!tb) return "";
    const lines = String(tb).split("\n");
    const idx = lines.findIndex((l) => l.includes('File "<exec>"'));
    if (idx > 0) {
      return ["Traceback (most recent call last):"].concat(lines.slice(idx)).join("\n");
    }
    return tb;
  }

  // Translate common Python errors into beginner language.
  function friendlyError(tb) {
    const last = String(tb).trim().split("\n").pop() || "";
    const m = (re) => last.match(re);
    let hint = null;
    let match;

    if (m(/^IndentationError/)) {
      hint = "Python is picky about indentation. Lines inside an <code>if</code>, loop, or function must be indented (4 spaces), and lines at the same level must line up exactly.";
    } else if (m(/unterminated string/i)) {
      hint = "A string is missing its closing quote. Every opening <code>'</code> or <code>\"</code> needs a matching closing one.";
    } else if (m(/was never closed/)) {
      hint = "You opened a bracket or parenthesis that was never closed. Count your <code>(</code> and <code>)</code>.";
    } else if (m(/expected ':'/)) {
      hint = "Python expected a colon. Lines that start a block — <code>if</code>, <code>else</code>, <code>for</code>, <code>while</code>, <code>def</code>, <code>class</code> — must end with <code>:</code>.";
    } else if (m(/cannot assign|invalid syntax\. Maybe you meant '=='/)) {
      hint = "Use <code>==</code> to <em>compare</em> values. A single <code>=</code> assigns a value to a variable.";
    } else if (m(/^SyntaxError/)) {
      hint = "Python couldn't understand a line of your code. Check for missing colons, quotes, commas, or parentheses near the line shown.";
    } else if ((match = m(/^NameError.*name '(\w+)' is not defined/))) {
      hint = "You used <code>" + escapeHtml(match[1]) + "</code> before creating it — or spelled it differently from where it was defined. Capitalization counts!";
    } else if (m(/can only concatenate str|unsupported operand type\(s\) for \+: 'int' and 'str'/)) {
      hint = "You can't glue text and numbers together with <code>+</code>. Convert the number with <code>str()</code>, or use an f-string: <code>f\"score: {points}\"</code>.";
    } else if (m(/'int' object is not subscriptable|'int' object is not iterable/)) {
      hint = "You treated a number like a list or string. Check which variable holds what.";
    } else if ((match = m(/^TypeError.*missing (\d+) required positional argument/))) {
      hint = "You called a function without giving it all the inputs (arguments) it needs.";
    } else if (m(/^TypeError/)) {
      hint = "A value is being used as the wrong type. Check whether each variable holds a number, a string, or a list — <code>print(type(x))</code> can help.";
    } else if (m(/invalid literal for int\(\)/)) {
      hint = "<code>int()</code> can only convert text that looks like a whole number. <code>int(\"abc\")</code> or <code>int(\"3.5\")</code> will fail.";
    } else if (m(/^ZeroDivisionError/)) {
      hint = "You divided by zero. Make sure the bottom of a division can never be 0.";
    } else if (m(/^IndexError/)) {
      hint = "You asked for a position that doesn't exist in the list. Remember positions start at 0, so the last item of a 3-item list is at index 2.";
    } else if ((match = m(/^KeyError: (.+)/))) {
      hint = "The key " + escapeHtml(match[1]) + " isn't in the dictionary. Use <code>my_dict.get(key)</code> for safe access, or check <code>key in my_dict</code> first.";
    } else if ((match = m(/^AttributeError.*'(\w+)' object has no attribute '(\w+)'/))) {
      hint = "A value of type <code>" + escapeHtml(match[1]) + "</code> doesn't have anything called <code>" + escapeHtml(match[2]) + "</code>. Check the spelling, and check the variable holds what you think it does.";
    } else if (m(/^ValueError/)) {
      hint = "A function received a value of the right type but an impossible value. Read the message above for which one.";
    }

    return hint;
  }

  function errorFeedbackHtml(result) {
    const tb = cleanTraceback(result.error);
    const hint = result.timedOut ? null : friendlyError(result.error);
    let html = '<div class="run-error"><pre>' + escapeHtml(tb) + "</pre></div>";
    if (hint) html += '<div class="error-translate">🧭 <strong>In plain English:</strong> ' + hint + "</div>";
    return html;
  }

  function diffFeedbackHtml(expected, actual) {
    const expLines = normalizeOutput(expected).split("\n");
    const actLines = normalizeOutput(actual).split("\n");
    const rows = [];
    const n = Math.max(expLines.length, actLines.length);
    for (let i = 0; i < n; i++) {
      const e = expLines[i] ?? "";
      const a = actLines[i] ?? "";
      const cls = e === a ? "diff-ok" : "diff-bad";
      rows.push(
        '<tr class="' + cls + '"><td>' + escapeHtml(e || "·") + "</td><td>" + escapeHtml(a !== "" || i < actLines.length ? a || "·" : "(nothing)") + "</td></tr>"
      );
    }
    return (
      '<div class="diff-wrap"><table class="diff-table"><thead><tr><th>Expected output</th><th>Your output</th></tr></thead><tbody>' +
      rows.join("") +
      "</tbody></table></div>"
    );
  }

  function runResultOk(expected, result) {
    return result.ok && normalizeOutput(result.output) === normalizeOutput(expected);
  }

  // Editor textarea with Tab=4 spaces support.
  function makeEditor(initial, rows) {
    const ta = document.createElement("textarea");
    ta.className = "py-editor";
    ta.spellcheck = false;
    ta.value = initial || "";
    ta.rows = rows || Math.max(6, (initial || "").split("\n").length + 2);
    ta.addEventListener("keydown", (e) => {
      if (e.key === "Tab") {
        e.preventDefault();
        const { selectionStart: s, selectionEnd: epos } = ta;
        ta.value = ta.value.slice(0, s) + "    " + ta.value.slice(epos);
        ta.selectionStart = ta.selectionEnd = s + 4;
      }
    });
    return ta;
  }

  function shuffled(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  const runPy = (code, opts) => window.pyRunner.run(code, opts);

  // ---------- type: predict ----------

  const predict = {
    render(container, ex) {
      container.innerHTML =
        codeBlockHtml(ex.code) +
        '<label class="answer-label">Type exactly what this code prints (one line per output line):</label>';
      const ta = makeEditor("", Math.max(2, normalizeOutput(ex.expectedOutput).split("\n").length + 1));
      ta.classList.add("predict-input");
      ta.placeholder = "your prediction…";
      container.appendChild(ta);
      return { ta };
    },
    async check(ex, ctx) {
      const guess = normalizeOutput(ctx.ta.value);
      if (guess === "") return { pass: false, feedbackHtml: '<p class="nudge">Type your prediction first!</p>' };
      const pass = guess === normalizeOutput(ex.expectedOutput);
      if (pass) {
        return { pass, feedbackHtml: '<div class="run-output"><pre>' + escapeHtml(ex.expectedOutput) + "</pre></div>" };
      }
      return { pass, feedbackHtml: '<p class="nudge">Not quite — trace through the code line by line. What is each variable\'s value when <code>print</code> runs?</p>' };
    },
  };

  // ---------- type: mcq ----------

  const mcq = {
    render(container, ex) {
      let html = ex.code ? codeBlockHtml(ex.code) : "";
      html += '<div class="mcq-options">';
      ex.options.forEach((opt, i) => {
        html +=
          '<label class="mcq-option"><input type="radio" name="mcq" value="' + i + '"><span class="mcq-text">' +
          (opt.includes("`") ? escapeHtml(opt) : escapeHtml(opt)) + "</span></label>";
      });
      html += "</div>";
      container.innerHTML = html;
      return { container };
    },
    async check(ex, ctx) {
      const sel = ctx.container.querySelector("input[name=mcq]:checked");
      if (!sel) return { pass: false, feedbackHtml: '<p class="nudge">Pick an answer first!</p>' };
      const pass = Number(sel.value) === ex.answerIndex;
      return { pass, feedbackHtml: pass ? "" : '<p class="nudge">Not that one — think it through again.</p>' };
    },
  };

  // ---------- type: parsons ----------

  const parsons = {
    render(container, ex) {
      container.innerHTML =
        '<div class="parsons-wrap">' +
        '<div class="parsons-col"><h4>🧩 Blocks</h4><div class="parsons-bank"></div></div>' +
        '<div class="parsons-col"><h4>📜 Your program (top to bottom)</h4><div class="parsons-answer"></div></div>' +
        "</div>" +
        '<p class="parsons-help">Click a block to move it across. Use ▲▼ to reorder. Watch out — some blocks may be decoys!</p>';
      const bank = container.querySelector(".parsons-bank");
      const answer = container.querySelector(".parsons-answer");

      const allLines = ex.solutionLines.concat(ex.distractors || []);
      const makeBlock = (text) => {
        const div = document.createElement("div");
        div.className = "parsons-block";
        const indent = text.match(/^ */)[0].length;
        div.dataset.line = text;
        div.style.setProperty("--indent", indent / 4);
        div.innerHTML =
          '<span class="parsons-code">' + escapeHtml(text) + "</span>" +
          '<span class="parsons-controls"><button class="pb-up" title="Move up">▲</button><button class="pb-down" title="Move down">▼</button></span>';
        div.querySelector(".parsons-code").addEventListener("click", () => {
          (div.parentElement === bank ? answer : bank).appendChild(div);
        });
        div.querySelector(".pb-up").addEventListener("click", (e) => {
          e.stopPropagation();
          if (div.previousElementSibling) div.parentElement.insertBefore(div, div.previousElementSibling);
        });
        div.querySelector(".pb-down").addEventListener("click", (e) => {
          e.stopPropagation();
          if (div.nextElementSibling) div.parentElement.insertBefore(div.nextElementSibling, div);
        });
        return div;
      };
      shuffled(allLines).forEach((line) => bank.appendChild(makeBlock(line)));
      return { bank, answer };
    },
    async check(ex, ctx) {
      const placed = Array.from(ctx.answer.querySelectorAll(".parsons-block")).map((b) => b.dataset.line);
      if (placed.length === 0) return { pass: false, feedbackHtml: '<p class="nudge">Move some blocks into the program area first!</p>' };
      const pass = placed.length === ex.solutionLines.length && placed.every((l, i) => l === ex.solutionLines[i]);
      if (pass) {
        const result = await runPy(ex.solutionLines.join("\n"), { stdinLines: ex.stdin || [] });
        return {
          pass,
          feedbackHtml: result.ok && result.output
            ? '<p>Your program runs! It prints:</p><div class="run-output"><pre>' + escapeHtml(result.output) + "</pre></div>"
            : "",
        };
      }
      let msg = "That's not quite the right program.";
      if (placed.length < ex.solutionLines.length) msg = "Your program looks too short — a needed block is still in the bank.";
      else if (placed.length > ex.solutionLines.length) msg = "Your program has too many blocks — one of them is a decoy.";
      else msg = "All the right pieces… check the order (and which block is a decoy, if any).";
      return { pass, feedbackHtml: '<p class="nudge">' + msg + "</p>" };
    },
  };

  // ---------- type: fill ----------

  const fill = {
    render(container, ex) {
      const pre = document.createElement("pre");
      pre.className = "code-block fill-block";
      const codeEl = document.createElement("code");
      let html = escapeHtml(ex.code);
      ex.blanks.forEach((blank) => {
        const marker = escapeHtml("{{" + blank.id + "}}");
        const width = Math.max(6, String(blank.answer).length + 2);
        html = html.replace(
          marker,
          '<input class="fill-input" data-blank="' + blank.id + '" size="' + width + '" placeholder="' +
            escapeHtml(blank.placeholder || "?") + '" spellcheck="false" autocomplete="off">'
        );
      });
      codeEl.innerHTML = html;
      pre.appendChild(codeEl);
      container.appendChild(pre);
      return { container };
    },
    buildCode(ex, ctx) {
      let code = ex.code;
      let empty = false;
      ex.blanks.forEach((blank) => {
        const input = ctx.container.querySelector('.fill-input[data-blank="' + blank.id + '"]');
        const val = (input.value || "").trim();
        if (val === "") empty = true;
        code = code.replace("{{" + blank.id + "}}", val);
      });
      return { code, empty };
    },
    async check(ex, ctx) {
      const { code, empty } = this.buildCode(ex, ctx);
      if (empty) return { pass: false, feedbackHtml: '<p class="nudge">Fill in every blank first!</p>' };
      const result = await runPy(code, { stdinLines: ex.stdin || [] });
      if (!result.ok) return { pass: false, feedbackHtml: errorFeedbackHtml(result) };
      const pass = runResultOk(ex.expectedOutput, result);
      return {
        pass,
        feedbackHtml: pass
          ? '<div class="run-output"><pre>' + escapeHtml(result.output) + "</pre></div>"
          : diffFeedbackHtml(ex.expectedOutput, result.output),
      };
    },
  };

  // ---------- shared stdout-graded editor (fix + code) ----------

  async function checkEditorStdout(ex, ctx) {
    const code = ctx.ta.value;
    if (!code.trim()) return { pass: false, feedbackHtml: '<p class="nudge">Write some code first!</p>' };
    const result = await runPy(code, { stdinLines: ex.stdin || [] });
    if (!result.ok) return { pass: false, feedbackHtml: errorFeedbackHtml(result) };
    const pass = runResultOk(ex.expectedOutput, result);
    return {
      pass,
      feedbackHtml: pass
        ? '<div class="run-output"><pre>' + escapeHtml(result.output) + "</pre></div>"
        : diffFeedbackHtml(ex.expectedOutput, result.output),
    };
  }

  const fix = {
    render(container, ex) {
      container.innerHTML = '<p class="fix-label">🐛 This code has a bug. Fix it so it works:</p>';
      const ta = makeEditor(ex.code);
      container.appendChild(ta);
      return { ta };
    },
    check: (ex, ctx) => checkEditorStdout(ex, ctx),
  };

  // ---------- type: code (write from scratch / boss) ----------

  const TEST_MARKER = "__PYQUEST_TESTS__";

  function buildTestHarness(ex) {
    const lines = [
      "",
      "# ---- PyQuest test harness ----",
      "import json as __json",
      "__results = []",
    ];
    if (ex.testSetup) lines.push(ex.testSetup);
    for (const t of ex.tests) {
      lines.push(
        "try:",
        "    __exp = (" + t.expected + ")",
        "    __got = (" + t.expr + ")",
        "    __results.append({'expr': " + JSON.stringify(t.expr) + ", 'expected': repr(__exp), 'got': repr(__got), 'ok': __got == __exp, 'err': ''})",
        "except Exception as __e:",
        "    __results.append({'expr': " + JSON.stringify(t.expr) + ", 'expected': repr(" + t.expected + ") if True else '', 'got': '', 'ok': False, 'err': type(__e).__name__ + ': ' + str(__e)})"
      );
    }
    lines.push("print(" + JSON.stringify("\n" + TEST_MARKER) + " + __json.dumps(__results))");
    return lines.join("\n");
  }

  function testResultsHtml(results) {
    const rows = results.map((r) => {
      const status = r.ok ? '<span class="test-pass">✔</span>' : '<span class="test-fail">✘</span>';
      const detail = r.ok
        ? "→ " + escapeHtml(r.got)
        : r.err
          ? '<span class="test-err">' + escapeHtml(r.err) + "</span>"
          : "expected <code>" + escapeHtml(r.expected) + "</code>, got <code>" + escapeHtml(r.got) + "</code>";
      return "<tr><td>" + status + "</td><td><code>" + escapeHtml(r.expr) + "</code></td><td>" + detail + "</td></tr>";
    });
    return '<table class="test-table"><tbody>' + rows.join("") + "</tbody></table>";
  }

  const codeEx = {
    render(container, ex) {
      const ta = makeEditor(ex.starter || "");
      container.appendChild(ta);
      if (ex.tests) {
        const preview = document.createElement("div");
        preview.className = "tests-preview";
        preview.innerHTML =
          "<h4>Your code must pass these checks:</h4><ul>" +
          ex.tests.map((t) => "<li><code>" + escapeHtml(t.expr) + "</code> → <code>" + escapeHtml(t.expected) + "</code></li>").join("") +
          "</ul>";
        container.appendChild(preview);
      }
      return { ta };
    },
    async check(ex, ctx) {
      if (!ex.tests) return checkEditorStdout(ex, ctx);
      const code = ctx.ta.value;
      if (!code.trim()) return { pass: false, feedbackHtml: '<p class="nudge">Write some code first!</p>' };
      const full = code + "\n" + buildTestHarness(ex);
      const result = await runPy(full, { stdinLines: ex.stdin || [] });
      if (!result.ok) return { pass: false, feedbackHtml: errorFeedbackHtml(result) };

      const idx = result.output.lastIndexOf(TEST_MARKER);
      if (idx === -1) return { pass: false, feedbackHtml: '<p class="nudge">Hmm, the tests couldn\'t run. Does your code define what the task asks for?</p>' };
      const studentOut = result.output.slice(0, idx).replace(/\n$/, "");
      let results;
      try { results = JSON.parse(result.output.slice(idx + TEST_MARKER.length)); }
      catch (_) { return { pass: false, feedbackHtml: '<p class="nudge">The tests couldn\'t be read — try again.</p>' }; }

      const pass = results.every((r) => r.ok);
      let html = "";
      if (studentOut.trim()) html += '<div class="run-output"><pre>' + escapeHtml(studentOut) + "</pre></div>";
      html += testResultsHtml(results);
      return { pass, feedbackHtml: html };
    },
  };

  window.ExerciseTypes = { predict, mcq, parsons, fill, fix, code: codeEx };
  window.ExerciseUtil = { escapeHtml, normalizeOutput, codeBlockHtml, friendlyError, cleanTraceback, errorFeedbackHtml, makeEditor, runPy };

  // Human labels + icons for the ladder UI.
  window.EXERCISE_META = {
    predict: { icon: "🔮", label: "Predict the Output" },
    mcq: { icon: "❓", label: "Quick Check" },
    parsons: { icon: "🧩", label: "Code Blocks" },
    fill: { icon: "✏️", label: "Fill the Blanks" },
    fix: { icon: "🐛", label: "Fix the Bug" },
    code: { icon: "⌨️", label: "Write the Code" },
  };
})();
