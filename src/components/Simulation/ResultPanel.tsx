import { Link } from "react-router-dom";
import type { Attempt, Reading, Simulation } from "../../types";
import { LEGAL_ISSUE_BY_ID } from "../../data/legalIssues";
import { bandInfo, type MatterResult } from "../../rubric/scoring";

interface ResultPanelProps {
  simulation: Simulation;
  result: MatterResult;
  readings: Reading[];
  attempts: Attempt[];
  onRetry: () => void;
}

export function ResultPanel({
  simulation,
  result,
  readings,
  attempts,
  onRetry,
}: ResultPanelProps) {
  const band = bandInfo(result.band);

  return (
    <div className="result-layout">
      <section className={`card score-hero score-${band.id}`}>
        <div className="score-dial">
          <span className="score-number">{result.score}</span>
          <span className="score-max">/ 100</span>
        </div>
        <div className="score-copy">
          <span className={`badge band-badge band-${band.id}`}>
            {band.label}
          </span>
          <p className="prose">{band.blurb}</p>
        </div>
      </section>

      <section className="card">
        <span className="eyebrow">How you did, beat by beat</span>
        <ul className="beat-results">
          {result.perBeat.map((b, i) => (
            <li key={b.beatId} className="beat-result-row">
              <span className="beat-result-index">Beat {i + 1}</span>
              <span className="beat-result-title">{b.beatTitle}</span>
              <span className="beat-result-score">{b.result.score}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <span className="eyebrow">Skills profile</span>
        <p className="muted small">
          Your self-assessment across the legal-practice skills this matter
          measured, pooled across every beat.
        </p>
        <ul className="skills-profile">
          {result.perCategory.map((cat) => (
            <li key={cat.category} className="skill-row">
              <span className="skill-label">{cat.label}</span>
              <div className="skill-bar">
                <div
                  className="skill-bar-fill"
                  style={{ width: `${cat.percent ?? 0}%` }}
                />
              </div>
              <span className="skill-pct muted small">
                {cat.percent === null ? "—" : `${cat.percent}%`}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="card">
        <span className="eyebrow">Legal issues this matter trained</span>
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

      {attempts.length > 0 && (
        <section className="card">
          <span className="eyebrow">Attempt history</span>
          <ul className="attempt-history">
            {attempts.map((a) => (
              <li key={a.id}>
                <span className="muted small">
                  {new Date(a.createdAt).toLocaleString()}
                </span>
                <span className="attempt-score">
                  {a.selfScore ?? "—"} / {a.maxScore ?? 100}
                </span>
              </li>
            ))}
          </ul>
        </section>
      )}

      <div className="result-actions">
        <button className="btn btn-ghost" onClick={onRetry}>
          ↺ Run the matter again
        </button>
        <Link className="btn btn-primary" to="/curriculum">
          Back to curriculum →
        </Link>
      </div>
    </div>
  );
}
