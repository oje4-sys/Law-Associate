import { Link } from "react-router-dom";
import { TRACKS } from "../../data/tracks";
import { simulationsForTrack } from "../../data/simulations";
import { useRepository } from "../../context/RepositoryContext";
import type { ProgressStatus } from "../../types";

const STATUS_LABEL: Record<ProgressStatus, string> = {
  not_started: "Not started",
  in_progress: "In progress",
  completed: "Completed",
};

export function CurriculumMap() {
  const { progress } = useRepository();

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Curriculum map</h1>
          <p className="page-subtitle">
            Four legal-practice tracks. Each simulation puts you in a junior
            associate's seat on a synthetic deal and trains a specific legal
            skill.
          </p>
        </div>
      </header>

      <div className="curriculum-tracks">
        {TRACKS.map((track) => {
          const sims = simulationsForTrack(track.id);
          return (
            <section key={track.id} className="card track-section">
              <div className="track-section-head">
                <div>
                  <h2>{track.title}</h2>
                  <p className="muted track-desc">{track.description}</p>
                </div>
                <span className="badge badge-count">
                  {sims.length} {sims.length === 1 ? "sim" : "sims"}
                </span>
              </div>

              <ul className="objectives">
                {track.learningObjectives.map((o) => (
                  <li key={o}>{o}</li>
                ))}
              </ul>

              {sims.length === 0 ? (
                <div className="track-empty muted small">
                  Simulations for this track are coming soon.
                </div>
              ) : (
                <ol className="sim-list">
                  {sims.map((sim) => {
                    const status =
                      progress[sim.id]?.status ?? "not_started";
                    const best = progress[sim.id]?.bestScore;
                    return (
                      <li key={sim.id} className="sim-list-item">
                        <Link
                          to={`/simulation/${sim.id}`}
                          className="sim-list-link"
                        >
                          <span className="sim-order">{sim.order}</span>
                          <span className="sim-list-body">
                            <span className="sim-list-title">{sim.title}</span>
                            <span className="muted small">
                              {sim.taskType} · {sim.difficulty} ·{" "}
                              {sim.estimatedMinutes} min
                            </span>
                          </span>
                          <span className="sim-list-status">
                            <span className={`status-pill status-${status}`}>
                              {STATUS_LABEL[status]}
                            </span>
                            {typeof best === "number" && (
                              <span className="muted small">best {best}</span>
                            )}
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ol>
              )}
            </section>
          );
        })}
      </div>
    </div>
  );
}
