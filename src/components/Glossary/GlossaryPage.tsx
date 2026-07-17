import { useMemo, useState } from "react";
import { GLOSSARY, GLOSSARY_BY_ID } from "../../data/glossary";
import { TRACKS, TRACK_BY_ID } from "../../data/tracks";
import type { TrackId } from "../../types";

export function GlossaryPage() {
  const [query, setQuery] = useState("");
  const [track, setTrack] = useState<TrackId | "all">("all");

  const entries = useMemo(() => {
    const q = query.trim().toLowerCase();
    return GLOSSARY.filter((e) => {
      const matchesTrack = track === "all" || e.tracks.includes(track);
      const matchesQuery =
        !q ||
        e.term.toLowerCase().includes(q) ||
        e.definition.toLowerCase().includes(q);
      return matchesTrack && matchesQuery;
    }).sort((a, b) => a.term.localeCompare(b.term));
  }, [query, track]);

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>Glossary</h1>
          <p className="page-subtitle">
            Finance and deal terms, defined for the reviewing lawyer — what the
            term means and how it shows up in document review.
          </p>
        </div>
      </header>

      <div className="toolbar">
        <input
          className="search-input"
          type="search"
          placeholder="Search terms…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <div className="filter-row">
          <button
            className={"chip" + (track === "all" ? " chip--active" : "")}
            onClick={() => setTrack("all")}
          >
            All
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
      </div>

      <p className="muted small results-count">
        {entries.length} {entries.length === 1 ? "term" : "terms"}
      </p>

      <div className="glossary-grid">
        {entries.map((entry) => (
          <article key={entry.id} className="card glossary-entry">
            <h3>{entry.term}</h3>
            <div className="chip-row">
              {entry.tracks.map((tid) => (
                <span key={tid} className="badge badge-soft">
                  {TRACK_BY_ID[tid].shortTitle}
                </span>
              ))}
            </div>
            <p className="prose small">{entry.definition}</p>
            {entry.practiceNote && (
              <p className="prose small practice-note">
                <strong>In practice:</strong> {entry.practiceNote}
              </p>
            )}
            {entry.seeAlso && entry.seeAlso.length > 0 && (
              <p className="muted small see-also">
                See also:{" "}
                {entry.seeAlso
                  .map((id) => GLOSSARY_BY_ID[id]?.term)
                  .filter(Boolean)
                  .join(", ")}
              </p>
            )}
          </article>
        ))}
      </div>
    </div>
  );
}
