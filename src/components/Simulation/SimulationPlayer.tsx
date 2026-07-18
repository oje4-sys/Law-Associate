import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getSimulation } from "../../data/simulations";
import { TRACK_BY_ID } from "../../data/tracks";
import { READINGS } from "../../data/readings";
import { useRepository } from "../../context/RepositoryContext";
import {
  aggregateMatter,
  scoreRubric,
  type BeatScore,
  type MatterResult,
  type ScoreBand,
} from "../../rubric/scoring";
import type { Attempt } from "../../types";
import { BriefPanel } from "./BriefPanel";
import { ReviewPanel } from "./ReviewPanel";
import { RubricPanel } from "./RubricPanel";
import { ResultPanel } from "./ResultPanel";

type Phase = "draft" | "review" | "assess";

const SIDE_LABEL = {
  lender: "Lender side",
  borrower: "Borrower side",
  sponsor: "Sponsor side",
  agent: "Agent side",
  other: "Other",
} as const;

export function SimulationPlayer() {
  const { id = "" } = useParams();
  const simulation = getSimulation(id);
  const { markInProgress, recordAttempt, getAttempts } = useRepository();

  const [beatIndex, setBeatIndex] = useState(0);
  const [phase, setPhase] = useState<Phase>("draft");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [selections, setSelections] = useState<
    Record<string, Record<string, ScoreBand>>
  >({});
  const [beatScores, setBeatScores] = useState<BeatScore[]>([]);
  const [matterResult, setMatterResult] = useState<MatterResult | null>(null);
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (simulation) {
      void markInProgress(simulation.id, simulation.track);
      void getAttempts(simulation.id).then(setAttempts);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [simulation?.id]);

  if (!simulation) {
    return (
      <div className="page">
        <div className="empty-state card">
          <h2>Simulation not found</h2>
          <p className="muted">
            We couldn't find that matter. It may not be part of this build yet.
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
  const beat = simulation.beats[beatIndex];
  const beatSelections = selections[beat.id] ?? {};
  const beatResult = scoreRubric(beat.rubric, beatSelections);
  const isLastBeat = beatIndex === simulation.beats.length - 1;

  function setAnswer(value: string) {
    setAnswers((prev) => ({ ...prev, [beat.id]: value }));
  }

  function selectBand(criterionId: string, band: ScoreBand) {
    setSelections((prev) => ({
      ...prev,
      [beat.id]: { ...(prev[beat.id] ?? {}), [criterionId]: band },
    }));
  }

  async function finishBeat() {
    if (!simulation) return;
    const record: BeatScore = {
      beatId: beat.id,
      beatTitle: beat.title,
      result: beatResult,
    };
    const nextScores = [...beatScores, record];

    if (isLastBeat) {
      setSaving(true);
      try {
        const matter = aggregateMatter(nextScores);
        setMatterResult(matter);
        const transcript = simulation.beats
          .map(
            (b, i) =>
              `# Beat ${i + 1}: ${b.title}\n${answers[b.id]?.trim() || "(no answer)"}`,
          )
          .join("\n\n");
        await recordAttempt({
          simulationId: simulation.id,
          track: simulation.track,
          answer: transcript,
          selfScore: matter.score,
          maxScore: matter.maxScore,
        });
        setAttempts(await getAttempts(simulation.id));
      } finally {
        setSaving(false);
      }
    } else {
      setBeatScores(nextScores);
      setBeatIndex((i) => i + 1);
      setPhase("draft");
    }
    window.scrollTo({ top: 0 });
  }

  function handleRetry() {
    setBeatIndex(0);
    setPhase("draft");
    setAnswers({});
    setSelections({});
    setBeatScores([]);
    setMatterResult(null);
    window.scrollTo({ top: 0 });
  }

  return (
    <div className="page sim-page">
      <div className="sim-topbar">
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

      {!matterResult && (
        <section className="card matter-header">
          <div className="matter-header-grid">
            <div>
              <span className="eyebrow">The matter</span>
              <p className="prose small">{simulation.overview}</p>
            </div>
            <div className="matter-client">
              <span className="eyebrow">Client</span>
              <strong>{simulation.client.name}</strong>
              <div className="chip-row">
                <span className="badge badge-side">
                  {SIDE_LABEL[simulation.client.side]}
                </span>
              </div>
              <p className="prose small muted">{simulation.client.type}</p>
              <p className="prose small">
                <strong>Objective:</strong> {simulation.client.objective}
              </p>
            </div>
          </div>
          <p className="prose small role-line">
            <strong>Your seat:</strong> {simulation.role}
          </p>
        </section>
      )}

      {!matterResult && (
        <ol className="stepper beat-stepper" aria-label="Matter beats">
          {simulation.beats.map((b, i) => {
            const active = i === beatIndex;
            const done = i < beatIndex;
            return (
              <li
                key={b.id}
                className={
                  "step" +
                  (active ? " step--active" : "") +
                  (done ? " step--done" : "")
                }
              >
                <span className="step-num">Beat {i + 1}</span>
                <span className="step-title">{b.title}</span>
              </li>
            );
          })}
        </ol>
      )}

      {!matterResult && phase === "draft" && (
        <BriefPanel
          simulation={simulation}
          beat={beat}
          beatNumber={beatIndex + 1}
          totalBeats={simulation.beats.length}
          answer={answers[beat.id] ?? ""}
          onAnswerChange={setAnswer}
          onSubmit={() => {
            setPhase("review");
            window.scrollTo({ top: 0 });
          }}
        />
      )}

      {!matterResult && phase === "review" && (
        <ReviewPanel
          beat={beat}
          answer={answers[beat.id] ?? ""}
          readings={isLastBeat ? readings : []}
          onBack={() => setPhase("draft")}
          onNext={() => {
            setPhase("assess");
            window.scrollTo({ top: 0 });
          }}
        />
      )}

      {!matterResult && phase === "assess" && (
        <RubricPanel
          beat={beat}
          selections={beatSelections}
          onSelect={selectBand}
          liveScore={beatResult.score}
          isLastBeat={isLastBeat}
          saving={saving}
          onBack={() => setPhase("review")}
          onFinish={finishBeat}
        />
      )}

      {matterResult && (
        <ResultPanel
          simulation={simulation}
          result={matterResult}
          readings={readings}
          attempts={attempts}
          onRetry={handleRetry}
        />
      )}
    </div>
  );
}
