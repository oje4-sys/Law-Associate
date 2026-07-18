import { useState } from "react";
import type { Beat, Simulation } from "../../types";
import { DocumentBlock } from "./DocumentBlock";
import { AiDraftBlock } from "./AiDraftBlock";

const SEAT_LABEL: Record<Beat["seat"], string> = {
  "from-scratch": "Reason from the documents",
  "supervise-ai": "Supervise the AI draft",
  react: "React — the situation just changed",
};

const SEAT_HINT: Record<Beat["seat"], string> = {
  "from-scratch":
    "You are the first set of eyes. Work from the raw documents.",
  "supervise-ai":
    "An AI produced a first pass. Your job is to catch what it got wrong before anyone relies on it.",
  react:
    "New information has arrived. Re-read the situation and adjust — don't just repeat your earlier take.",
};

interface BriefPanelProps {
  simulation: Simulation;
  beat: Beat;
  beatNumber: number;
  totalBeats: number;
  answer: string;
  onAnswerChange: (value: string) => void;
  onSubmit: () => void;
}

export function BriefPanel({
  simulation,
  beat,
  beatNumber,
  totalBeats,
  answer,
  onAnswerChange,
  onSubmit,
}: BriefPanelProps) {
  const [showHints, setShowHints] = useState(false);
  const wordCount = answer.trim() ? answer.trim().split(/\s+/).length : 0;

  return (
    <div className="sim-grid">
      <div className="sim-main">
        <section className={`card seat-card seat-${beat.seat}`}>
          <div className="seat-head">
            <span className="badge badge-seat">
              Beat {beatNumber}/{totalBeats}
            </span>
            <strong>{SEAT_LABEL[beat.seat]}</strong>
          </div>
          <p className="muted small seat-hint">{SEAT_HINT[beat.seat]}</p>
        </section>

        <section className="card">
          <span className="eyebrow">What's happening</span>
          <p className="prose">{beat.development}</p>
        </section>

        <section className="card instruction-card">
          <span className="eyebrow">The ask</span>
          <p className="prose">{beat.instruction}</p>
          <p className="muted small underspecified-note">
            ⚠ Real instructions are often thin. Part of the job is deciding what
            to ask back and what to assume — don't just guess silently.
          </p>
        </section>

        {beat.documents.length > 0 && (
          <section>
            <span className="eyebrow block-eyebrow">
              {beat.documents.length === 1 ? "Document" : "Documents"}
            </span>
            {beat.documents.map((doc) => (
              <DocumentBlock key={doc.id} document={doc} />
            ))}
          </section>
        )}

        {beat.aiWorkProduct && (
          <section>
            <span className="eyebrow block-eyebrow">
              AI first-pass draft to check
            </span>
            <AiDraftBlock ai={beat.aiWorkProduct} />
          </section>
        )}

        <section className="card task-card">
          <span className="eyebrow">Your task</span>
          <p className="prose">{beat.task}</p>
          <p className="prose small muted">
            <strong>Expected work product:</strong> {beat.expectedWorkProduct}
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
            placeholder="Start with any assumptions you're making or questions you'd raise given the thin ask, then give your analysis. Write as if a senior associate will read it."
            rows={14}
          />
          <div className="answer-actions">
            <button
              className="btn btn-primary"
              onClick={onSubmit}
              disabled={wordCount === 0}
            >
              Submit &amp; compare →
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
                What a strong reviewer would be looking for here (labels only —
                the analysis is still yours):
              </p>
              <ul className="hint-list">
                {beat.redFlags.map((rf) => (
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
