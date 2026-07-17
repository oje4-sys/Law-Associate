-- Reference schema for the local learner-progress database.
--
-- This file documents the SQLite schema for readers. The authoritative,
-- executed version lives in the Tauri migration at
-- `src-tauri/src/lib.rs` (version 1). The localStorage fallback in
-- `localRepository.ts` mirrors these same tables and columns. Keep all three
-- in sync when the schema changes.

CREATE TABLE IF NOT EXISTS user_profile (
    id           INTEGER PRIMARY KEY CHECK (id = 1),
    display_name TEXT NOT NULL DEFAULT 'Associate',
    created_at   TEXT NOT NULL DEFAULT (datetime('now'))
);

-- Every submitted answer, with the learner's rubric self-assessment.
CREATE TABLE IF NOT EXISTS attempts (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    simulation_id TEXT NOT NULL,
    track         TEXT NOT NULL,
    answer        TEXT NOT NULL,
    self_score    INTEGER,           -- normalized 0..100, null until scored
    max_score     INTEGER,           -- always 100 when scored
    status        TEXT NOT NULL DEFAULT 'submitted', -- submitted | reviewed
    created_at    TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE INDEX IF NOT EXISTS idx_attempts_simulation ON attempts (simulation_id);

-- Roll-up progress per simulation, maintained as attempts are recorded.
CREATE TABLE IF NOT EXISTS simulation_progress (
    simulation_id   TEXT PRIMARY KEY,
    track           TEXT NOT NULL,
    status          TEXT NOT NULL DEFAULT 'not_started', -- not_started | in_progress | completed
    best_score      INTEGER,
    attempt_count   INTEGER NOT NULL DEFAULT 0,
    last_attempt_at TEXT,
    completed_at    TEXT
);

CREATE INDEX IF NOT EXISTS idx_progress_track ON simulation_progress (track);
