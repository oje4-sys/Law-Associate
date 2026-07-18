import type { FeedbackCategoryId, RubricCriterion } from "../types";
import { FEEDBACK_CATEGORY_BY_ID } from "./feedbackCategories";

/**
 * Score at or above which a simulation counts as "completed" for progress
 * tracking (the "proficient" band lower bound).
 */
export const COMPLETION_THRESHOLD = 70;

/** The three self-assessment bands a learner can select per criterion. */
export type ScoreBand = "full" | "partial" | "none";

/** Fraction of a criterion's weight earned at each band. */
export const BAND_FRACTION: Record<ScoreBand, number> = {
  full: 1,
  partial: 0.5,
  none: 0,
};

export const BAND_LABEL: Record<ScoreBand, string> = {
  full: "Fully addressed",
  partial: "Partially addressed",
  none: "Missed",
};

export interface CriterionResult {
  criterion: RubricCriterion;
  band: ScoreBand;
  /** Points earned for this criterion on the normalized 0–100 scale. */
  earned: number;
  /** Maximum points this criterion could contribute (its normalized weight). */
  possible: number;
}

/** A learner's aggregated performance in one legal-practice skill. */
export interface CategoryResult {
  category: FeedbackCategoryId;
  label: string;
  /** Percentage earned within this category, 0–100 (null if not assessed). */
  percent: number | null;
  earned: number;
  possible: number;
}

export interface ScoreResult {
  /** Normalized total score, 0–100, rounded to the nearest integer. */
  score: number;
  /** Always 100 — scores are normalized against total weight. */
  maxScore: number;
  perCriterion: CriterionResult[];
  /** Roll-up by feedback category — the learner's skills profile. */
  perCategory: CategoryResult[];
  band: PerformanceBand;
}

export type PerformanceBand =
  | "exemplary"
  | "proficient"
  | "developing"
  | "needs-work";

export interface PerformanceBandInfo {
  id: PerformanceBand;
  label: string;
  /** Inclusive lower bound on the 0–100 scale. */
  min: number;
  blurb: string;
}

export const PERFORMANCE_BANDS: PerformanceBandInfo[] = [
  {
    id: "exemplary",
    label: "Exemplary",
    min: 85,
    blurb:
      "Caught the critical issues and reasoned like a strong associate. Compare your answer to the model for nuance.",
  },
  {
    id: "proficient",
    label: "Proficient",
    min: 70,
    blurb:
      "Solid work — you got the main points. Review the criteria you scored partial on to sharpen the analysis.",
  },
  {
    id: "developing",
    label: "Developing",
    min: 50,
    blurb:
      "You are on the right track but missed material issues. Re-read the red flags and the model answer, then try again.",
  },
  {
    id: "needs-work",
    label: "Needs work",
    min: 0,
    blurb:
      "Several key issues were missed. Work through the key terms and red flags, study the model answer, and re-attempt.",
  },
];

export function bandForScore(score: number): PerformanceBand {
  const match = PERFORMANCE_BANDS.find((b) => score >= b.min);
  return (match ?? PERFORMANCE_BANDS[PERFORMANCE_BANDS.length - 1]).id;
}

/**
 * Compute a normalized 0–100 score from a learner's self-assessment.
 *
 * Each criterion contributes in proportion to its weight relative to the total
 * weight of all criteria, so rubrics need not sum to any particular number.
 * The band earned (full/partial/none) sets the fraction of that weight earned.
 */
export function scoreRubric(
  criteria: RubricCriterion[],
  selections: Record<string, ScoreBand>,
): ScoreResult {
  const totalWeight = criteria.reduce((sum, c) => sum + c.weight, 0);

  // Guard against an empty or zero-weight rubric.
  if (totalWeight <= 0) {
    return {
      score: 0,
      maxScore: 100,
      perCriterion: [],
      perCategory: [],
      band: "needs-work",
    };
  }

  const perCriterion: CriterionResult[] = criteria.map((criterion) => {
    const band = selections[criterion.id] ?? "none";
    const possible = (criterion.weight / totalWeight) * 100;
    const earned = possible * BAND_FRACTION[band];
    return { criterion, band, earned, possible };
  });

  const rawScore = perCriterion.reduce((sum, r) => sum + r.earned, 0);
  const score = Math.round(rawScore);

  return {
    score,
    maxScore: 100,
    perCriterion,
    perCategory: aggregateByCategory(perCriterion),
    band: bandForScore(score),
  };
}

/** Roll criterion results up into the feedback-category skills profile. */
function aggregateByCategory(perCriterion: CriterionResult[]): CategoryResult[] {
  const buckets = new Map<
    FeedbackCategoryId,
    { earned: number; possible: number }
  >();

  for (const r of perCriterion) {
    const cat = r.criterion.feedbackCategory;
    const bucket = buckets.get(cat) ?? { earned: 0, possible: 0 };
    bucket.earned += r.earned;
    bucket.possible += r.possible;
    buckets.set(cat, bucket);
  }

  return Array.from(buckets.entries()).map(([category, { earned, possible }]) => ({
    category,
    label: FEEDBACK_CATEGORY_BY_ID[category]?.label ?? category,
    percent: possible > 0 ? Math.round((earned / possible) * 100) : null,
    earned,
    possible,
  }));
}

/** Convenience: the performance-band metadata for a computed result. */
export function bandInfo(band: PerformanceBand): PerformanceBandInfo {
  return PERFORMANCE_BANDS.find((b) => b.id === band) ?? PERFORMANCE_BANDS[3];
}

/** A per-beat score paired with the beat it belongs to. */
export interface BeatScore {
  beatId: string;
  beatTitle: string;
  result: ScoreResult;
}

export interface MatterResult {
  /** Overall score: the mean of the beat scores, 0–100. */
  score: number;
  maxScore: number;
  band: PerformanceBand;
  /** Skills profile aggregated across every criterion in every beat. */
  perCategory: CategoryResult[];
  perBeat: BeatScore[];
}

/**
 * Aggregate a matter's per-beat results into one overall score and a combined
 * skills profile. Beats are weighted equally so a long final beat does not
 * dominate a short opening one; the skills profile pools all criteria across
 * beats by category.
 */
export function aggregateMatter(beatScores: BeatScore[]): MatterResult {
  if (beatScores.length === 0) {
    return {
      score: 0,
      maxScore: 100,
      band: "needs-work",
      perCategory: [],
      perBeat: [],
    };
  }

  const score = Math.round(
    beatScores.reduce((sum, b) => sum + b.result.score, 0) / beatScores.length,
  );

  // Pool every criterion result across beats, then re-aggregate by category.
  const allCriteria = beatScores.flatMap((b) => b.result.perCriterion);
  const buckets = new Map<
    FeedbackCategoryId,
    { earned: number; possible: number }
  >();
  for (const r of allCriteria) {
    const cat = r.criterion.feedbackCategory;
    const bucket = buckets.get(cat) ?? { earned: 0, possible: 0 };
    bucket.earned += r.earned;
    bucket.possible += r.possible;
    buckets.set(cat, bucket);
  }
  const perCategory: CategoryResult[] = Array.from(buckets.entries()).map(
    ([category, { earned, possible }]) => ({
      category,
      label: FEEDBACK_CATEGORY_BY_ID[category]?.label ?? category,
      percent: possible > 0 ? Math.round((earned / possible) * 100) : null,
      earned,
      possible,
    }),
  );

  return {
    score,
    maxScore: 100,
    band: bandForScore(score),
    perCategory,
    perBeat: beatScores,
  };
}
