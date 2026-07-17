import type { Reading } from "../types";

/**
 * Curated reading recommendations. Titles here are generic, descriptive
 * category references (treatises, practice guides, primers) rather than
 * specific proprietary works, so the list is safe, synthetic, and useful as a
 * study scaffold a training team can replace with its preferred sources.
 */
export const READINGS: Reading[] = [
  {
    id: "rd-levfin-primer",
    title: "A Practical Primer on Leveraged Loans and High-Yield Bonds",
    type: "Primer",
    tracks: ["leveraged-finance"],
    difficulty: "foundational",
    summary:
      "Overview of the leveraged-finance product set: term loans A/B, revolvers, bridge facilities, and high-yield notes, and how they fit together in an acquisition financing.",
    whyItMatters:
      "Gives a junior associate the vocabulary and the map of the deal before diving into any single document.",
  },
  {
    id: "rd-commitment-papers",
    title: "Anatomy of Commitment Papers: Commitment Letters, Fee Letters, and Term Sheets",
    type: "Practice Guide",
    tracks: ["leveraged-finance"],
    difficulty: "foundational",
    summary:
      "Walks through the structure of commitment papers, market flex, the 'SunGard' conditionality standard, and certain-funds mechanics.",
    whyItMatters:
      "Commitment papers are where the deal's economics and deal certainty are set. Understanding flex and conditionality early prevents costly surprises.",
  },
  {
    id: "rd-credit-agreement",
    title: "Reading and Negotiating the Credit Agreement",
    type: "Treatise",
    tracks: ["leveraged-finance", "private-credit"],
    difficulty: "intermediate",
    summary:
      "A section-by-section treatment of a syndicated credit agreement: definitions, affirmative and negative covenants, EBITDA, baskets, incremental facilities, and events of default.",
    whyItMatters:
      "The credit agreement is the associate's home document. Knowing how the pieces interlock — especially how EBITDA drives every ratio — is core competence.",
  },
  {
    id: "rd-ebitda-addbacks",
    title: "EBITDA Definitions and Add-Backs: A Field Guide",
    type: "Article",
    tracks: ["leveraged-finance", "private-credit"],
    difficulty: "intermediate",
    summary:
      "Focused treatment of the Consolidated EBITDA definition and the market's most-negotiated add-backs, with typical caps and time limits.",
    whyItMatters:
      "Add-backs quietly move real leverage capacity. This is a high-leverage topic for a junior associate to master early.",
  },
  {
    id: "rd-covenant-trends",
    title: "Covenant-Lite Structures and Documentary Erosion",
    type: "Article",
    tracks: ["leveraged-finance"],
    difficulty: "advanced",
    summary:
      "Surveys the migration from maintenance covenants to incurrence-based protection and the value-leakage mechanics (builder baskets, unrestricted subs, drop-downs).",
    whyItMatters:
      "In cov-lite deals, protection lives in the negative covenants. Understanding leakage paths is essential for lender-side work.",
  },
  {
    id: "rd-liability-management",
    title: "Liability Management Transactions: Drop-Downs and Uptiers",
    type: "Article",
    tracks: ["leveraged-finance", "private-credit"],
    difficulty: "advanced",
    summary:
      "Explains the trap-door/drop-down and uptier/priming maneuvers and the documentary protections that have emerged in response.",
    whyItMatters:
      "These situations have reshaped how lenders draft. Knowing the offense helps an associate build the defense.",
  },
  {
    id: "rd-structured-primer",
    title: "Introduction to Securitization and Structured Finance",
    type: "Primer",
    tracks: ["structured-finance"],
    difficulty: "foundational",
    summary:
      "Covers SPVs, true sale, bankruptcy remoteness, credit enhancement, waterfalls, and the roles of the rating agencies.",
    whyItMatters:
      "Foundational scaffolding for the structured-finance track; introduces the isolation and cash-flow concepts everything else builds on.",
  },
  {
    id: "rd-private-credit",
    title: "Direct Lending and Private Credit Documentation",
    type: "Practice Guide",
    tracks: ["private-credit"],
    difficulty: "intermediate",
    summary:
      "Compares direct-lending unitranche and mezzanine documentation to broadly syndicated terms, including AALs and payment waterfalls.",
    whyItMatters:
      "Private credit is one of the fastest-growing practice areas; understanding how its documents differ from syndicated deals is increasingly essential.",
  },
  {
    id: "rd-funds-formation",
    title: "Private Fund Formation and the LPA",
    type: "Treatise",
    tracks: ["private-funds"],
    difficulty: "intermediate",
    summary:
      "Covers fund structures, the limited partnership agreement, management fees, carried interest, waterfalls, clawbacks, and side letters.",
    whyItMatters:
      "The LPA is the constitutional document of a fund. Associates in the funds track need to read it fluently.",
  },
  {
    id: "rd-intercreditor",
    title: "Intercreditor and Subordination Arrangements",
    type: "Practice Guide",
    tracks: ["leveraged-finance", "structured-finance", "private-credit"],
    difficulty: "advanced",
    summary:
      "Explains first-lien/second-lien and senior/subordinated intercreditor agreements, payment and lien subordination, and standstills.",
    whyItMatters:
      "Ranking is everything when a credit is stressed. Intercreditor mechanics decide who gets paid and who controls enforcement.",
  },
];
