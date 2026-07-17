import type { Simulation } from "../../types";
import type { ScoreBand } from "../../rubric/scoring";
import { FEEDBACK_CATEGORY_BY_ID } from "../../rubric/feedbackCategories";

const BANDS: ScoreBand[] = ["full", "partial", "none"];

interface RubricPanelProps {
  simulation: Simulation;
  selections: Record<string, ScoreBand>;
  onSelect: (criterionId: string, band: ScoreBand) => void;
  liveScore: number;
  onBack: () => void;
  onScore: () => void;
  saving: boolean;
  bandLabels: Record<ScoreBand, string>;
}

export function RubricPanel({
  simulation,
  selections,
  onSelect,
  liveScore,
  onBack,
  onScore,
  saving,
  bandLabels,
}: RubricPanelProps) {
  const answered = Object.keys(selections).length;
  const total = simulation.rubric.length;
  const allAnswered = answered === total;

  return (
    <div className="rubric-layout">
      <div className="rubric-intro card">
        <span className="eyebrow">Self-assessment</span>
        <p className="prose small">
          Score your own work against each criterion, comparing your answer to
          the model. Be honest — the point is to build the skill, not the score.
          Each criterion is tied to a legal-practice skill.
        </p>
        <div className="live-score">
          <span className="muted small">Running score</span>
          <span className="live-score-value">{liveScore}</span>
          <span className="muted small">
            / 100 · {answered}/{total} scored
          </span>
        </div>
      </div>

      <div className="rubric-criteria">
        {simulation.rubric.map((c) => {
          const selected = selections[c.id];
          const skill = FEEDBACK_CATEGORY_BY_ID[c.feedbackCategory];
          return (
            <div key={c.id} className="card rubric-criterion">
              <div className="criterion-head">
                <strong>{c.label}</strong>
                {skill && (
                  <span className="badge badge-skill" title={skill.description}>
                    {skill.label}
                  </span>
                )}
              </div>
              <p className="prose small muted">{c.description}</p>
              <div className="band-options">
                {BANDS.map((band) => (
                  <button
                    key={band}
                    className={
                      "band-option" +
                      (selected === band ? ` band-option--${band}` : "")
                    }
                    onClick={() => onSelect(c.id, band)}
                    aria-pressed={selected === band}
                  >
                    <span className="band-name">{bandLabels[band]}</span>
                    <span className="band-desc">{c.levels[band]}</span>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div className="rubric-actions">
        <button className="btn btn-ghost" onClick={onBack}>
          ← Back to model answer
        </button>
        <button
          className="btn btn-primary"
          onClick={onScore}
          disabled={!allAnswered || saving}
        >
          {saving
            ? "Saving…"
            : allAnswered
              ? "Record attempt & see results →"
              : `Score all ${total} criteria to continue`}
        </button>
      </div>
    </div>
  );
}
