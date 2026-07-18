import type {
  Attempt,
  NewAttempt,
  SimulationProgress,
  TrackId,
} from "../types";
import { COMPLETION_THRESHOLD } from "../rubric/scoring";
import { defaultProgress, type Repository } from "./repository";

/**
 * Browser/dev fallback that mirrors the SQLite schema in localStorage. Used
 * when the app runs outside the Tauri runtime (e.g. `npm run dev` in a browser
 * for development and verification). The desktop build uses
 * {@link SqliteRepository} instead. Behavior is kept identical so the rest of
 * the app cannot tell the difference.
 */

const KEYS = {
  attempts: "fs.attempts",
  progress: "fs.progress",
  profile: "fs.profile",
  attemptSeq: "fs.attemptSeq",
} as const;

// In-memory fallback used when localStorage is unavailable (e.g. a sandboxed
// frame or privacy mode). Keeps the app fully functional for the session even
// if nothing can be persisted to disk.
const memory = new Map<string, string>();

function getRaw(key: string): string | null {
  try {
    return localStorage.getItem(key);
  } catch {
    return memory.get(key) ?? null;
  }
}

function setRaw(key: string, value: string): void {
  try {
    localStorage.setItem(key, value);
  } catch {
    memory.set(key, value);
  }
}

function read<T>(key: string, fallback: T): T {
  try {
    const raw = getRaw(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write(key: string, value: unknown): void {
  setRaw(key, JSON.stringify(value));
}

export class LocalRepository implements Repository {
  async init(): Promise<void> {
    if (getRaw(KEYS.profile) === null) {
      write(KEYS.profile, { displayName: "Associate" });
    }
  }

  private allProgress(): Record<string, SimulationProgress> {
    return read<Record<string, SimulationProgress>>(KEYS.progress, {});
  }

  private allAttempts(): Attempt[] {
    return read<Attempt[]>(KEYS.attempts, []);
  }

  async getAllProgress(): Promise<SimulationProgress[]> {
    return Object.values(this.allProgress());
  }

  async getProgress(simulationId: string): Promise<SimulationProgress> {
    const existing = this.allProgress()[simulationId];
    return existing ?? defaultProgress(simulationId, "leveraged-finance");
  }

  async markInProgress(simulationId: string, track: TrackId): Promise<void> {
    const progress = this.allProgress();
    const current = progress[simulationId];
    if (!current) {
      progress[simulationId] = {
        ...defaultProgress(simulationId, track),
        status: "in_progress",
      };
    } else if (current.status === "not_started") {
      progress[simulationId] = { ...current, status: "in_progress" };
    }
    write(KEYS.progress, progress);
  }

  async recordAttempt(input: NewAttempt): Promise<Attempt> {
    const seq = read<number>(KEYS.attemptSeq, 0) + 1;
    write(KEYS.attemptSeq, seq);

    const attempt: Attempt = {
      id: seq,
      simulationId: input.simulationId,
      track: input.track,
      answer: input.answer,
      selfScore: input.selfScore,
      maxScore: input.maxScore,
      status: "reviewed",
      createdAt: new Date().toISOString(),
    };

    const attempts = this.allAttempts();
    attempts.push(attempt);
    write(KEYS.attempts, attempts);

    // Update roll-up progress, mirroring the SQLite upsert logic.
    const progress = this.allProgress();
    const prev =
      progress[input.simulationId] ??
      defaultProgress(input.simulationId, input.track);

    const completed =
      input.selfScore !== null && input.selfScore >= COMPLETION_THRESHOLD;

    const bestScore =
      prev.bestScore === null
        ? input.selfScore
        : input.selfScore === null
          ? prev.bestScore
          : Math.max(prev.bestScore, input.selfScore);

    const nowCompleted = prev.status === "completed" || completed;

    progress[input.simulationId] = {
      simulationId: input.simulationId,
      track: input.track,
      status: nowCompleted ? "completed" : "in_progress",
      bestScore,
      attemptCount: prev.attemptCount + 1,
      lastAttemptAt: attempt.createdAt,
      completedAt:
        prev.completedAt ?? (completed ? attempt.createdAt : null),
    };
    write(KEYS.progress, progress);

    return attempt;
  }

  async getAttempts(simulationId: string): Promise<Attempt[]> {
    return this.allAttempts()
      .filter((a) => a.simulationId === simulationId)
      .sort((a, b) => b.id - a.id);
  }

  async getDisplayName(): Promise<string> {
    return read<{ displayName: string }>(KEYS.profile, {
      displayName: "Associate",
    }).displayName;
  }

  async setDisplayName(name: string): Promise<void> {
    write(KEYS.profile, { displayName: name });
  }
}
