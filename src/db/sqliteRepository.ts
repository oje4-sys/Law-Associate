import Database from "@tauri-apps/plugin-sql";
import type {
  Attempt,
  NewAttempt,
  ProgressStatus,
  SimulationProgress,
  TrackId,
} from "../types";
import { COMPLETION_THRESHOLD } from "../rubric/scoring";
import { defaultProgress, type Repository } from "./repository";

const DB_URL = "sqlite:finance_simulator.db";

// Row shapes as returned by the SQL plugin (snake_case columns).
interface ProgressRow {
  simulation_id: string;
  track: TrackId;
  status: ProgressStatus;
  best_score: number | null;
  attempt_count: number;
  last_attempt_at: string | null;
  completed_at: string | null;
}

interface AttemptRow {
  id: number;
  simulation_id: string;
  track: TrackId;
  answer: string;
  self_score: number | null;
  max_score: number | null;
  status: "submitted" | "reviewed";
  created_at: string;
}

function toProgress(row: ProgressRow): SimulationProgress {
  return {
    simulationId: row.simulation_id,
    track: row.track,
    status: row.status,
    bestScore: row.best_score,
    attemptCount: row.attempt_count,
    lastAttemptAt: row.last_attempt_at,
    completedAt: row.completed_at,
  };
}

function toAttempt(row: AttemptRow): Attempt {
  return {
    id: row.id,
    simulationId: row.simulation_id,
    track: row.track,
    answer: row.answer,
    selfScore: row.self_score,
    maxScore: row.max_score,
    status: row.status,
    createdAt: row.created_at,
  };
}

/** Real SQLite persistence via the Tauri SQL plugin. Desktop builds only. */
export class SqliteRepository implements Repository {
  private db: Database | null = null;

  private async conn(): Promise<Database> {
    if (!this.db) {
      // Migrations (schema creation) are registered on the Rust side and run
      // automatically when the database is loaded.
      this.db = await Database.load(DB_URL);
    }
    return this.db;
  }

  async init(): Promise<void> {
    await this.conn();
  }

  async getAllProgress(): Promise<SimulationProgress[]> {
    const db = await this.conn();
    const rows = await db.select<ProgressRow[]>(
      "SELECT * FROM simulation_progress",
    );
    return rows.map(toProgress);
  }

  async getProgress(simulationId: string): Promise<SimulationProgress> {
    const db = await this.conn();
    const rows = await db.select<ProgressRow[]>(
      "SELECT * FROM simulation_progress WHERE simulation_id = $1",
      [simulationId],
    );
    if (rows.length === 0) {
      // Track is unknown until an attempt is recorded; caller can pass it in
      // via markInProgress. Default to leveraged-finance placeholder track.
      return defaultProgress(simulationId, "leveraged-finance");
    }
    return toProgress(rows[0]);
  }

  async markInProgress(simulationId: string, track: TrackId): Promise<void> {
    const db = await this.conn();
    await db.execute(
      `INSERT INTO simulation_progress (simulation_id, track, status)
       VALUES ($1, $2, 'in_progress')
       ON CONFLICT (simulation_id) DO UPDATE SET
         status = CASE
           WHEN simulation_progress.status = 'not_started' THEN 'in_progress'
           ELSE simulation_progress.status
         END`,
      [simulationId, track],
    );
  }

  async recordAttempt(input: NewAttempt): Promise<Attempt> {
    const db = await this.conn();
    const result = await db.execute(
      `INSERT INTO attempts (simulation_id, track, answer, self_score, max_score, status)
       VALUES ($1, $2, $3, $4, $5, 'reviewed')`,
      [
        input.simulationId,
        input.track,
        input.answer,
        input.selfScore,
        input.maxScore,
      ],
    );

    const completed =
      input.selfScore !== null && input.selfScore >= COMPLETION_THRESHOLD;

    await db.execute(
      `INSERT INTO simulation_progress
         (simulation_id, track, status, best_score, attempt_count, last_attempt_at, completed_at)
       VALUES ($1, $2, $3, $4, 1, datetime('now'), $5)
       ON CONFLICT (simulation_id) DO UPDATE SET
         attempt_count   = simulation_progress.attempt_count + 1,
         last_attempt_at = datetime('now'),
         best_score      = CASE
           WHEN simulation_progress.best_score IS NULL THEN excluded.best_score
           WHEN excluded.best_score IS NULL THEN simulation_progress.best_score
           WHEN excluded.best_score > simulation_progress.best_score THEN excluded.best_score
           ELSE simulation_progress.best_score
         END,
         status = CASE
           WHEN $6 = 1 THEN 'completed'
           WHEN simulation_progress.status = 'completed' THEN 'completed'
           ELSE 'in_progress'
         END,
         completed_at = CASE
           WHEN simulation_progress.completed_at IS NOT NULL THEN simulation_progress.completed_at
           WHEN $6 = 1 THEN datetime('now')
           ELSE NULL
         END`,
      [
        input.simulationId,
        input.track,
        completed ? "completed" : "in_progress",
        input.selfScore,
        completed ? new Date().toISOString() : null,
        completed ? 1 : 0,
      ],
    );

    const rows = await db.select<AttemptRow[]>(
      "SELECT * FROM attempts WHERE id = $1",
      [result.lastInsertId],
    );
    return toAttempt(rows[0]);
  }

  async getAttempts(simulationId: string): Promise<Attempt[]> {
    const db = await this.conn();
    const rows = await db.select<AttemptRow[]>(
      "SELECT * FROM attempts WHERE simulation_id = $1 ORDER BY id DESC",
      [simulationId],
    );
    return rows.map(toAttempt);
  }

  async getDisplayName(): Promise<string> {
    const db = await this.conn();
    const rows = await db.select<{ display_name: string }[]>(
      "SELECT display_name FROM user_profile WHERE id = 1",
    );
    return rows[0]?.display_name ?? "Associate";
  }

  async setDisplayName(name: string): Promise<void> {
    const db = await this.conn();
    await db.execute(
      "UPDATE user_profile SET display_name = $1 WHERE id = 1",
      [name],
    );
  }
}
