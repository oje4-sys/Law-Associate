# Associate Deal Simulator

A **local-first desktop legal-training simulator** for JD students and incoming
transactional associates in **leveraged finance, structured finance, private
credit & capital solutions, and private funds**.

The platform trains **legal judgment, not investment judgment**, for an
**AI-driven practice** in which the rote work (mechanical review, first drafts,
"duping out" documents) is increasingly automated. What is left — and what is
now scarce — is judgment: knowing what actually matters and why, **supervising
and correcting AI output**, deciding what to escalate, **asking the right
questions when the instruction is thin**, and advising under commercial
constraint.

Each simulation is not a single exercise but a **matter that unfolds over
several beats**. Each beat can put the learner in a different seat:

- **Reason from the raw documents** — you're the first set of eyes.
- **Supervise an AI first-pass draft** — an AI produced a confident, ~80%-right
  review with planted misses, over-flags, and misreads; your job is to catch
  what it got wrong before anyone relies on it.
- **React** — the ask changes mid-matter (a markup arrives, the client concedes
  a point on a live call) and you re-prioritize.

Instructions arrive **deliberately underspecified**, as they do in practice, so
part of the score is knowing what to ask back and what to escalate rather than
proceeding on a wrong assumption. Finance concepts appear only to the extent a
lawyer needs them to do the legal work.

> **All deal scenarios, parties, and document excerpts are entirely fictional
> and synthetic**, written solely for training. Nothing here reflects any real
> client, transaction, template, or firm work product.

## Stack

- **Tauri v2** (Rust shell) — desktop runtime and packaging
- **React 18 + TypeScript** (Vite) — UI
- **SQLite** via `@tauri-apps/plugin-sql` — local learner-progress database
- A **localStorage fallback** so the app runs and is verifiable in a plain
  browser (`npm run dev`) without native compilation

## Getting the desktop app

This is a **downloadable desktop application**, not a website. There are two
ways to get the installer for your computer.

### Option A — download a pre-built installer (no toolchain needed)

A GitHub Actions workflow (`.github/workflows/build-desktop.yml`) builds native
installers for **macOS (Apple Silicon + Intel), Windows, and Linux** on GitHub's
runners. It runs automatically on pushes to the development branch and can also
be started manually from the repo's **Actions** tab ("Build desktop installers"
→ *Run workflow*).

1. Open the repo's **Actions** tab and select the latest "Build desktop
   installers" run.
2. Download the artifact for your platform (`installers-macos-apple-silicon`,
   `installers-windows`, etc.).
3. Install:
   - **macOS**: open the `.dmg` and drag the app to Applications. The build is
     unsigned, so the first launch needs right-click → **Open** (or
     *System Settings → Privacy & Security → Open Anyway*).
   - **Windows**: run the `.msi`/setup `.exe`. Unsigned, so SmartScreen shows
     *"More info → Run anyway."*
   - **Linux**: the `.AppImage` (mark executable and run) or `.deb`.

Pushing a `v*` tag additionally publishes a draft GitHub **Release** with the
installers attached.

### Option B — build it yourself locally

Requires [Node.js](https://nodejs.org) and the
[Rust toolchain](https://rustup.rs) (plus the
[Tauri system prerequisites](https://tauri.app/start/prerequisites/) for your OS):

```bash
npm install
npm run tauri:build     # outputs the installer under src-tauri/target/release/bundle/
```

## Developing

```bash
npm install
npm run dev             # web preview in a browser (localStorage backend) — http://localhost:1420
npm run tauri:dev       # the real desktop app with SQLite, hot-reloading
npm run build           # type-check + production web build
```

App icons are committed under `src-tauri/icons/`. To regenerate them from a new
seed image:

```bash
node scripts/make-icon.mjs           # writes scripts/app-icon.png
npx tauri icon scripts/app-icon.png  # regenerates src-tauri/icons/*
```

## The MVP includes

1. **Dashboard** — progress across all legal-training modules, a skills-aware
   "pick up where you left off" prompt, and per-track completion.
2. **Curriculum map** — four legal-practice tracks with learning objectives and
   a sequenced list of simulations per track.
3. **Simulation player** — a matter that unfolds over beats. For each beat:
   - **Review & draft** — the development (what just happened), the
     deliberately-thin ask, any new synthetic documents, an **AI first-pass
     draft to check** on supervise beats, the task and expected work product,
     and a free-text work-product box that prompts you to surface assumptions
     and questions before diving in.
   - **Model answer** — your draft side-by-side with a worked model; on
     supervise beats, **what the AI got wrong** (missed / over-flagged / wrong /
     misframed); the issues to identify (tagged by severity and major-vs-minor);
     the questions worth raising and what to escalate (tagged by audience).
   - **Self-assess** — score the beat against its rubric; each criterion maps to
     a legal-practice skill.
   - After the last beat, **matter results** — an overall score, performance
     band, a beat-by-beat breakdown, a **skills profile** pooled across every
     beat, the legal issues the matter trained, and attempt history.
4. **Glossary** — finance/deal terms defined for the reviewing lawyer, with a
   search and track filter.
5. **Reading recommendations** — public, educational study references by track.
6. **Seed content** — two fully authored Leveraged Finance matters, drafted to
   prove the model end to end:
   - **Project Delta** (3 beats, spanning all three seats) — a private credit
     term sheet lands at 6pm with a two-line partner email (reason from
     scratch); overnight an AI review tool ran it and you must correct its
     issue list (supervise AI); then the client concedes covenant-lite on a
     live call and you advise, in the moment, on what to hold the line on
     (react).
   - **Project Kestrel** (2 beats) — an amendment & waiver request where the AI
     summary is confidently wrong on the vote and misses the buried pro-rata
     sharing danger (supervise AI); then the client asks how to vote (react).

   The synthetic documents are drafted to read like real instruments (term-sheet
   formatting and defined-term density, amendment recitals and operative
   sections, an internal email, call notes). The remaining tracks and additional
   matters are scaffolded for authoring to this same standard.

## Folder structure

The codebase deliberately separates each concern the brief called out:

```
src/
├── components/            # UI components, grouped by screen
│   ├── Dashboard/
│   ├── Curriculum/
│   ├── Simulation/        # SimulationPlayer (matter runner) + per-beat
│   │                      #   Brief/Review/Rubric panels, Matter result,
│   │                      #   Document + AI-draft blocks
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

- **Simulation** (`src/types`) — a matter: overview, client, role, and an
  ordered list of **beats**, plus matter-level finance concepts, legal issues
  (taxonomy-tagged), and recommended reading.
- **Beat** — one step of the matter: a `seat` (`from-scratch` / `supervise-ai` /
  `react`), the development, the (underspecified) instruction, document
  excerpts, an optional **AI work product** (with the planted `flaws` to catch),
  the task and expected work product, clarifying questions, red flags
  (severity + materiality), escalation points (audience-tagged), a model answer,
  and its own rubric.
- **Legal-issue taxonomy** (`src/data/legalIssues.ts`) — the issue categories
  simulations tag, so the curriculum is navigable by legal skill.
- **Feedback categories** (`src/rubric/feedbackCategories.ts`) — the eleven
  legal-practice skills the platform evaluates (including *asking the right
  questions* and *supervising AI output*); every rubric criterion maps to one,
  and `aggregateMatter` pools them across beats into a per-attempt skills
  profile.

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
