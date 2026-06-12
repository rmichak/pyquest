// Pyodide web worker: loads CPython (wasm) and runs student code in a fresh
// namespace per run. Killed + respawned by pyrunner.js if a run exceeds the timeout.
import { loadPyodide } from "https://cdn.jsdelivr.net/pyodide/v314.0.0/full/pyodide.mjs";

const pyodideReady = loadPyodide({
  indexURL: "https://cdn.jsdelivr.net/pyodide/v314.0.0/full/",
});

pyodideReady.then(() => self.postMessage({ type: "ready" }));
pyodideReady.catch((err) => self.postMessage({ type: "boot-error", error: String(err) }));

self.onmessage = async (e) => {
  const { id, code, stdinLines = [] } = e.data;
  let pyodide;
  try {
    pyodide = await pyodideReady;
  } catch (err) {
    self.postMessage({ id, type: "done", ok: false, output: "", error: "Python engine failed to load: " + err });
    return;
  }

  const lines = [];
  pyodide.setStdout({ batched: (s) => lines.push(s) });
  pyodide.setStderr({ batched: (s) => lines.push(s) });

  let stdinIndex = 0;
  pyodide.setStdin({
    stdin: () => (stdinIndex < stdinLines.length ? stdinLines[stdinIndex++] : ""),
  });

  let ns;
  try {
    ns = pyodide.globals.get("dict")();
    await pyodide.runPythonAsync(code, { globals: ns });
    self.postMessage({ id, type: "done", ok: true, output: lines.join("\n") });
  } catch (err) {
    self.postMessage({ id, type: "done", ok: false, output: lines.join("\n"), error: err.message || String(err) });
  } finally {
    if (ns) try { ns.destroy(); } catch (_) { /* already destroyed */ }
  }
};
