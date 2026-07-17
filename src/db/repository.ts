import type {
  Attempt,
  NewAttempt,
  SimulationProgress,
  TrackId,
} from "../types";

/**
 * Persistence contract for learner data. Two implementations satisfy it:
 *
 *  - {@link SqliteRepository} — real SQLite via the Tauri SQL plugin (desktop).
 *  - {@link LocalRepository} — browser localStorage (dev / web preview).
 *
 * The rest of the app depends only on this interface, so the storage backend is
 * a single swap in `db/index.ts`.
 */
export interface Repository {
  /** Run any one-time initialization (open connection, ensure schema). */
  init(): Promise<void>;

  /** Progress across all simulations. */
  getAllProgress(): Promise<SimulationProgress[]>;

  /** Progress for a single simulation, or a default not_started record. */
  getProgress(simulationId: string): Promise<SimulationProgress>;

  /**
   * Record a submitted attempt. Updates the simulation's progress row
   * (attempt count, best score, status) and returns the persisted attempt.
   */
  recordAttempt(input: NewAttempt): Promise<Attempt>;

  /** Attempts for a simulation, newest first. */
  getAttempts(simulationId: string): Promise<Attempt[]>;

  /** Mark a simulation in_progress the first time it is opened. */
  markInProgress(simulationId: string, track: TrackId): Promise<void>;

  /** The local user's display name. */
  getDisplayName(): Promise<string>;
  setDisplayName(name: string): Promise<void>;
}

/** A not-yet-started progress record for a simulation. */
export function defaultProgress(
  simulationId: string,
  track: TrackId,
): SimulationProgress {
  return {
    simulationId,
    track,
    status: "not_started",
    bestScore: null,
    attemptCount: 0,
    lastAttemptAt: null,
    completedAt: null,
  };
}
