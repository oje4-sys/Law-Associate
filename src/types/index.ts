// ---------------------------------------------------------------------------
// Core domain types for the Associate Deal Simulator — a legal-judgment tool.
//
// The platform trains the judgment a transactional associate needs in an
// AI-driven practice, where the rote work (producing first drafts, mechanical
// review, "duping out" documents) is increasingly automated. What is left —
// and what is now scarce — is judgment: knowing what actually matters and why,
// supervising and correcting AI output, deciding what to escalate, asking the
// right questions when the instruction is thin, and advising under commercial
// constraint.
//
// A Simulation is therefore not a single exercise but a MATTER that unfolds
// over several BEATS. Each beat can put the learner in a different seat:
// reasoning from the raw documents, supervising an AI-generated first draft, or
// reacting when the ask changes mid-stream. Instructions are deliberately
// underspecified, as they are in practice.
// ---------------------------------------------------------------------------

export type TrackId =
  | "leveraged-finance"
  | "structured-finance"
  | "private-credit"
  | "private-funds";

export type Difficulty = "foundational" | "intermediate" | "advanced";

export interface Track {
  id: TrackId;
  title: string;
  shortTitle: string;
  description: string;
  /** The legal-practice skills a learner should build in this track. */
  learningObjectives: string[];
}

/** Categories of synthetic document excerpts used across simulations. */
export type DocType =
  | "commitment-letter"
  | "fee-letter"
  | "term-sheet"
  | "credit-agreement"
  | "security-agreement"
  | "guarantee"
  | "intercreditor-agreement"
  | "amendment-waiver"
  | "clo-offering-summary"
  | "abs-waterfall-summary"
  | "lpa"
  | "side-letter"
  | "subscription-facility-term-sheet"
  | "restructuring-support-agreement"
  | "dip-term-sheet"
  | "email"
  | "call-notes";

/** A synthetic document excerpt shown to the learner during a beat. */
export interface DocumentExcerpt {
  id: string;
  title: string;
  docType: DocType;
  /** Human-readable label, e.g. "Term Sheet" or "Internal email". */
  docTypeLabel: string;
  /** The excerpt body. Plain text; newlines are preserved when rendered. */
  body: string;
}

/** The client the junior associate is working for in this matter. */
export interface ClientProfile {
  name: string;
  /** e.g. "Private credit fund (direct lender)". */
  type: string;
  side: "lender" | "borrower" | "sponsor" | "agent" | "other";
  /** The client's commercial objective — drives what "good" advice is. */
  objective: string;
}

/** A relevant legal issue, anchored to the legal-issue taxonomy. */
export interface LegalIssueRef {
  /** -> LegalIssueCategory.id in the taxonomy. */
  taxonomyId: string;
  issue: string;
  whyItMatters: string;
}

/** A finance concept the lawyer needs in order to do the legal work here. */
export interface FinanceConcept {
  /** -> GlossaryEntry.id when a glossary entry exists. */
  glossaryId?: string;
  term: string;
  relevance: string;
}

/** A substantive issue the learner is expected to spot. */
export interface RedFlag {
  id: string;
  label: string;
  explanation: string;
  severity: "watch" | "material" | "critical";
  /** Trains major-vs-minor judgment: a real issue or a minor drafting point. */
  materiality: "major" | "minor";
}

/**
 * A clarifying question a strong associate raises BEFORE diving in, because the
 * instruction was underspecified. Trains the instinct to surface ambiguity
 * rather than proceed on a wrong assumption.
 */
export interface ClarifyingPoint {
  id: string;
  question: string;
  /** Why assuming instead of asking is dangerous here. */
  whyItMatters: string;
}

/** Something to escalate, and to whom. */
export interface EscalationPoint {
  id: string;
  point: string;
  audience: "senior-associate" | "partner" | "specialist-counsel" | "client";
  rationale: string;
}

/** How an AI first-pass draft got something wrong — the thing to catch. */
export interface AiFlaw {
  id: string;
  /** missed = failed to flag; over-flagged = flagged a non-issue;
   *  wrong = stated the law/mechanic incorrectly; misframed = right fact,
   *  wrong significance / priority. */
  type: "missed" | "over-flagged" | "wrong" | "misframed";
  label: string;
  explanation: string;
}

/** An AI-generated draft the associate must supervise and correct. */
export interface AiWorkProduct {
  /** e.g. "the firm's AI contract-review assistant". */
  toolName: string;
  title: string;
  /** The draft itself — deliberately ~80% right, with planted problems. */
  body: string;
  /** What is actually wrong with it (revealed at review). */
  flaws: AiFlaw[];
}

/** The seat the learner sits in for a given beat. */
export type BeatSeat = "from-scratch" | "supervise-ai" | "react";

/** One step of an unfolding matter. */
export interface Beat {
  id: string;
  sequence: number;
  title: string;
  seat: BeatSeat;
  /** What just happened to move the matter forward (an email, a markup, a call). */
  development: string;
  /** The ask — deliberately underspecified. */
  instruction: string;
  /** New documents that arrive this beat (may be empty). */
  documents: DocumentExcerpt[];
  /** Present for supervise-ai beats: the AI draft to critique. */
  aiWorkProduct?: AiWorkProduct;
  task: string;
  expectedWorkProduct: string;
  clarifyingQuestions: ClarifyingPoint[];
  redFlags: RedFlag[];
  escalationPoints: EscalationPoint[];
  modelAnswer: string;
  rubric: RubricCriterion[];
}

/** Global evaluation dimensions; a criterion maps to exactly one. */
export type FeedbackCategoryId =
  | "issue-spotting"
  | "doc-comprehension"
  | "risk-allocation"
  | "materiality"
  | "business-consequences"
  | "escalation"
  | "asking-questions"
  | "ai-supervision"
  | "work-product"
  | "professional-tone"
  | "practical-judgment";

/** A single weighted line item in a beat's scoring rubric. */
export interface RubricCriterion {
  id: string;
  label: string;
  description: string;
  weight: number;
  feedbackCategory: FeedbackCategoryId;
  levels: {
    full: string;
    partial: string;
    none: string;
  };
}

/** A Simulation is a matter that unfolds over beats. */
export interface Simulation {
  id: string;
  track: TrackId;
  order: number;
  title: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  /** Short descriptor, e.g. "Unfolding matter · 3 beats". */
  taskType: string;
  /** The deal at a high level. */
  overview: string;
  client: ClientProfile;
  /** The seat the learner is sitting in across the matter. */
  role: string;
  beats: Beat[];
  /** Matter-level supporting reference. */
  financeConcepts: FinanceConcept[];
  legalIssues: LegalIssueRef[];
  recommendedReadingIds: string[];
}

/** A node in the legal-issue taxonomy shared across simulations. */
export interface LegalIssueCategory {
  id: string;
  label: string;
  description: string;
  tracks: TrackId[];
}

export interface GlossaryEntry {
  id: string;
  term: string;
  tracks: TrackId[];
  definition: string;
  practiceNote?: string;
  seeAlso?: string[];
}

export interface Reading {
  id: string;
  title: string;
  author?: string;
  type: string;
  tracks: TrackId[];
  difficulty: Difficulty;
  summary: string;
  whyItMatters: string;
}

// ---------------------------------------------------------------------------
// Persisted learner-progress records (mirror the SQLite schema).
// ---------------------------------------------------------------------------

export type ProgressStatus = "not_started" | "in_progress" | "completed";

export interface SimulationProgress {
  simulationId: string;
  track: TrackId;
  status: ProgressStatus;
  bestScore: number | null;
  attemptCount: number;
  lastAttemptAt: string | null;
  completedAt: string | null;
}

export interface Attempt {
  id: number;
  simulationId: string;
  track: TrackId;
  answer: string;
  selfScore: number | null;
  maxScore: number | null;
  status: "submitted" | "reviewed";
  createdAt: string;
}

export interface NewAttempt {
  simulationId: string;
  track: TrackId;
  answer: string;
  selfScore: number | null;
  maxScore: number | null;
}
