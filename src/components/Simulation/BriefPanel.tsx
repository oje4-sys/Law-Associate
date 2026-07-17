import { useState } from "react";
import type { LegalIssueCategory, Simulation } from "../../types";
import { DocumentBlock } from "./DocumentBlock";

const SIDE_LABEL: Record<Simulation["client"]["side"], string> = {
  lender: "Lender side",
  borrower: "Borrower side",
  sponsor: "Sponsor side",
  agent: "Agent side",
  other: "Other",
};

interface BriefPanelProps {
  simulation: Simulation;
  issueCategories: LegalIssueCategory[];
  answer: string;
  onAnswerChange: (value: string) => void;
  onSubmit: () => void;
}

export function BriefPanel({
  simulation,
  issueCategories,
  answer,
  onAnswerChange,
  onSubmit,
}: BriefPanelProps) {
  const [showHints, setShowHints] = useState(false);
  const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;

  return (
    <div className="sim-grid">
      <div className="sim-main">
        <section className="card">
          <span className="eyebrow">Deal scenario</span>
          <p className="prose">{simulation.scenario}</p>
        </section>

        <div className="two-col">
          <section className="card client-card">
            <span className="eyebrow">Client</span>
            <h3>{simulation.client.name}</h3>
            <div className="chip-row">
              <span className="badge badge-side">
                {SIDE_LABEL[simulation.client.side]}
              </span>
              <span className="muted small">{simulation.client.type}</span>
            </div>
            <p className="prose small">
              <strong>Objective:</strong> {simulation.client.objective}
            </p>
          </section>

          <section className="card">
            <span className="eyebrow">Your role</span>
            <p className="prose small">{simulation.role}</p>
          </section>
        </div>

        <section className="card instruction-card">
          <span className="eyebrow">Instruction from the senior associate</span>
          <p className="prose">{simulation.seniorInstruction}</p>
        </section>

        <section>
          <span className="eyebrow block-eyebrow">Document packet</span>
          {simulation.documents.map((doc) => (
            <DocumentBlock key={doc.id} document={doc} />
          ))}
        </section>

        <section className="card task-card">
          <span className="eyebrow">Your task</span>
          <p className="prose">{simulation.task}</p>
          <p className="prose small muted">
            <strong>Expected work product:</strong>{" "}
            {simulation.expectedWorkProduct}
          </p>
        </section>

        <section className="card answer-card">
          <div className="answer-head">
            <span className="eyebrow">Your work product</span>
            <span className="muted small">{wordCount} words</span>
          </div>
          <textarea
            className="answer-input"
            value={answer}
            onChange={(e) => onAnswerChange(e.target.value)}
            placeholder="Draft your issue list / memo here. Write as if a senior associate will read it — prioritize, be specific, and flag what to escalate."
            rows={16}
          />
          <div className="answer-actions">
            <button
              className="btn btn-primary"
              onClick={onSubmit}
              disabled={wordCount === 0}
            >
              Submit &amp; see model answer →
            </button>
            {wordCount === 0 && (
              <span className="muted small">
                Write something before comparing to the model answer.
              </span>
            )}
          </div>
        </section>
      </div>

      <aside className="sim-aside">
        <section className="card">
          <span className="eyebrow">Finance concepts you may need</span>
          <ul className="concept-list">
            {simulation.financeConcepts.map((c) => (
              <li key={c.term}>
                <strong>{c.term}</strong>
                <span className="muted small"> — {c.relevance}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <span className="eyebrow">Legal issues in play</span>
          <div className="tag-cloud">
            {issueCategories.map((cat) => (
              <span key={cat.id} className="badge badge-issue" title={cat.description}>
                {cat.label}
              </span>
            ))}
          </div>
          <p className="muted small">
            These are the categories of legal issue this exercise trains. The
            specifics are for you to spot.
          </p>
        </section>

        <section className="card hint-card">
          <button
            className="hint-toggle"
            onClick={() => setShowHints((s) => !s)}
            aria-expanded={showHints}
          >
            {showHints ? "▾" : "▸"} Stuck? Reveal a self-check
          </button>
          {showHints && (
            <div className="hint-body">
              <p className="muted small">
                Things a strong reviewer would be looking for (labels only — the
                analysis is still yours):
              </p>
              <ul className="hint-list">
                {simulation.redFlags.map((rf) => (
                  <li key={rf.id}>{rf.label}</li>
                ))}
              </ul>
            </div>
          )}
        </section>
      </aside>
    </div>
  );
}
