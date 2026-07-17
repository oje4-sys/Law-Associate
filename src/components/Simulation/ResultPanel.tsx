import { Link } from "react-router-dom";
import type { Attempt } from "../../types";
import {
  BAND_LABEL,
  type PerformanceBandInfo,
  type ScoreResult,
} from "../../rubric/scoring";

interface ResultPanelProps {
  result: ScoreResult;
  bandInfo: PerformanceBandInfo;
  attempts: Attempt[];
  onRetry: () => void;
}

export function ResultPanel({
  result,
  bandInfo,
  attempts,
  onRetry,
}: ResultPanelProps) {
  return (
    <div className="result-layout">
      <section className={`card score-hero score-${bandInfo.id}`}>
        <div className="score-dial">
          <span className="score-number">{result.score}</span>
          <span className="score-max">/ 100</span>
        </div>
        <div className="score-copy">
          <span className={`badge band-badge band-${bandInfo.id}`}>
            {bandInfo.label}
          </span>
          <p className="prose">{bandInfo.blurb}</p>
        </div>
      </section>

      <section className="card">
        <span className="eyebrow">Skills profile</span>
        <p className="muted small">
          How your self-assessment breaks down across the legal-practice skills
          this exercise measures.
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
        <span className="eyebrow">Criterion detail</span>
        <ul className="criterion-results">
          {result.perCriterion.map((r) => (
            <li key={r.criterion.id} className="criterion-result-row">
              <span className={`dot dot-${r.band}`} aria-hidden />
              <div>
                <strong>{r.criterion.label}</strong>
                <span className="muted small"> — {BAND_LABEL[r.band]}</span>
              </div>
              <span className="muted small criterion-points">
                {Math.round(r.earned)}/{Math.round(r.possible)}
              </span>
            </li>
          ))}
        </ul>
      </section>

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
          ↺ Try again
        </button>
        <Link className="btn btn-primary" to="/curriculum">
          Back to curriculum →
        </Link>
      </div>
    </div>
  );
}
