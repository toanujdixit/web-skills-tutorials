"use client";

import { useEffect, useState } from "react";
import { Code2, Play, RotateCcw, X } from "lucide-react";
import {
  HTML_PLAYGROUND_OPEN_EVENT,
  initialHtmlCode,
  type HtmlPlaygroundOpenDetail,
} from "./html-playground-events";

export function HtmlPlaygroundTrigger() {
  function openPlayground() {
    window.dispatchEvent(
      new CustomEvent(HTML_PLAYGROUND_OPEN_EVENT, {
        detail: { code: initialHtmlCode },
      }),
    );
  }

  return (
    <button
      className="try-it-button"
      type="button"
      onClick={openPlayground}
    >
      <Code2 aria-hidden="true" size={15} />
      Try it
    </button>
  );
}

export default function HtmlPlayground() {
  const [code, setCode] = useState(initialHtmlCode);
  const [previewCode, setPreviewCode] = useState(initialHtmlCode);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    function handleOpen(event: Event) {
      const { code: nextCode } = (
        event as CustomEvent<HtmlPlaygroundOpenDetail>
      ).detail;
      setCode(nextCode);
      setPreviewCode(nextCode);
      setIsOpen(true);
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setIsOpen(false);
    }

    window.addEventListener(HTML_PLAYGROUND_OPEN_EVENT, handleOpen);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener(HTML_PLAYGROUND_OPEN_EVENT, handleOpen);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  function reset() {
    setCode(initialHtmlCode);
    setPreviewCode(initialHtmlCode);
  }

  return isOpen ? (
    <>
      <button
        className="python-playground-backdrop"
        type="button"
        onClick={() => setIsOpen(false)}
        aria-label="Close HTML playground"
      />
      <aside
        className="python-playground-drawer is-right"
        role="dialog"
        aria-modal="true"
        aria-label="HTML playground"
      >
        <div className="python-playground-drawer-heading">
          <h2>Try HTML</h2>
          <button
            type="button"
            onClick={() => setIsOpen(false)}
            aria-label="Close HTML playground"
          >
            <X aria-hidden="true" size={18} />
          </button>
        </div>
        <label className="html-playground-label" htmlFor="html-playground-code">
          Edit your HTML
        </label>
        <textarea
          id="html-playground-code"
          className="html-playground-code"
          aria-label="HTML code editor"
          spellCheck={false}
          value={code}
          onChange={(event) => setCode(event.target.value)}
        />
        <div className="python-playground-controls">
          <button type="button" onClick={() => setPreviewCode(code)}>
            <Play aria-hidden="true" size={14} fill="currentColor" />
            Try it
          </button>
          <button type="button" onClick={reset}>
            <RotateCcw aria-hidden="true" size={14} />
            Reset
          </button>
        </div>
        <div className="html-playground-preview">
          <h3>Preview</h3>
          <iframe
            title="HTML example preview"
            sandbox=""
            srcDoc={previewCode}
          />
        </div>
      </aside>
    </>
  ) : null;
}
