use tauri_plugin_sql::{Migration, MigrationKind};

/// Database migrations. The SQLite schema defined here is the source of truth
/// for the desktop build. The browser/dev fallback store in
/// `src/db/localRepository.ts` mirrors these same tables and columns.
fn migrations() -> Vec<Migration> {
    vec![Migration {
        version: 1,
        description: "create core learning-progress schema",
        sql: r#"
            CREATE TABLE IF NOT EXISTS user_profile (
                id           INTEGER PRIMARY KEY CHECK (id = 1),
                display_name TEXT NOT NULL DEFAULT 'Associate',
                created_at   TEXT NOT NULL DEFAULT (datetime('now'))
            );

            INSERT OR IGNORE INTO user_profile (id, display_name) VALUES (1, 'Associate');

            CREATE TABLE IF NOT EXISTS attempts (
                id            INTEGER PRIMARY KEY AUTOINCREMENT,
                simulation_id TEXT NOT NULL,
                track         TEXT NOT NULL,
                answer        TEXT NOT NULL,
                self_score    INTEGER,
                max_score     INTEGER,
                status        TEXT NOT NULL DEFAULT 'submitted',
                created_at    TEXT NOT NULL DEFAULT (datetime('now'))
            );

            CREATE INDEX IF NOT EXISTS idx_attempts_simulation
                ON attempts (simulation_id);

            CREATE TABLE IF NOT EXISTS simulation_progress (
                simulation_id   TEXT PRIMARY KEY,
                track           TEXT NOT NULL,
                status          TEXT NOT NULL DEFAULT 'not_started',
                best_score      INTEGER,
                attempt_count   INTEGER NOT NULL DEFAULT 0,
                last_attempt_at TEXT,
                completed_at    TEXT
            );

            CREATE INDEX IF NOT EXISTS idx_progress_track
                ON simulation_progress (track);
        "#,
        kind: MigrationKind::Up,
    }]
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(
            tauri_plugin_sql::Builder::default()
                .add_migrations("sqlite:finance_simulator.db", migrations())
                .build(),
        )
        .run(tauri::generate_context!())
        .expect("error while running finance-simulator application");
}
