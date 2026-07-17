import { useMemo, useState } from "react";
import { READINGS } from "../../data/readings";
import { TRACKS, TRACK_BY_ID } from "../../data/tracks";
import type { TrackId } from "../../types";

export function ReadingsPage() {
  const [track, setTrack] = useState<TrackId | "all">("all");

  const readings = useMemo(() => {
    return READINGS.filter(
      (r) => track === "all" || r.tracks.includes(track),
    );
  }, [track]);

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Reading recommendations</h1>
          <p className="page-subtitle">
            Public, educational reading to build the legal and finance
            background behind the simulations. Categories are generic study
            references — replace with your team's preferred sources.
          </p>
        </div>
      </header>

      <div className="filter-row">
        <button
          className={"chip" + (track === "all" ? " chip--active" : "")}
          onClick={() => setTrack("all")}
        >
          All tracks
        </button>
        {TRACKS.map((t) => (
          <button
            key={t.id}
            className={"chip" + (track === t.id ? " chip--active" : "")}
            onClick={() => setTrack(t.id)}
          >
            {t.shortTitle}
          </button>
        ))}
      </div>

      <div className="readings-list">
        {readings.map((r) => (
          <article key={r.id} className="card reading-card">
            <div className="reading-head">
              <h3>{r.title}</h3>
              <span className="badge badge-soft">{r.type}</span>
            </div>
            {r.author && <p className="muted small">{r.author}</p>}
            <p className="prose small">{r.summary}</p>
            <p className="prose small why-matters">
              <strong>Why it matters:</strong> {r.whyItMatters}
            </p>
            <div className="chip-row">
              <span className={`badge diff diff-${r.difficulty}`}>
                {r.difficulty}
              </span>
              {r.tracks.map((tid) => (
                <span key={tid} className="badge badge-issue">
                  {TRACK_BY_ID[tid].shortTitle}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
