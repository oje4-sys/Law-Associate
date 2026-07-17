import type { Reading, Simulation } from "../../types";
import { LEGAL_ISSUE_BY_ID } from "../../data/legalIssues";

const SEVERITY_LABEL = {
  critical: "Critical",
  material: "Material",
  watch: "Watch",
} as const;

const AUDIENCE_LABEL = {
  "senior-associate": "Senior associate",
  partner: "Partner",
  "specialist-counsel": "Specialist counsel",
  client: "Client",
} as const;

interface ReviewPanelProps {
  simulation: Simulation;
  answer: string;
  readings: Reading[];
  onBack: () => void;
  onNext: () => void;
}

export function ReviewPanel({
  simulation,
  answer,
  readings,
  onBack,
  onNext,
}: ReviewPanelProps) {
  return (
    <div className="sim-grid">
      <div className="sim-main">
        <div className="two-col answers-compare">
          <section className="card">
            <span className="eyebrow">Your answer</span>
            <pre className="answer-readback">
              {answer.trim() || "(no answer recorded)"}
            </pre>
          </section>
          <section className="card model-card">
            <span className="eyebrow">Model answer</span>
            <pre className="answer-readback model">{simulation.modelAnswer}</pre>
          </section>
        </div>

        <section className="card">
          <span className="eyebrow">Red flags to identify</span>
          <ul className="redflag-list">
            {simulation.redFlags.map((rf) => (
              <li key={rf.id} className="redflag">
                <div className="redflag-head">
                  <span
                    className={`badge sev sev-${rf.severity}`}
                    title={rf.severity}
                  >
                    {SEVERITY_LABEL[rf.severity]}
                  </span>
                  <span
                    className={`badge mat mat-${rf.materiality}`}
                  >
                    {rf.materiality === "major" ? "Major issue" : "Minor point"}
                  </span>
                  <strong className="redflag-label">{rf.label}</strong>
                </div>
                <p className="prose small">{rf.explanation}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="card">
          <span className="eyebrow">Questions to raise</span>
          <ul className="question-list">
            {simulation.questionsToRaise.map((q) => (
              <li key={q.id}>
                <div className="question-head">
                  <span className="badge badge-audience">
                    {AUDIENCE_LABEL[q.audience]}
                  </span>
                  <strong>{q.question}</strong>
                </div>
                <p className="prose small muted">{q.rationale}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <aside className="sim-aside">
        <section className="card">
          <span className="eyebrow">Legal issues, explained</span>
          <ul className="legal-issue-list">
            {simulation.legalIssues.map((li, i) => {
              const cat = LEGAL_ISSUE_BY_ID[li.taxonomyId];
              return (
                <li key={i}>
                  {cat && <span className="badge badge-issue">{cat.label}</span>}
                  <p className="prose small">
                    <strong>{li.issue}</strong>
                  </p>
                  <p className="prose small muted">{li.whyItMatters}</p>
                </li>
              );
            })}
          </ul>
        </section>

        {readings.length > 0 && (
          <section className="card">
            <span className="eyebrow">Recommended reading</span>
            <ul className="reading-mini-list">
              {readings.map((r) => (
                <li key={r.id}>
                  <strong>{r.title}</strong>
                  <span className="muted small"> · {r.type}</span>
                  <p className="prose small muted">{r.whyItMatters}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="aside-actions">
          <button className="btn btn-ghost" onClick={onBack}>
            ← Back to my draft
          </button>
          <button className="btn btn-primary" onClick={onNext}>
            Score my work →
          </button>
        </div>
      </aside>
    </div>
  );
}
