import type { Simulation, SimulationProgress, TrackId } from "../types";
import { TRACKS } from "../data/tracks";
import { SIMULATIONS } from "../data/simulations";

export interface TrackStats {
  trackId: TrackId;
  total: number;
  completed: number;
  inProgress: number;
  /** Average best score across attempted simulations, or null if none. */
  averageBest: number | null;
}

export interface OverallStats {
  totalSimulations: number;
  completed: number;
  inProgress: number;
  notStarted: number;
  averageBest: number | null;
  perTrack: TrackStats[];
}

function averageOf(values: number[]): number | null {
  if (values.length === 0) return null;
  return Math.round(values.reduce((s, v) => s + v, 0) / values.length);
}

export function computeStats(
  progress: Record<string, SimulationProgress>,
  simulations: Simulation[] = SIMULATIONS,
): OverallStats {
  const perTrack: TrackStats[] = TRACKS.map((track) => {
    const sims = simulations.filter((s) => s.track === track.id);
    const rows = sims
      .map((s) => progress[s.id])
      .filter((p): p is SimulationProgress => Boolean(p));

    const completed = rows.filter((p) => p.status === "completed").length;
    const inProgress = rows.filter((p) => p.status === "in_progress").length;
    const bests = rows
      .map((p) => p.bestScore)
      .filter((v): v is number => v !== null);

    return {
      trackId: track.id,
      total: sims.length,
      completed,
      inProgress,
      averageBest: averageOf(bests),
    };
  });

  const allBests = Object.values(progress)
    .map((p) => p.bestScore)
    .filter((v): v is number => v !== null);

  const completed = perTrack.reduce((s, t) => s + t.completed, 0);
  const inProgress = perTrack.reduce((s, t) => s + t.inProgress, 0);
  const totalSimulations = simulations.length;

  return {
    totalSimulations,
    completed,
    inProgress,
    notStarted: totalSimulations - completed - inProgress,
    averageBest: averageOf(allBests),
    perTrack,
  };
}
