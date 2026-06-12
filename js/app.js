// App shell: world map, stage screen, exercise player, quiz sprint, badges, toasts, confetti.
(function () {
  "use strict";

  const U = window.ExerciseUtil;
  const view = document.getElementById("view");

  // ---------- top bar ----------

  function refreshTopbar() {
    const lp = Game.levelProgress();
    document.getElementById("xp-level").textContent = "Lv " + lp.level;
    document.getElementById("xp-num").textContent = Game.state.xp + " XP";
    document.getElementById("xp-fill").style.width = Math.min(100, (lp.into / lp.needed) * 100) + "%";
    document.getElementById("streak-count").textContent = Game.state.streak.count;
    document.getElementById("badge-count").textContent = Game.state.badges.length;
  }

  // ---------- toasts ----------

  function toast(html, cls) {
    const el = document.createElement("div");
    el.className = "toast " + (cls || "");
    el.innerHTML = html;
    document.getElementById("toast-zone").appendChild(el);
    setTimeout(() => el.classList.add("show"), 30);
    setTimeout(() => { el.classList.remove("show"); setTimeout(() => el.remove(), 400); }, 3200);
  }

  function announceBadges(badges) {
    badges.forEach((b, i) =>
      setTimeout(() => toast('<span class="toast-icon">' + b.icon + "</span> <strong>Badge earned: " + b.name + "</strong><br><small>" + b.desc + "</small>", "toast-badge"), 600 * (i + 1))
    );
  }

  // ---------- confetti ----------

  const confettiCanvas = document.getElementById("confetti-canvas");
  function confetti() {
    const ctx = confettiCanvas.getContext("2d");
    confettiCanvas.width = innerWidth;
    confettiCanvas.height = innerHeight;
    const colors = ["#22d3ee", "#a78bfa", "#fbbf24", "#34d399", "#f472b6"];
    const parts = Array.from({ length: 140 }, () => ({
      x: Math.random() * innerWidth,
      y: -20 - Math.random() * innerHeight * 0.5,
      r: 4 + Math.random() * 6,
      c: colors[Math.floor(Math.random() * colors.length)],
      vy: 2 + Math.random() * 3,
      vx: -1.5 + Math.random() * 3,
      rot: Math.random() * Math.PI,
      vr: -0.1 + Math.random() * 0.2,
    }));
    let frames = 0;
    (function tick() {
      ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
      parts.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot);
        ctx.fillStyle = p.c; ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.6);
        ctx.restore();
      });
      if (++frames < 220) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    })();
  }

  // ---------- modal ----------

  function modal(html, opts = {}) {
    const zone = document.getElementById("modal-zone");
    zone.innerHTML =
      '<div class="modal-backdrop"><div class="modal ' + (opts.cls || "") + '">' +
      (opts.noClose ? "" : '<button class="modal-close" title="Close">✕</button>') +
      html + "</div></div>";
    const close = () => (zone.innerHTML = "");
    zone.querySelector(".modal-backdrop").addEventListener("click", (e) => {
      if (e.target.classList.contains("modal-backdrop") && !opts.noClose) close();
    });
    const x = zone.querySelector(".modal-close");
    if (x) x.addEventListener("click", close);
    return { close, el: zone.querySelector(".modal") };
  }

  // ---------- world map ----------

  function renderMap() {
    refreshTopbar();
    const stages = Game.stages();
    let html = '<div class="map-view"><h1 class="map-title">Choose your realm</h1><p class="map-sub">Master each realm to unlock the next. Earn ⭐ by solving on the first try without hints.</p><div class="map-path">';
    stages.forEach((stage) => {
      const unlocked = Game.isStageUnlocked(stage);
      const complete = Game.isStageComplete(stage);
      const p = Game.stageProgress(stage);
      const st = Game.stageStars(stage);
      html +=
        '<div class="map-node ' + (unlocked ? "unlocked" : "locked") + (complete ? " complete" : "") + '" data-stage="' + stage.id + '">' +
        '<div class="map-icon">' + (unlocked ? stage.icon : "🔒") + "</div>" +
        '<div class="map-info"><div class="map-stage-num">Stage ' + stage.number + "</div>" +
        '<div class="map-stage-title">' + stage.title + "</div>" +
        '<div class="map-stage-topic">' + stage.topic + "</div>" +
        (unlocked
          ? '<div class="map-progress"><span>' + p.done + "/" + p.total + " quests</span><span>⭐ " + st.stars + "/" + st.max + "</span></div>"
          : '<div class="map-progress">Complete Stage ' + (stage.number - 1) + " to unlock</div>") +
        "</div>" + (complete ? '<div class="map-done">✔</div>' : "") +
        "</div>";
    });
    html += "</div></div>";
    view.innerHTML = html;
    view.querySelectorAll(".map-node.unlocked").forEach((node) =>
      node.addEventListener("click", () => renderStage(node.dataset.stage))
    );
  }

  // ---------- stage screen ----------

  function renderStage(stageId) {
    refreshTopbar();
    const stage = Game.stageById(stageId);
    const quizRec = Game.state.quizDone[stage.id];
    let html =
      '<div class="stage-view">' +
      '<button class="back-btn" id="back-map">← Map</button>' +
      '<div class="stage-head"><div class="stage-big-icon">' + stage.icon + "</div>" +
      "<div><h1>Stage " + stage.number + ": " + stage.title + "</h1>" +
      '<p class="stage-topic">' + stage.topic + " — " + (stage.tagline || "") + "</p></div></div>" +
      '<div class="stage-cards">' +
      '<div class="stage-card lesson-card" id="open-lesson"><span class="card-icon">📖</span><div><h3>Field Guide</h3><p>Learn the ideas with runnable examples. Start here!</p></div></div>';

    stage.exercises.forEach((ex, i) => {
      const meta = window.EXERCISE_META[ex.type];
      const rec = Game.state.completed[ex.id];
      const stars = rec ? "⭐".repeat(rec.stars) + "☆".repeat(3 - rec.stars) : "☆☆☆";
      html +=
        '<div class="stage-card ex-card ' + (rec ? "done" : "") + (ex.boss ? " boss" : "") + '" data-ex="' + i + '">' +
        '<span class="card-icon">' + (ex.boss ? "👹" : meta.icon) + "</span>" +
        "<div><h3>" + (ex.boss ? "BOSS: " : "") + U.escapeHtml(ex.title) + "</h3>" +
        '<p class="ex-type-label">' + (ex.boss ? "Boss Battle" : meta.label) + "</p></div>" +
        '<span class="ex-stars">' + stars + "</span></div>";
    });

    if (stage.quiz && stage.quiz.questions.length) {
      html +=
        '<div class="stage-card quiz-card" id="open-quiz"><span class="card-icon">⏱️</span>' +
        "<div><h3>Quiz Sprint</h3><p>5 rapid questions — beat the clock for bonus XP. Optional, just for glory!</p></div>" +
        (quizRec ? '<span class="ex-stars">' + quizRec.score + "/" + quizRec.total + "</span>" : "") +
        "</div>";
    }
    html += "</div></div>";
    view.innerHTML = html;

    document.getElementById("back-map").addEventListener("click", renderMap);
    document.getElementById("open-lesson").addEventListener("click", () => openLesson(stage));
    view.querySelectorAll(".ex-card").forEach((card) =>
      card.addEventListener("click", () => renderExercise(stage, Number(card.dataset.ex)))
    );
    const quizBtn = document.getElementById("open-quiz");
    if (quizBtn) quizBtn.addEventListener("click", () => renderQuiz(stage));
  }

  // ---------- lesson ----------

  function openLesson(stage) {
    let page = 0;
    const m = modal('<div class="lesson-body"></div>', { cls: "lesson-modal" });

    function renderPage() {
      const pg = stage.lesson.pages[page];
      const body = m.el.querySelector(".lesson-body");
      body.innerHTML =
        '<h2 class="lesson-title">' + stage.icon + " " + U.escapeHtml(pg.title) + "</h2>" +
        '<div class="lesson-content">' + pg.html + "</div>" +
        (pg.code
          ? '<div class="lesson-demo">' + U.codeBlockHtml(pg.code) +
            '<button class="btn btn-run lesson-run">▶ Run it</button><div class="lesson-output"></div></div>'
          : "") +
        '<div class="lesson-nav">' +
        '<button class="btn btn-ghost lesson-prev" ' + (page === 0 ? "disabled" : "") + ">← Back</button>" +
        '<span class="lesson-dots">' + stage.lesson.pages.map((_, i) => (i === page ? "●" : "○")).join(" ") + "</span>" +
        (page < stage.lesson.pages.length - 1
          ? '<button class="btn btn-primary lesson-next">Next →</button>'
          : '<button class="btn btn-primary lesson-next">Let\'s play! 🎮</button>') +
        "</div>";

      const runBtn = body.querySelector(".lesson-run");
      if (runBtn) runBtn.addEventListener("click", async () => {
        runBtn.disabled = true; runBtn.textContent = "Running…";
        const result = await U.runPy(pg.code, { stdinLines: pg.stdin || [] });
        body.querySelector(".lesson-output").innerHTML = result.ok
          ? '<div class="run-output"><pre>' + U.escapeHtml(result.output || "(no output)") + "</pre></div>"
          : U.errorFeedbackHtml(result);
        runBtn.disabled = false; runBtn.textContent = "▶ Run it";
      });
      body.querySelector(".lesson-prev").addEventListener("click", () => { if (page > 0) { page--; renderPage(); } });
      body.querySelector(".lesson-next").addEventListener("click", () => {
        if (page < stage.lesson.pages.length - 1) { page++; renderPage(); }
        else m.close();
      });
    }
    renderPage();
  }

  // ---------- exercise player ----------

  function renderExercise(stage, exIndex) {
    refreshTopbar();
    const ex = stage.exercises[exIndex];
    const meta = window.EXERCISE_META[ex.type];
    const impl = window.ExerciseTypes[ex.type];
    let attempts = 0;
    let hintsUsed = 0;
    let solved = false;

    view.innerHTML =
      '<div class="player-view' + (ex.boss ? " boss-mode" : "") + '">' +
      '<button class="back-btn" id="back-stage">← Stage ' + stage.number + "</button>" +
      '<div class="player-head">' +
      '<span class="player-type">' + (ex.boss ? "👹 Boss Battle" : meta.icon + " " + meta.label) + "</span>" +
      "<h1>" + U.escapeHtml(ex.title) + "</h1></div>" +
      '<div class="player-prompt">' + ex.prompt + "</div>" +
      '<div class="player-work" id="work-zone"></div>' +
      '<div class="player-actions">' +
      '<button class="btn btn-ghost" id="hint-btn">💡 Hint <span class="hint-cost">(–25% XP)</span></button>' +
      '<button class="btn btn-primary btn-big" id="check-btn">' + (ex.type === "mcq" || ex.type === "predict" || ex.type === "parsons" ? "Check ✔" : "▶ Run & Check") + "</button>" +
      "</div>" +
      '<div class="hint-zone" id="hint-zone"></div>' +
      '<div class="feedback-zone" id="feedback-zone"></div>' +
      "</div>";

    document.getElementById("back-stage").addEventListener("click", () => renderStage(stage.id));
    const ctx = impl.render(document.getElementById("work-zone"), ex);
    const hintZone = document.getElementById("hint-zone");
    const feedbackZone = document.getElementById("feedback-zone");
    const checkBtn = document.getElementById("check-btn");
    const hintBtn = document.getElementById("hint-btn");

    hintBtn.addEventListener("click", () => {
      if (solved) return;
      const hints = ex.hints || [];
      if (hintsUsed < hints.length) {
        const div = document.createElement("div");
        div.className = "hint-bubble";
        div.innerHTML = "💡 <strong>Hint " + (hintsUsed + 1) + ":</strong> " + hints[hintsUsed];
        hintZone.appendChild(div);
        hintsUsed++;
        if (hintsUsed >= hints.length) {
          hintBtn.innerHTML = "🔓 Reveal solution";
          hintBtn.classList.add("reveal");
        }
      } else {
        revealSolution();
      }
    });

    function solutionText() {
      if (ex.solution) return ex.solution;
      if (ex.type === "parsons") return ex.solutionLines.join("\n");
      if (ex.type === "predict") return ex.expectedOutput;
      if (ex.type === "mcq") return ex.options[ex.answerIndex];
      if (ex.type === "fill") {
        let code = ex.code;
        ex.blanks.forEach((b) => { code = code.replace("{{" + b.id + "}}", b.answer); });
        return code;
      }
      return null;
    }

    function revealSolution() {
      const sol = solutionText();
      if (sol == null) return;
      hintsUsed = Math.max(hintsUsed, 4); // full reveal = minimum XP
      const div = document.createElement("div");
      div.className = "hint-bubble solution-bubble";
      div.innerHTML =
        "🔓 <strong>" + (ex.type === "predict" ? "The output is:" : ex.type === "mcq" ? "The answer is:" : "One working solution:") + "</strong>" +
        U.codeBlockHtml(sol) +
        (ex.explain ? '<div class="explain-inline">' + ex.explain + "</div>" : "") +
        '<p class="solution-note">Study it, then enter it yourself to finish the quest (reduced XP — and that\'s fine, finishing is what counts!).</p>';
      hintZone.appendChild(div);
      hintBtn.disabled = true;
    }

    checkBtn.addEventListener("click", async () => {
      if (solved) return;
      checkBtn.disabled = true;
      const original = checkBtn.innerHTML;
      checkBtn.innerHTML = "⏳ Checking…";
      attempts++;
      let result;
      try {
        result = await impl.check(ex, ctx);
      } catch (err) {
        result = { pass: false, feedbackHtml: '<p class="nudge">Something went wrong checking your answer — try again.</p>' };
      }
      checkBtn.disabled = false;
      checkBtn.innerHTML = original;

      if (result.pass) {
        solved = true;
        const { xpGained, stars, newBadges, repeat } = Game.recordSolve(stage, ex, { attempts, hintsUsed });
        refreshTopbar();
        feedbackZone.innerHTML =
          '<div class="feedback success">' +
          '<div class="success-head"><span class="success-title">' + (ex.boss ? "👑 BOSS DEFEATED!" : "🎉 Quest complete!") + "</span>" +
          '<span class="success-stars">' + "⭐".repeat(stars) + "☆".repeat(3 - stars) + "</span>" +
          (repeat ? '<span class="xp-chip">already conquered — no XP</span>' : '<span class="xp-chip">+' + xpGained + " XP</span>") +
          "</div>" +
          (result.feedbackHtml || "") +
          (ex.explain ? '<div class="explain-box">🧠 <strong>Why it works:</strong> ' + ex.explain + "</div>" : "") +
          '<div class="next-row"><button class="btn btn-primary btn-big" id="next-btn">' +
          (exIndex + 1 < stage.exercises.length ? "Next quest →" : "Back to stage →") + "</button></div>" +
          "</div>";
        feedbackZone.scrollIntoView({ behavior: "smooth", block: "nearest" });
        if (ex.boss || stars === 3) confetti();
        announceBadges(newBadges);

        const wasComplete = Game.isStageComplete(stage);
        document.getElementById("next-btn").addEventListener("click", () => {
          if (exIndex + 1 < stage.exercises.length) renderExercise(stage, exIndex + 1);
          else renderStage(stage.id);
        });
        if (wasComplete && !repeat) {
          setTimeout(() => {
            confetti();
            toast('<span class="toast-icon">' + stage.icon + "</span> <strong>Stage " + stage.number + " complete!</strong><br><small>" +
              (stage.number < Game.stages().length ? "A new realm has been unlocked." : "You have conquered every realm!") + "</small>", "toast-badge");
          }, 800);
        }
      } else {
        feedbackZone.innerHTML =
          '<div class="feedback failure">' +
          '<div class="failure-head">🤔 Not yet — you\'ve got this. Attempt ' + attempts + ".</div>" +
          (result.feedbackHtml || "") +
          (attempts >= 2 && hintsUsed === 0 ? '<p class="nudge">Stuck? The 💡 Hint button is there for a reason — using it is smart, not cheating.</p>' : "") +
          "</div>";
        feedbackZone.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  }

  // ---------- quiz sprint ----------

  function renderQuiz(stage) {
    const questions = stage.quiz.questions;
    const TIME_PER_Q = 20;
    let qi = 0, score = 0, bonusXp = 0, fastAnswers = 0;
    let timer = null;

    function renderQuestion() {
      refreshTopbar();
      const q = questions[qi];
      let timeLeft = TIME_PER_Q;
      view.innerHTML =
        '<div class="quiz-view">' +
        '<div class="quiz-head"><span>⏱️ Quiz Sprint — ' + stage.title + "</span>" +
        '<span class="quiz-score">Score: ' + score + "/" + questions.length + "</span></div>" +
        '<div class="quiz-progress">Question ' + (qi + 1) + " of " + questions.length + "</div>" +
        '<div class="quiz-timer"><div class="quiz-timer-fill" id="quiz-timer-fill"></div><span id="quiz-timer-num">' + timeLeft + "s</span></div>" +
        '<div class="quiz-q"><div class="quiz-prompt">' + q.prompt + "</div>" +
        (q.code ? U.codeBlockHtml(q.code) : "") +
        '<div class="quiz-options">' +
        q.options.map((o, i) => '<button class="quiz-option" data-i="' + i + '">' + U.escapeHtml(o) + "</button>").join("") +
        "</div></div></div>";

      const fillEl = document.getElementById("quiz-timer-fill");
      const numEl = document.getElementById("quiz-timer-num");
      fillEl.style.width = "100%";

      timer = setInterval(() => {
        timeLeft--;
        numEl.textContent = timeLeft + "s";
        fillEl.style.width = (timeLeft / TIME_PER_Q) * 100 + "%";
        if (timeLeft <= 5) fillEl.classList.add("urgent");
        if (timeLeft <= 0) answer(-1, 0);
      }, 1000);

      view.querySelectorAll(".quiz-option").forEach((btn) =>
        btn.addEventListener("click", () => answer(Number(btn.dataset.i), timeLeft))
      );

      function answer(choice, remaining) {
        clearInterval(timer);
        const correct = choice === q.answerIndex;
        if (correct) {
          score++;
          const bonus = Math.floor(remaining / 4);
          bonusXp += bonus;
          if (remaining > TIME_PER_Q / 2) fastAnswers++;
        }
        view.querySelectorAll(".quiz-option").forEach((btn, i) => {
          btn.disabled = true;
          if (i === q.answerIndex) btn.classList.add("correct");
          else if (i === choice) btn.classList.add("wrong");
        });
        const q_ = view.querySelector(".quiz-q");
        const verdict = document.createElement("div");
        verdict.className = "quiz-verdict " + (correct ? "good" : "bad");
        verdict.innerHTML =
          (choice === -1 ? "⏰ Time's up! " : correct ? "✅ Correct! " : "❌ Not quite. ") +
          (q.explain || "") +
          '<div class="next-row"><button class="btn btn-primary" id="quiz-next">' +
          (qi + 1 < questions.length ? "Next →" : "Finish →") + "</button></div>";
        q_.appendChild(verdict);
        document.getElementById("quiz-next").addEventListener("click", () => {
          qi++;
          if (qi < questions.length) renderQuestion();
          else finish();
        });
      }
    }

    function finish() {
      const { xpGained, newBadges, repeat } = Game.recordQuiz(stage.id, { score, total: questions.length, bonusXp, fastAnswers });
      refreshTopbar();
      view.innerHTML =
        '<div class="quiz-view"><div class="quiz-final">' +
        "<h1>" + (score === questions.length ? "🏆 Perfect sprint!" : score >= questions.length / 2 ? "💪 Nice sprint!" : "📚 Good practice!") + "</h1>" +
        '<p class="quiz-final-score">' + score + " / " + questions.length + " correct</p>" +
        (repeat ? "<p>(Repeat run — no XP, but respect.)</p>" : '<p class="xp-chip big">+' + xpGained + " XP" + (bonusXp ? " (includes " + bonusXp + " speed bonus ⚡)" : "") + "</p>") +
        '<button class="btn btn-primary btn-big" id="quiz-done">Back to stage</button>' +
        "</div></div>";
      if (score === questions.length) confetti();
      announceBadges(newBadges);
      document.getElementById("quiz-done").addEventListener("click", () => renderStage(stage.id));
    }

    renderQuestion();
  }

  // ---------- badges modal ----------

  function openBadges() {
    const earned = new Set(Game.state.badges);
    modal(
      "<h2>🏅 Trophy Shelf</h2>" +
      '<div class="badge-grid">' +
      Game.BADGES.map((b) =>
        '<div class="badge-tile ' + (earned.has(b.id) ? "earned" : "locked") + '">' +
        '<span class="badge-icon">' + b.icon + "</span><strong>" + b.name + "</strong><small>" + b.desc + "</small></div>"
      ).join("") +
      "</div>" +
      '<div class="danger-zone"><button class="btn btn-ghost" id="reset-save">Reset all progress</button></div>',
      { cls: "badges-modal" }
    );
    document.getElementById("reset-save").addEventListener("click", () => {
      if (confirm("Really erase all your XP, stars and badges?")) {
        Game.reset();
        refreshTopbar();
        renderMap();
        document.getElementById("modal-zone").innerHTML = "";
      }
    });
  }

  // ---------- python engine status ----------

  const pyStatus = document.getElementById("py-status");
  document.addEventListener("py-ready", () => {
    pyStatus.classList.remove("loading");
    pyStatus.classList.add("ready");
    document.getElementById("py-status-text").textContent = "Python engine ready";
    setTimeout(() => pyStatus.classList.add("hide"), 2500);
  });
  document.addEventListener("py-boot-error", (e) => {
    pyStatus.classList.remove("loading");
    pyStatus.classList.add("error");
    document.getElementById("py-status-text").textContent =
      "Python engine failed to load — check your internet connection and refresh.";
  });

  // ---------- boot ----------

  Game.load();
  document.getElementById("brand-home").addEventListener("click", renderMap);
  document.getElementById("badges-btn").addEventListener("click", openBadges);
  renderMap();
})();
