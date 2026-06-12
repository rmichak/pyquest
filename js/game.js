// Game state: XP, levels, stars, badges, streak, persistence (localStorage).
(function () {
  "use strict";

  const SAVE_KEY = "pyquest-save-v1";

  const XP_BY_TYPE = { predict: 10, mcq: 5, parsons: 15, fill: 15, fix: 20, code: 30 };
  const BOSS_XP = 50;

  // Level thresholds: level n requires 100 * n * (n - 1) / 2 cumulative XP (100, 300, 600, ...)
  function levelForXp(xp) {
    let level = 1;
    while (xp >= cumulativeXpForLevel(level + 1)) level++;
    return level;
  }
  function cumulativeXpForLevel(level) {
    return 100 * (level * (level - 1)) / 2;
  }

  const BADGES = [
    { id: "first-steps", icon: "👟", name: "First Steps", desc: "Complete your first exercise." },
    { id: "boss-slayer", icon: "⚔️", name: "Boss Slayer", desc: "Defeat 3 boss levels." },
    { id: "bug-squasher", icon: "🐛", name: "Bug Squasher", desc: "Fix 5 bugs without using hints." },
    { id: "sharpshooter", icon: "🎯", name: "Sharpshooter", desc: "Solve 10 exercises on the first try." },
    { id: "purist", icon: "🧘", name: "Purist", desc: "Complete a whole stage without hints." },
    { id: "speedster", icon: "⚡", name: "Speedster", desc: "Answer 5 quiz questions with over half the time left." },
    { id: "centurion", icon: "💯", name: "Centurion", desc: "Earn 500 XP." },
    { id: "legend", icon: "🌟", name: "Legend", desc: "Earn 1500 XP." },
    { id: "conqueror", icon: "👑", name: "Conqueror", desc: "Complete all 10 stages." },
  ];

  function todayKey() {
    return new Date().toISOString().slice(0, 10);
  }

  function defaultSave() {
    return {
      xp: 0,
      completed: {},      // exerciseId -> { stars, hintsUsed, attempts, firstTry }
      quizDone: {},       // stageId -> { score, total, fastAnswers }
      badges: [],
      counters: { firstTry: 0, bugNoHint: 0, bossWins: 0, fastQuiz: 0 },
      streak: { count: 0, lastDay: null },
    };
  }

  const Game = {
    state: defaultSave(),
    BADGES,

    load() {
      try {
        const raw = localStorage.getItem(SAVE_KEY);
        if (raw) this.state = Object.assign(defaultSave(), JSON.parse(raw));
      } catch (_) { this.state = defaultSave(); }
      this._touchStreak();
      this.save();
    },

    save() {
      localStorage.setItem(SAVE_KEY, JSON.stringify(this.state));
    },

    reset() {
      this.state = defaultSave();
      this._touchStreak();
      this.save();
    },

    _touchStreak() {
      const today = todayKey();
      const s = this.state.streak;
      if (s.lastDay === today) return;
      const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
      s.count = s.lastDay === yesterday ? s.count + 1 : 1;
      s.lastDay = today;
    },

    stages() {
      return (window.PYQUEST_STAGES || []).slice().sort((a, b) => a.number - b.number);
    },

    stageById(id) {
      return this.stages().find((s) => s.id === id);
    },

    isExerciseDone(exId) {
      return !!this.state.completed[exId];
    },

    stageProgress(stage) {
      const done = stage.exercises.filter((ex) => this.isExerciseDone(ex.id)).length;
      return { done, total: stage.exercises.length };
    },

    stageStars(stage) {
      let stars = 0;
      for (const ex of stage.exercises) {
        const rec = this.state.completed[ex.id];
        if (rec) stars += rec.stars;
      }
      return { stars, max: stage.exercises.length * 3 };
    },

    isStageComplete(stage) {
      const p = this.stageProgress(stage);
      return p.done === p.total;
    },

    isStageUnlocked(stage) {
      if (stage.number === 1) return true;
      const prev = this.stages().find((s) => s.number === stage.number - 1);
      return prev ? this.isStageComplete(prev) : true;
    },

    level() { return levelForXp(this.state.xp); },

    levelProgress() {
      const lvl = this.level();
      const base = cumulativeXpForLevel(lvl);
      const next = cumulativeXpForLevel(lvl + 1);
      return { level: lvl, into: this.state.xp - base, needed: next - base };
    },

    xpForExercise(ex, hintsUsed) {
      const base = ex.boss ? BOSS_XP : (XP_BY_TYPE[ex.type] || 10);
      const factor = Math.max(0.25, 1 - 0.25 * hintsUsed);
      return Math.round(base * factor);
    },

    starsFor(attempts, hintsUsed) {
      if (attempts === 1 && hintsUsed === 0) return 3;
      if (attempts <= 3 && hintsUsed <= 1) return 2;
      return 1;
    },

    /**
     * Record a solved exercise. Returns { xpGained, stars, newBadges, repeat }.
     * Repeated solves earn no XP (no grinding).
     */
    recordSolve(stage, ex, { attempts, hintsUsed }) {
      if (this.state.completed[ex.id]) {
        return { xpGained: 0, stars: this.state.completed[ex.id].stars, newBadges: [], repeat: true };
      }
      const stars = this.starsFor(attempts, hintsUsed);
      const xpGained = this.xpForExercise(ex, hintsUsed);
      const firstTry = attempts === 1 && hintsUsed === 0;
      this.state.completed[ex.id] = { stars, hintsUsed, attempts, firstTry };
      this.state.xp += xpGained;

      const c = this.state.counters;
      if (firstTry) c.firstTry++;
      if (ex.type === "fix" && hintsUsed === 0) c.bugNoHint++;
      if (ex.boss) c.bossWins++;

      const newBadges = this._checkBadges(stage);
      this.save();
      return { xpGained, stars, newBadges, repeat: false };
    },

    /** Record a finished quiz sprint. XP only the first time. */
    recordQuiz(stageId, { score, total, bonusXp, fastAnswers }) {
      if (this.state.quizDone[stageId]) return { xpGained: 0, newBadges: [], repeat: true };
      this.state.quizDone[stageId] = { score, total, fastAnswers };
      const xpGained = score * 5 + bonusXp;
      this.state.xp += xpGained;
      this.state.counters.fastQuiz += fastAnswers;
      const newBadges = this._checkBadges(null);
      this.save();
      return { xpGained, newBadges, repeat: false };
    },

    _checkBadges(stage) {
      const earned = [];
      const has = (id) => this.state.badges.includes(id);
      const award = (id) => { this.state.badges.push(id); earned.push(BADGES.find((b) => b.id === id)); };
      const c = this.state.counters;

      if (!has("first-steps") && Object.keys(this.state.completed).length >= 1) award("first-steps");
      if (!has("boss-slayer") && c.bossWins >= 3) award("boss-slayer");
      if (!has("bug-squasher") && c.bugNoHint >= 5) award("bug-squasher");
      if (!has("sharpshooter") && c.firstTry >= 10) award("sharpshooter");
      if (!has("speedster") && c.fastQuiz >= 5) award("speedster");
      if (!has("centurion") && this.state.xp >= 500) award("centurion");
      if (!has("legend") && this.state.xp >= 1500) award("legend");

      if (stage && !has("purist") && this.isStageComplete(stage)) {
        const noHints = stage.exercises.every((ex) => (this.state.completed[ex.id] || {}).hintsUsed === 0);
        if (noHints) award("purist");
      }
      if (!has("conqueror") && this.stages().length > 0 && this.stages().every((s) => this.isStageComplete(s))) {
        award("conqueror");
      }
      return earned;
    },
  };

  window.Game = Game;
})();
