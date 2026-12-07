"use client";

import { Play } from "lucide-react";
import { HTML_PLAYGROUND_OPEN_EVENT } from "./html-playground-events";

interface TryItYourselfProps {
  title: string;
  description: string;
  code: string;
}

export default function TryItYourself({
  title,
  description,
  code,
}: TryItYourselfProps) {
  function openEditor() {
    window.dispatchEvent(
      new CustomEvent(HTML_PLAYGROUND_OPEN_EVENT, { detail: { code } }),
    );
  }

  return (
    <section className="try-it-card" aria-labelledby="try-it-title">
      <div className="try-it-heading">
        <span className="try-it-icon"><Play aria-hidden="true" size={15} fill="currentColor" /></span>
        <div><h3 id="try-it-title">{title}</h3><p>{description}</p></div>
      </div>
      <div className="try-it-preview">
        <div className="preview-toolbar"><span /><span /><span /><small>your-first-page.html</small></div>
        <pre><code>{code}</code></pre>
      </div>
      <button className="try-it-button" type="button" onClick={openEditor}>
        Try it
      </button>
      <p className="try-it-note">Edit the markup in the right-side editor and click Try it to preview your changes.</p>
    </section>
  );
}
