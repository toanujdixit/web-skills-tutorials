"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import CodeMirror from "@uiw/react-codemirror";
import { python } from "@codemirror/lang-python";
import { Play, X } from "lucide-react";
import type { PyodideInterface } from "pyodide";
import type { PyProxy } from "pyodide/ffi";
import {
  PYTHON_PLAYGROUND_OPEN_EVENT,
  type PythonPlaygroundOpenDetail,
} from "./python-playground-events";

type LoadPyodide = typeof import("pyodide").loadPyodide;

declare global {
  interface Window {
    loadPyodide?: LoadPyodide;
  }
}

const initialCode = `print("Hello, World!")
print("Welcome to Python!")`;

const editorExtensions = [python()];
let pyodideScriptPromise: Promise<void> | null = null;

function loadPyodideScript(scriptUrl: string) {
  if (window.loadPyodide) return Promise.resolve();

  if (!pyodideScriptPromise) {
    pyodideScriptPromise = new Promise<void>((resolve, reject) => {
      const script = document.createElement("script");
      script.src = scriptUrl;
      script.async = true;
      script.onload = () => {
        if (window.loadPyodide) {
          resolve();
        } else {
          pyodideScriptPromise = null;
          reject(new Error("The Python runtime script did not initialize."));
        }
      };
      script.onerror = () => {
        pyodideScriptPromise = null;
        reject(new Error("Failed to download the Python runtime script."));
      };
      document.head.appendChild(script);
    });
  }

  return pyodideScriptPromise;
}

export default function PythonPlayground() {
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "running">("idle");
  const [hasError, setHasError] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const pyodideRef = useRef<Promise<PyodideInterface> | null>(null);

  const runCode = useCallback(async (source: string) => {
    setStatus("loading");
    setOutput("");
    setHasError(false);

    try {
      if (!pyodideRef.current) {
        const { version } = await import("pyodide");
        const indexURL = `https://cdn.jsdelivr.net/pyodide/v${version}/full/`;
        await loadPyodideScript(`${indexURL}pyodide.js`);

        if (!window.loadPyodide) {
          throw new Error("The Python runtime script did not initialize.");
        }

        pyodideRef.current = window.loadPyodide({ indexURL });
      }

      const pyodide = await pyodideRef.current;
      setStatus("running");

      const result: PyProxy = await pyodide.runPythonAsync(`
import io
import sys
import traceback

_playground_output = io.StringIO()
_playground_original_stdout, _playground_original_stderr = sys.stdout, sys.stderr
_playground_failed = False
sys.stdout = sys.stderr = _playground_output
try:
    exec(compile(${JSON.stringify(source)}, "<playground>", "exec"), {"__name__": "__main__"})
except BaseException:
    _playground_failed = True
    traceback.print_exc()
finally:
    sys.stdout, sys.stderr = _playground_original_stdout, _playground_original_stderr
(_playground_output.getvalue(), _playground_failed)
`);

      try {
        const resultValues = result.toJs();
        if (
          !Array.isArray(resultValues) ||
          typeof resultValues[0] !== "string" ||
          typeof resultValues[1] !== "boolean"
        ) {
          throw new Error("Python returned an invalid result.");
        }
        setOutput(resultValues[0]);
        setHasError(resultValues[1]);
      } finally {
        result.destroy();
      }
    } catch (error) {
      setHasError(true);
      setOutput(
        error instanceof Error
          ? `Unable to start Python: ${error.message}`
          : `Unable to start Python: ${String(error)}`,
      );
      pyodideRef.current = null;
    } finally {
      setStatus("idle");
    }
  }, []);

  useEffect(() => {
    function handleOpen(event: Event) {
      const { code: nextCode } = (
        event as CustomEvent<PythonPlaygroundOpenDetail>
      ).detail;
      setCode(nextCode);
      setOutput("");
      setHasError(false);
      setIsOpen(true);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener(PYTHON_PLAYGROUND_OPEN_EVENT, handleOpen);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener(PYTHON_PLAYGROUND_OPEN_EVENT, handleOpen);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [runCode]);

  function reset() {
    setCode(initialCode);
    setOutput("");
    setHasError(false);
  }

  return (
    <div className="python-playground">
      <button
        className="python-playground-trigger"
        type="button"
        onClick={() => {
          setIsOpen(true);
        }}
        aria-expanded={isOpen}
        aria-controls="python-playground-drawer"
      >
        <Play aria-hidden="true" size={14} fill="currentColor" />
        Try it
      </button>
      {isOpen ? (
        <>
          <button
            className="python-playground-backdrop"
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close Python playground"
          />
          <aside
            id="python-playground-drawer"
            className="python-playground-drawer is-right"
            role="dialog"
            aria-modal="true"
            aria-label="Python playground"
          >
            <div className="python-playground-drawer-heading">
              <h2>Try it</h2>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Python playground"
              >
                <X aria-hidden="true" size={18} />
              </button>
            </div>
            <div className="python-playground-editor">
              <div className="python-playground-toolbar">Python Editor</div>
              <CodeMirror
                aria-label="Python code editor"
                extensions={editorExtensions}
                height="230px"
                onChange={setCode}
                value={code}
              />
            </div>
            <div className="python-playground-result">
              <div className="python-playground-controls">
                <button
                  type="button"
                  onClick={() => void runCode(code)}
                  disabled={status !== "idle"}
                >
                  {status === "loading"
                    ? "Loading..."
                    : status === "running"
                      ? "Running..."
                      : "Run"}
                </button>
                <button
                  type="button"
                  onClick={reset}
                  disabled={status !== "idle"}
                >
                  Reset
                </button>
              </div>
              <pre
                className={hasError ? "has-error" : ""}
                aria-label="Program output"
                aria-live="polite"
              >
                {output}
              </pre>
            </div>
          </aside>
        </>
      ) : null}
    </div>
  );
}
