// ---------------------------------------------------------------------------
// Core domain types for the Associate Deal Simulator — a legal training tool.
//
// The platform trains LEGAL judgment for junior transactional associates:
// reading deal documents, spotting legal and drafting issues, understanding
// risk allocation and client incentives, deciding what to escalate, and
// producing useful junior-associate work product. Finance concepts appear only
// to the extent a lawyer needs them to do the legal work.
//
// These types describe seed content (simulations, glossary, readings,
// taxonomies) and the learner-progress records persisted to local SQLite.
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
  | "dip-term-sheet";

/** A synthetic document excerpt shown to the learner during a simulation. */
export interface DocumentExcerpt {
  id: string;
  /** e.g. "Term Sheet — Section 6 (Financial Covenants)". */
  title: string;
  docType: DocType;
  /** Human-readable label for the document type, e.g. "Term Sheet". */
  docTypeLabel: string;
  /** The excerpt body. Plain text; newlines are preserved when rendered. */
  body: string;
}

/** The client the junior associate is working for in this scenario. */
export interface ClientProfile {
  name: string;
  /** e.g. "Private credit fund (direct lender)". */
  type: string;
  /** Which side of the deal the client sits on. */
  side: "lender" | "borrower" | "sponsor" | "agent" | "other";
  /** The client's commercial objective — drives what "good" legal advice is. */
  objective: string;
}

/** A relevant legal issue, anchored to the legal-issue taxonomy. */
export interface LegalIssueRef {
  /** -> LegalIssueCategory.id in the taxonomy. */
  taxonomyId: string;
  /** The specific issue as it appears in this deal. */
  issue: string;
  /** Its legal significance / why a lawyer cares. */
  whyItMatters: string;
}

/** A finance concept the lawyer needs in order to do the legal work here. */
export interface FinanceConcept {
  /** -> GlossaryEntry.id when a glossary entry exists. */
  glossaryId?: string;
  term: string;
  /** Why the associate needs this concept to perform the legal task. */
  relevance: string;
}

/** An issue the learner is expected to spot in the document/scenario. */
export interface RedFlag {
  id: string;
  label: string;
  /** What the associate should notice and its legal consequence. */
  explanation: string;
  severity: "watch" | "material" | "critical";
  /** Trains major-vs-minor judgment: a real issue or a minor drafting point. */
  materiality: "major" | "minor";
}

/** A question the associate should raise, and to whom. */
export interface QuestionToRaise {
  id: string;
  question: string;
  audience: "senior-associate" | "partner" | "specialist-counsel" | "client";
  /** Why raising it matters / what it protects against. */
  rationale: string;
}

/** Global evaluation dimensions; a criterion maps to exactly one. */
export type FeedbackCategoryId =
  | "issue-spotting"
  | "doc-comprehension"
  | "risk-allocation"
  | "materiality"
  | "business-consequences"
  | "escalation"
  | "work-product"
  | "professional-tone"
  | "practical-judgment";

/** A single weighted line item in a simulation's scoring rubric. */
export interface RubricCriterion {
  id: string;
  label: string;
  description: string;
  /** Relative weight; criteria weights are normalized at scoring time. */
  weight: number;
  /** The legal-practice skill this criterion measures. */
  feedbackCategory: FeedbackCategoryId;
  /** Concrete descriptors for each band, used by the self-assessment UI. */
  levels: {
    full: string; // full credit
    partial: string; // half credit
    none: string; // no credit
  };
}

export interface Simulation {
  id: string;
  track: TrackId;
  /** Ordering within a track's curriculum sequence. */
  order: number;
  title: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  /** The kind of legal task, e.g. "Issue list", "Term sheet summary". */
  taskType: string;
  /** The deal setup / factual background. */
  scenario: string;
  client: ClientProfile;
  /** The seat the learner is sitting in for this exercise. */
  role: string;
  /** The assignment as given by a senior associate or partner. */
  seniorInstruction: string;
  documents: DocumentExcerpt[];
  /** What the learner is being asked to do. */
  task: string;
  /** Description of the deliverable's form (issue list, memo, email, etc.). */
  expectedWorkProduct: string;
  legalIssues: LegalIssueRef[];
  financeConcepts: FinanceConcept[];
  redFlags: RedFlag[];
  questionsToRaise: QuestionToRaise[];
  /** A worked "model" response for the learner to compare against. */
  modelAnswer: string;
  rubric: RubricCriterion[];
  /** -> Reading.id; recommended public/educational reading. */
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
  /** How the term shows up in a lawyer's document review. */
  practiceNote?: string;
  seeAlso?: string[];
}

export interface Reading {
  id: string;
  title: string;
  author?: string;
  /** e.g. "Treatise", "Practice Guide", "Primer", "Article", "Public filing". */
  type: string;
  tracks: TrackId[];
  difficulty: Difficulty;
  summary: string;
  /** Why a junior associate should read it. */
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

/** Input shape for recording a new attempt. */
export interface NewAttempt {
  simulationId: string;
  track: TrackId;
  answer: string;
  selfScore: number | null;
  maxScore: number | null;
}
