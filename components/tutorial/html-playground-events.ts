export const HTML_PLAYGROUND_OPEN_EVENT = "html-playground:open";

export interface HtmlPlaygroundOpenDetail {
  code: string;
}

export const initialHtmlCode = `<h1>My first page</h1>
<p>I'm learning HTML with ADSchool.</p>`;
