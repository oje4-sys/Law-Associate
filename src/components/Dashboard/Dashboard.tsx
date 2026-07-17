import { Link } from "react-router-dom";
import { useRepository } from "../../context/RepositoryContext";
import { TRACKS, TRACK_BY_ID } from "../../data/tracks";
import { SIMULATIONS, simulationsForTrack } from "../../data/simulations";
import { computeStats } from "../../lib/progressStats";
import { ProgressBar } from "../common/ProgressBar";

export function Dashboard() {
  const { displayName, progress } = useRepository();
  const stats = computeStats(progress);

  // Suggest the next not-yet-completed simulation in curriculum order.
  const nextSim = SIMULATIONS.find(
    (s) => (progress[s.id]?.status ?? "not_started") !== "completed",
  );

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Welcome back, {displayName}</h1>
          <p className="page-subtitle">
            Your leveraged finance, structured finance, private credit, and
            private funds training at a glance.
          </p>
        </div>
      </header>

      <section className="stat-grid" aria-label="Overall progress">
        <StatCard
          label="Simulations completed"
          value={`${stats.completed}`}
          sub={`of ${stats.totalSimulations} available`}
        />
        <StatCard
          label="In progress"
          value={`${stats.inProgress}`}
          sub="started, not yet completed"
        />
        <StatCard
          label="Average best score"
          value={stats.averageBest === null ? "—" : `${stats.averageBest}`}
          sub="across attempted work"
        />
        <StatCard
          label="Not started"
          value={`${stats.notStarted}`}
          sub="waiting for you"
        />
      </section>

      {nextSim && (
        <section className="next-up card">
          <div>
            <span className="eyebrow">Pick up where you left off</span>
            <h2>{nextSim.title}</h2>
            <p className="muted">
              {TRACK_BY_ID[nextSim.track].title} · {nextSim.difficulty} ·{" "}
              {nextSim.estimatedMinutes} min
            </p>
          </div>
          <Link className="btn btn-primary" to={`/simulation/${nextSim.id}`}>
            {progress[nextSim.id]?.status === "in_progress"
              ? "Resume"
              : "Start"}{" "}
            simulation →
          </Link>
        </section>
      )}

      <section>
        <h2 className="section-title">Progress by track</h2>
        <div className="track-progress-grid">
          {TRACKS.map((track) => {
            const t = stats.perTrack.find((p) => p.trackId === track.id)!;
            const sims = simulationsForTrack(track.id);
            const hasContent = sims.length > 0;
            return (
              <article key={track.id} className="card track-card">
                <div className="track-card-head">
                  <h3>{track.title}</h3>
                  {!hasContent && (
                    <span className="badge badge-soft">Coming soon</span>
                  )}
                </div>
                <p className="muted track-desc">{track.description}</p>
                <ProgressBar
                  value={t.completed}
                  max={Math.max(t.total, 1)}
                  label={`${track.title} progress`}
                />
                <div className="track-card-foot">
                  <span className="muted small">
                    {hasContent
                      ? `${t.completed}/${t.total} complete`
                      : "No simulations yet"}
                    {t.averageBest !== null && ` · avg ${t.averageBest}`}
                  </span>
                  <Link className="link" to="/curriculum">
                    View →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}

function StatCard({
  label,
  value,
  sub,
}: {
  label: string;
  value: string;
  sub: string;
}) {
  return (
    <div className="card stat-card">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      <span className="stat-sub muted small">{sub}</span>
    </div>
  );
}
