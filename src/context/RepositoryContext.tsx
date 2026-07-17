import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { getRepository, type Repository } from "../db";
import type { NewAttempt, SimulationProgress } from "../types";

interface RepositoryContextValue {
  ready: boolean;
  displayName: string;
  setDisplayName: (name: string) => Promise<void>;
  /** All progress rows, keyed by simulation id. */
  progress: Record<string, SimulationProgress>;
  markInProgress: Repository["markInProgress"];
  recordAttempt: (input: NewAttempt) => Promise<void>;
  getAttempts: Repository["getAttempts"];
}

const RepositoryContext = createContext<RepositoryContextValue | null>(null);

export function RepositoryProvider({ children }: { children: ReactNode }) {
  const [repo, setRepo] = useState<Repository | null>(null);
  const [ready, setReady] = useState(false);
  const [displayName, setDisplayNameState] = useState("Associate");
  const [progress, setProgress] = useState<Record<string, SimulationProgress>>(
    {},
  );

  const refreshProgress = useCallback(async (r: Repository) => {
    const rows = await r.getAllProgress();
    setProgress(Object.fromEntries(rows.map((row) => [row.simulationId, row])));
  }, []);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const r = await getRepository();
      if (cancelled) return;
      setRepo(r);
      const [name] = await Promise.all([r.getDisplayName()]);
      await refreshProgress(r);
      if (cancelled) return;
      setDisplayNameState(name);
      setReady(true);
    })();
    return () => {
      cancelled = true;
    };
  }, [refreshProgress]);

  const setDisplayName = useCallback(
    async (name: string) => {
      if (!repo) return;
      await repo.setDisplayName(name);
      setDisplayNameState(name);
    },
    [repo],
  );

  const markInProgress = useCallback<Repository["markInProgress"]>(
    async (simulationId, track) => {
      if (!repo) return;
      await repo.markInProgress(simulationId, track);
      await refreshProgress(repo);
    },
    [repo, refreshProgress],
  );

  const recordAttempt = useCallback(
    async (input: NewAttempt) => {
      if (!repo) return;
      await repo.recordAttempt(input);
      await refreshProgress(repo);
    },
    [repo, refreshProgress],
  );

  const getAttempts = useCallback<Repository["getAttempts"]>(
    async (simulationId) => {
      if (!repo) return [];
      return repo.getAttempts(simulationId);
    },
    [repo],
  );

  const value = useMemo<RepositoryContextValue>(
    () => ({
      ready,
      displayName,
      setDisplayName,
      progress,
      markInProgress,
      recordAttempt,
      getAttempts,
    }),
    [
      ready,
      displayName,
      setDisplayName,
      progress,
      markInProgress,
      recordAttempt,
      getAttempts,
    ],
  );

  return (
    <RepositoryContext.Provider value={value}>
      {children}
    </RepositoryContext.Provider>
  );
}

export function useRepository(): RepositoryContextValue {
  const ctx = useContext(RepositoryContext);
  if (!ctx) {
    throw new Error("useRepository must be used within a RepositoryProvider");
  }
  return ctx;
}
