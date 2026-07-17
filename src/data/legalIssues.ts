import type { LegalIssueCategory } from "../types";

/**
 * Legal-issue taxonomy. Simulations tag each relevant legal issue to one of
 * these categories so the curriculum can be navigated by issue type and a
 * learner can see which legal muscles a given exercise trains. Categories are
 * framed from a transactional lawyer's document-review perspective.
 */
export const LEGAL_ISSUE_CATEGORIES: LegalIssueCategory[] = [
  {
    id: "transaction-structure",
    label: "Transaction structure",
    description:
      "How the deal is put together — parties, facilities, flow of funds, and how the documents fit together.",
    tracks: [
      "leveraged-finance",
      "structured-finance",
      "private-credit",
      "private-funds",
    ],
  },
  {
    id: "risk-allocation",
    label: "Risk allocation",
    description:
      "Which party bears which risk, and how a provision shifts risk between lender, borrower, sponsor, and agent.",
    tracks: [
      "leveraged-finance",
      "structured-finance",
      "private-credit",
      "private-funds",
    ],
  },
  {
    id: "conditionality",
    label: "Conditionality & deal certainty",
    description:
      "Conditions precedent, certain-funds mechanics, MAC/MAE outs, and what must be true before money moves.",
    tracks: ["leveraged-finance", "private-credit"],
  },
  {
    id: "economic-terms",
    label: "Economic terms & pricing",
    description:
      "Pricing, fees, OID, market flex, and MFN — the money terms and the drafting that implements them.",
    tracks: ["leveraged-finance", "private-credit"],
  },
  {
    id: "covenants",
    label: "Covenants & baskets",
    description:
      "Affirmative, negative, and financial covenants; incremental, restricted-payment, and investment capacity.",
    tracks: ["leveraged-finance", "private-credit"],
  },
  {
    id: "definitions",
    label: "Defined terms",
    description:
      "Definitions that drive the operative provisions — EBITDA, leverage ratios, and other load-bearing terms.",
    tracks: ["leveraged-finance", "private-credit"],
  },
  {
    id: "credit-support",
    label: "Guarantees & collateral",
    description:
      "The credit-support package: guarantees, security, perfection, guarantor coverage, and collateral leakage.",
    tracks: ["leveraged-finance", "structured-finance", "private-credit"],
  },
  {
    id: "ranking-subordination",
    label: "Ranking, subordination & intercreditor",
    description:
      "Lien and payment priority, subordination, standstills, and intercreditor arrangements.",
    tracks: ["leveraged-finance", "structured-finance", "private-credit"],
  },
  {
    id: "events-of-default",
    label: "Representations, defaults & remedies",
    description:
      "Representations, events of default, cure rights, cross-default/acceleration, and enforcement.",
    tracks: ["leveraged-finance", "private-credit"],
  },
  {
    id: "amendments-waivers",
    label: "Amendments & waivers",
    description:
      "Voting thresholds, sacred/affected-lender rights, and amendment or waiver mechanics.",
    tracks: ["leveraged-finance", "private-credit", "private-funds"],
  },
  {
    id: "fund-terms",
    label: "Fund terms & governance",
    description:
      "LPA economics and governance — fees, carry, waterfalls, clawback, key-person, and side-letter/MFN issues.",
    tracks: ["private-funds", "private-credit"],
  },
  {
    id: "securitization-mechanics",
    label: "Securitization & waterfall mechanics",
    description:
      "SPV isolation, true sale, payment waterfalls, triggers, and credit enhancement from a documents perspective.",
    tracks: ["structured-finance"],
  },
  {
    id: "restructuring",
    label: "Restructuring & special situations",
    description:
      "DIP financing, restructuring support agreements, milestones, and liability-management dynamics.",
    tracks: ["leveraged-finance", "private-credit"],
  },
  {
    id: "escalation-process",
    label: "Escalation & process",
    description:
      "Recognizing what must be escalated to a senior lawyer, specialist, or client, and how to frame it.",
    tracks: [
      "leveraged-finance",
      "structured-finance",
      "private-credit",
      "private-funds",
    ],
  },
];

export const LEGAL_ISSUE_BY_ID = Object.fromEntries(
  LEGAL_ISSUE_CATEGORIES.map((c) => [c.id, c]),
) as Record<string, LegalIssueCategory>;
