import { useEffect, useMemo, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getSimulation } from "../../data/simulations";
import { TRACK_BY_ID } from "../../data/tracks";
import { LEGAL_ISSUE_BY_ID } from "../../data/legalIssues";
import { READINGS } from "../../data/readings";
import { useRepository } from "../../context/RepositoryContext";
import {
  BAND_LABEL,
  bandInfo,
  scoreRubric,
  type ScoreBand,
} from "../../rubric/scoring";
import type { Attempt } from "../../types";
import { BriefPanel } from "./BriefPanel";
import { ReviewPanel } from "./ReviewPanel";
import { RubricPanel } from "./RubricPanel";
import { ResultPanel } from "./ResultPanel";

type Step = "brief" | "model" | "rubric" | "result";

const STEPS: { id: Step; label: string }[] = [
  { id: "brief", label: "1 · Review & draft" },
  { id: "model", label: "2 · Model answer" },
  { id: "rubric", label: "3 · Self-assess" },
  { id: "result", label: "4 · Results" },
];

export function SimulationPlayer() {
  const { id = "" } = useParams();
  const simulation = getSimulation(id);
  const { markInProgress, recordAttempt, getAttempts } = useRepository();

  const [step, setStep] = useState<Step>("brief");
  const [answer, setAnswer] = useState("");
  const [selections, setSelections] = useState<Record<string, ScoreBand>>({});
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [saving, setSaving] = useState(false);

  // Mark the simulation in progress the first time it is opened.
  useEffect(() => {
    if (simulation) {
      void markInProgress(simulation.id, simulation.track);
      void getAttempts(simulation.id).then(setAttempts);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [simulation?.id]);

  const result = useMemo(
    () =>
      simulation ? scoreRubric(simulation.rubric, selections) : null,
    [simulation, selections],
  );

  if (!simulation) {
    return (
      <div className="page">
        <div className="empty-state card">
          <h2>Simulation not found</h2>
          <p className="muted">
            We couldn't find that simulation. It may not be part of this build
            yet.
          </p>
          <Link className="btn btn-primary" to="/curriculum">
            Back to curriculum
          </Link>
        </div>
      </div>
    );
  }

  const track = TRACK_BY_ID[simulation.track];
  const readings = READINGS.filter((r) =>
    simulation.recommendedReadingIds.includes(r.id),
  );
  const issueCategories = simulation.legalIssues
    .map((li) => LEGAL_ISSUE_BY_ID[li.taxonomyId])
    .filter(Boolean);

  async function handleScore() {
    if (!simulation || !result) return;
    setSaving(true);
    try {
      await recordAttempt({
        simulationId: simulation.id,
        track: simulation.track,
        answer,
        selfScore: result.score,
        maxScore: result.maxScore,
      });
      const fresh = await getAttempts(simulation.id);
      setAttempts(fresh);
      setStep("result");
    } finally {
      setSaving(false);
    }
  }

  function handleRetry() {
    setSelections({});
    setAnswer("");
    setStep("brief");
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="page sim-page">
      <div className="sim-topbar">
        <div>
          <Link className="link back-link" to="/curriculum">
            ← Curriculum
          </Link>
          <h1 className="sim-title">{simulation.title}</h1>
          <div className="sim-meta">
            <span className="badge badge-track">{track.shortTitle}</span>
            <span className="badge badge-soft">{simulation.taskType}</span>
            <span className="muted small">
              {simulation.difficulty} · {simulation.estimatedMinutes} min
            </span>
          </div>
        </div>
      </div>

      <ol className="stepper" aria-label="Simulation steps">
        {STEPS.map((s) => {
          const active = s.id === step;
          const idx = STEPS.findIndex((x) => x.id === step);
          const done = STEPS.findIndex((x) => x.id === s.id) < idx;
          return (
            <li
              key={s.id}
              className={
                "step" +
                (active ? " step--active" : "") +
                (done ? " step--done" : "")
              }
            >
              {s.label}
            </li>
          );
        })}
      </ol>

      {step === "brief" && (
        <BriefPanel
          simulation={simulation}
          issueCategories={issueCategories}
          answer={answer}
          onAnswerChange={setAnswer}
          onSubmit={() => {
            setStep("model");
            window.scrollTo({ top: 0 });
          }}
        />
      )}

      {step === "model" && (
        <ReviewPanel
          simulation={simulation}
          answer={answer}
          readings={readings}
          onBack={() => setStep("brief")}
          onNext={() => {
            setStep("rubric");
            window.scrollTo({ top: 0 });
          }}
        />
      )}

      {step === "rubric" && result && (
        <RubricPanel
          simulation={simulation}
          selections={selections}
          onSelect={(criterionId, band) =>
            setSelections((prev) => ({ ...prev, [criterionId]: band }))
          }
          liveScore={result.score}
          onBack={() => setStep("model")}
          onScore={handleScore}
          saving={saving}
          bandLabels={BAND_LABEL}
        />
      )}

      {step === "result" && result && (
        <ResultPanel
          result={result}
          bandInfo={bandInfo(result.band)}
          attempts={attempts}
          onRetry={handleRetry}
        />
      )}
    </div>
  );
}
