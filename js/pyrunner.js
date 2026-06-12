// Main-thread manager for the Pyodide worker. Provides PyRunner.run(code, opts)
// with a hard timeout: if student code runs too long (infinite loop), the worker
// is terminated and a fresh one is warmed up.
(function () {
  "use strict";

  const DEFAULT_TIMEOUT_MS = 6000;

  class PyRunner {
    constructor() {
      this.ready = false;
      this.readyListeners = [];
      this._spawn();
    }

    _spawn() {
      this.ready = false;
      this.worker = new Worker("js/pyworker.mjs", { type: "module" });
      this.worker.addEventListener("message", (e) => {
        if (e.data.type === "ready") {
          this.ready = true;
          this.readyListeners.forEach((fn) => fn());
          this.readyListeners = [];
        } else if (e.data.type === "boot-error") {
          this.bootError = e.data.error;
          document.dispatchEvent(new CustomEvent("py-boot-error", { detail: e.data.error }));
        }
        if (e.data.type === "ready") {
          document.dispatchEvent(new CustomEvent("py-ready"));
        }
      });
    }

    onReady(fn) {
      if (this.ready) fn();
      else this.readyListeners.push(fn);
    }

    /**
     * Run Python code. Resolves to:
     *   { ok: true,  output: string }
     *   { ok: false, output: string, error: string, timedOut?: true }
     */
    run(code, { stdinLines = [], timeoutMs = DEFAULT_TIMEOUT_MS } = {}) {
      return new Promise((resolve) => {
        const id = Math.random().toString(36).slice(2);
        const timer = setTimeout(() => {
          this.worker.removeEventListener("message", listener);
          this.worker.terminate();
          this._spawn();
          resolve({
            ok: false,
            output: "",
            timedOut: true,
            error: "TimeoutError: your code ran for more than " + timeoutMs / 1000 +
              " seconds. Do you have an infinite loop? Check that your loop condition can become False.",
          });
        }, timeoutMs);

        const listener = (e) => {
          if (e.data.id !== id || e.data.type !== "done") return;
          clearTimeout(timer);
          this.worker.removeEventListener("message", listener);
          resolve(e.data);
        };
        this.worker.addEventListener("message", listener);
        this.worker.postMessage({ id, code, stdinLines });
      });
    }
  }

  window.pyRunner = new PyRunner();
})();
