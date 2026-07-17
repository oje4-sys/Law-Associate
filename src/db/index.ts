import type { Repository } from "./repository";
import { LocalRepository } from "./localRepository";

export type { Repository } from "./repository";

/**
 * True when running inside the Tauri desktop runtime (as opposed to a plain
 * browser during `npm run dev`). Tauri injects globals we can feature-detect.
 */
function isTauri(): boolean {
  return (
    typeof window !== "undefined" &&
    ("__TAURI_INTERNALS__" in window || "__TAURI__" in window)
  );
}

let instance: Repository | null = null;

/**
 * Return the process-wide repository, constructing it on first use. Uses real
 * SQLite under Tauri and a localStorage fallback in the browser. The SQLite
 * implementation is imported lazily so the `@tauri-apps/plugin-sql` module is
 * never evaluated in a plain browser, where it would fail to resolve the
 * native bridge.
 */
export async function getRepository(): Promise<Repository> {
  if (instance) return instance;

  if (isTauri()) {
    const { SqliteRepository } = await import("./sqliteRepository");
    instance = new SqliteRepository();
  } else {
    instance = new LocalRepository();
  }

  await instance.init();
  return instance;
}
