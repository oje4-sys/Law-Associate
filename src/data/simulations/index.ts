import type { Simulation, TrackId } from "../../types";
import leveragedFinance from "./leveraged-finance.json";

interface SeedFile {
  track: TrackId;
  note: string;
  simulations: Simulation[];
}

// Each track's simulations live in their own JSON seed file. Only leveraged
// finance ships with content in this MVP; add more seed files here as the
// other tracks are authored.
const SEED_FILES: SeedFile[] = [leveragedFinance as SeedFile];

export const SIMULATIONS: Simulation[] = SEED_FILES.flatMap(
  (file) => file.simulations,
).sort((a, b) => a.order - b.order);

export const SIMULATIONS_BY_ID = Object.fromEntries(
  SIMULATIONS.map((s) => [s.id, s]),
) as Record<string, Simulation>;

export function simulationsForTrack(track: TrackId): Simulation[] {
  return SIMULATIONS.filter((s) => s.track === track).sort(
    (a, b) => a.order - b.order,
  );
}

export function getSimulation(id: string): Simulation | undefined {
  return SIMULATIONS_BY_ID[id];
}
