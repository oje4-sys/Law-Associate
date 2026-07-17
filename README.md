# Associate Deal Simulator

A **local-first desktop legal-training simulator** for JD students and incoming
transactional associates in **leveraged finance, structured finance, private
credit & capital solutions, and private funds**.

The platform trains **legal judgment, not investment judgment**. Each simulation
puts the learner in a junior associate's seat on a synthetic deal and trains a
specific legal skill: reading deal documents, spotting legal and drafting
issues, assessing risk allocation, understanding client incentives, deciding
what to escalate, and producing useful junior-associate work product. Finance
concepts appear only to the extent a lawyer needs them to do the legal work.

> **All deal scenarios, parties, and document excerpts are entirely fictional
> and synthetic**, written solely for training. Nothing here reflects any real
> client, transaction, template, or firm work product.

## Stack

- **Tauri v2** (Rust shell) — desktop runtime and packaging
- **React 18 + TypeScript** (Vite) — UI
- **SQLite** via `@tauri-apps/plugin-sql` — local learner-progress database
- A **localStorage fallback** so the app runs and is verifiable in a plain
  browser (`npm run dev`) without native compilation

## Running

```bash
npm install

# Web/dev mode — runs the full UI in a browser using the localStorage backend.
npm run dev            # http://localhost:1420

# Desktop mode — real SQLite via Tauri (requires the Rust toolchain + Tauri
# system dependencies for your platform).
npm run tauri:dev

# Type-check + production web build
npm run build
```

App icons for a desktop bundle are generated from a seed image:

```bash
node scripts/make-icon.mjs          # writes scripts/app-icon.png
npx tauri icon scripts/app-icon.png # generates src-tauri/icons/*
```

## The MVP includes

1. **Dashboard** — progress across all legal-training modules, a skills-aware
   "pick up where you left off" prompt, and per-track completion.
2. **Curriculum map** — four legal-practice tracks with learning objectives and
   a sequenced list of simulations per track.
3. **Simulation player** — a four-step flow:
   - **Review & draft** — deal scenario, client identity & objective, your role,
     the senior associate's instruction, synthetic document packet, the task and
     expected work product, finance concepts you may need, the legal issues in
     play, and a free-text work-product box.
   - **Model answer** — your draft side-by-side with a worked model answer, the
     red flags to identify (tagged by severity and major-vs-minor), the
     questions to raise (tagged by audience), the legal issues explained, and
     recommended reading.
   - **Self-assess** — score your work against the rubric; each criterion maps
     to a legal-practice skill.
   - **Results** — normalized score, performance band, a **skills profile**
     rolled up by feedback category, criterion detail, and attempt history.
4. **Glossary** — finance/deal terms defined for the reviewing lawyer, with a
   search and track filter.
5. **Reading recommendations** — public, educational study references by track.
6. **Seed content** — five fully authored Leveraged Finance Legal Practice
   simulations (term-sheet review → issue list; commitment-letter
   conditionality; EBITDA definition review; guarantee/collateral coverage;
   amendment & waiver voting analysis).

## Folder structure

The codebase deliberately separates each concern the brief called out:

```
src/
├── components/            # UI components, grouped by screen
│   ├── Dashboard/
│   ├── Curriculum/
│   ├── Simulation/        # SimulationPlayer + Brief/Review/Rubric/Result panels
│   ├── Glossary/
│   ├── Readings/
│   └── common/
├── data/                  # Seed content (all synthetic)
│   ├── simulations/       # Per-track JSON seed files + typed loader
│   │   └── leveraged-finance.json
│   ├── tracks.ts          # The four legal-practice tracks
│   ├── glossary.ts        # Glossary data
│   ├── readings.ts        # Reading recommendations
│   └── legalIssues.ts     # Legal-issue taxonomy
├── rubric/                # Scoring logic (concern-separated from rubric data)
│   ├── scoring.ts         # Normalized scoring + skills-profile roll-up
│   └── feedbackCategories.ts  # The nine legal-practice evaluation skills
├── db/                    # Database logic
│   ├── repository.ts      # Storage-agnostic Repository interface
│   ├── sqliteRepository.ts# Tauri SQLite implementation (desktop)
│   ├── localRepository.ts # localStorage implementation (browser/dev)
│   ├── schema.sql         # Reference schema (documentation)
│   └── index.ts           # Runtime backend selection
├── context/               # React context wiring progress state to the DB
├── lib/                   # Small helpers (progress stats)
└── types/                 # Shared domain types

src-tauri/                 # Rust/Tauri shell
├── src/lib.rs             # App entry + SQLite migrations (schema source of truth)
├── tauri.conf.json
└── capabilities/
```

## Data model

- **Simulation** (`src/types`) — scenario, client, role, senior instruction,
  document excerpts, task, expected work product, legal issues (taxonomy-tagged),
  finance concepts, red flags (severity + materiality), questions to raise
  (audience-tagged), model answer, rubric, and recommended reading.
- **Legal-issue taxonomy** (`src/data/legalIssues.ts`) — the issue categories
  simulations tag, so the curriculum is navigable by legal skill.
- **Feedback categories** (`src/rubric/feedbackCategories.ts`) — the nine
  legal-practice skills the platform evaluates; every rubric criterion maps to
  one, producing a per-attempt skills profile.

## Database schema

The SQLite schema (source of truth in `src-tauri/src/lib.rs`, documented in
`src/db/schema.sql`, mirrored by the localStorage fallback):

- `user_profile` — the local user.
- `attempts` — every submitted answer with its rubric self-score.
- `simulation_progress` — per-simulation roll-up (status, best score, counts).

## Extending

- **Add simulations**: append to (or add a new) JSON file under
  `src/data/simulations/` and register it in that folder's `index.ts`.
- **Add a track's content**: author simulations tagged with that `track` id;
  the curriculum map and dashboard pick them up automatically.
- **Swap the storage backend**: implement the `Repository` interface in
  `src/db/` and select it in `src/db/index.ts`.
