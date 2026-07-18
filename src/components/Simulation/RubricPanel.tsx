import type { Beat } from "../../types";
import { BAND_LABEL, type ScoreBand } from "../../rubric/scoring";
import { FEEDBACK_CATEGORY_BY_ID } from "../../rubric/feedbackCategories";

const BANDS: ScoreBand[] = ["full", "partial", "none"];

interface RubricPanelProps {
  beat: Beat;
  selections: Record<string, ScoreBand>;
  onSelect: (criterionId: string, band: ScoreBand) => void;
  liveScore: number;
  isLastBeat: boolean;
  saving: boolean;
  onBack: () => void;
  onFinish: () => void;
}

export function RubricPanel({
  beat,
  selections,
  onSelect,
  liveScore,
  isLastBeat,
  saving,
  onBack,
  onFinish,
}: RubricPanelProps) {
  const answered = Object.keys(selections).length;
  const total = beat.rubric.length;
  const allAnswered = answered === total;

  return (
    <div className="rubric-layout">
      <div className="rubric-intro card">
        <span className="eyebrow">Self-assessment · {beat.title}</span>
        <p className="prose small">
          Score your own work for this beat against each criterion, comparing to
          the model. Be honest — the point is the skill, not the number. Each
          criterion maps to a legal-practice skill.
        </p>
        <div className="live-score">
          <span className="muted small">This beat</span>
          <span className="live-score-value">{liveScore}</span>
          <span className="muted small">
            / 100 · {answered}/{total} scored
          </span>
        </div>
      </div>

      <div className="rubric-criteria">
        {beat.rubric.map((c) => {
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
                    <span className="band-name">{BAND_LABEL[band]}</span>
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
          onClick={onFinish}
          disabled={!allAnswered || saving}
        >
          {saving
            ? "Saving…"
            : !allAnswered
              ? `Score all ${total} criteria to continue`
              : isLastBeat
                ? "Finish matter & see results →"
                : "Next beat →"}
        </button>
      </div>
    </div>
  );
}
