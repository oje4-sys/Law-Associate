import type { DocumentExcerpt } from "../../types";

/** Renders a single synthetic document excerpt in a "paper" style block. */
export function DocumentBlock({ document }: { document: DocumentExcerpt }) {
  return (
    <article className="document-block">
      <header className="document-head">
        <span className="badge badge-doc">{document.docTypeLabel}</span>
        <h4 className="document-title">{document.title}</h4>
      </header>
      <pre className="document-body">{document.body}</pre>
      <p className="document-note">Synthetic excerpt — for training only.</p>
    </article>
  );
}
