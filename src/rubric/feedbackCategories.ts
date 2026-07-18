import type { FeedbackCategoryId } from "../types";

export interface FeedbackCategory {
  id: FeedbackCategoryId;
  label: string;
  /** What this legal-practice skill measures. */
  description: string;
}

/**
 * The nine legal-practice skills the platform evaluates. Every rubric
 * criterion maps to exactly one of these, so a learner's results can be rolled
 * up into a skills profile rather than a single opaque number.
 */
export const FEEDBACK_CATEGORIES: FeedbackCategory[] = [
  {
    id: "issue-spotting",
    label: "Legal issue spotting",
    description:
      "Finding the legal and drafting issues that actually matter in the documents.",
  },
  {
    id: "doc-comprehension",
    label: "Document comprehension",
    description:
      "Reading deal documents accurately and understanding how the provisions operate.",
  },
  {
    id: "risk-allocation",
    label: "Risk allocation",
    description:
      "Understanding how a provision shifts risk between the parties and who bears it.",
  },
  {
    id: "materiality",
    label: "Major vs. minor",
    description:
      "Distinguishing deal-critical issues from minor drafting or cleanup points.",
  },
  {
    id: "business-consequences",
    label: "Business consequences",
    description:
      "Explaining the commercial consequence of a legal point in terms a client understands.",
  },
  {
    id: "escalation",
    label: "Escalation judgment",
    description:
      "Knowing what to raise with a senior associate, partner, specialist, or client.",
  },
  {
    id: "asking-questions",
    label: "Asking the right questions",
    description:
      "Surfacing ambiguity in a thin instruction instead of proceeding on a wrong assumption.",
  },
  {
    id: "ai-supervision",
    label: "Supervising AI output",
    description:
      "Catching what an AI first-pass draft misses, over-flags, or gets subtly wrong before relying on it.",
  },
  {
    id: "work-product",
    label: "Work product quality",
    description:
      "Producing clear, well-organized, genuinely useful junior-associate work product.",
  },
  {
    id: "professional-tone",
    label: "Professional tone",
    description:
      "Writing in an appropriate, precise, and professional register.",
  },
  {
    id: "practical-judgment",
    label: "Practical judgment",
    description:
      "Exercising sound practical judgment about how to advance the client's objective.",
  },
];

export const FEEDBACK_CATEGORY_BY_ID = Object.fromEntries(
  FEEDBACK_CATEGORIES.map((c) => [c.id, c]),
) as Record<FeedbackCategoryId, FeedbackCategory>;
