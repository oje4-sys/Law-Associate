import type { AiFlaw, Beat, Reading } from "../../types";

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

const FLAW_LABEL: Record<AiFlaw["type"], string> = {
  missed: "Missed",
  "over-flagged": "Over-flagged",
  wrong: "Wrong",
  misframed: "Misframed",
};

interface ReviewPanelProps {
  beat: Beat;
  answer: string;
  readings: Reading[];
  onBack: () => void;
  onNext: () => void;
}

export function ReviewPanel({
  beat,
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
            <pre className="answer-readback model">{beat.modelAnswer}</pre>
          </section>
        </div>

        {beat.aiWorkProduct && (
          <section className="card ai-flaws-card">
            <span className="eyebrow">
              What the AI draft got wrong — did you catch these?
            </span>
            <ul className="flaw-list">
              {beat.aiWorkProduct.flaws.map((f) => (
                <li key={f.id} className="flaw">
                  <div className="flaw-head">
                    <span className={`badge flaw flaw-${f.type}`}>
                      {FLAW_LABEL[f.type]}
                    </span>
                    <strong>{f.label}</strong>
                  </div>
                  <p className="prose small">{f.explanation}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className="card">
          <span className="eyebrow">Issues to identify</span>
          <ul className="redflag-list">
            {beat.redFlags.map((rf) => (
              <li key={rf.id} className="redflag">
                <div className="redflag-head">
                  <span className={`badge sev sev-${rf.severity}`}>
                    {SEVERITY_LABEL[rf.severity]}
                  </span>
                  <span className={`badge mat mat-${rf.materiality}`}>
                    {rf.materiality === "major" ? "Major issue" : "Minor point"}
                  </span>
                  <strong className="redflag-label">{rf.label}</strong>
                </div>
                <p className="prose small">{rf.explanation}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <aside className="sim-aside">
        {beat.clarifyingQuestions.length > 0 && (
          <section className="card">
            <span className="eyebrow">Questions worth raising</span>
            <ul className="clarify-list">
              {beat.clarifyingQuestions.map((q) => (
                <li key={q.id}>
                  <p className="prose small">
                    <strong>{q.question}</strong>
                  </p>
                  <p className="prose small muted">{q.whyItMatters}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {beat.escalationPoints.length > 0 && (
          <section className="card">
            <span className="eyebrow">What to escalate</span>
            <ul className="question-list">
              {beat.escalationPoints.map((e) => (
                <li key={e.id}>
                  <div className="question-head">
                    <span className="badge badge-audience">
                      {AUDIENCE_LABEL[e.audience]}
                    </span>
                    <strong>{e.point}</strong>
                  </div>
                  <p className="prose small muted">{e.rationale}</p>
                </li>
              ))}
            </ul>
          </section>
        )}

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
            Score this beat →
          </button>
        </div>
      </aside>
    </div>
  );
}
