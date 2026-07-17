import type { Track } from "../types";

/**
 * The four legal-practice tracks. Each teaches finance only to the extent a
 * transactional associate needs it to do the legal work: understand the
 * structure, read the documents, spot issues, assess risk allocation, grasp
 * client incentives, escalate what matters, and draft useful work product.
 *
 * Only Leveraged Finance Legal Practice ships with simulations in this MVP;
 * the others are scaffolded so the curriculum map renders the full program.
 */
export const TRACKS: Track[] = [
  {
    id: "leveraged-finance",
    title: "Leveraged Finance Legal Practice",
    shortTitle: "Lev Fin",
    description:
      "The lawyer's role on acquisition financings and syndicated/direct term loans: reviewing commitment papers, term sheets, and credit agreements, and turning business points into document mechanics.",
    learningObjectives: [
      "Read a term sheet and credit agreement the way a reviewing associate does",
      "Identify borrower-friendly vs. lender-friendly provisions and the risk they allocate",
      "Prepare a clean, prioritized issue list for a senior associate",
      "Distinguish deal-critical issues from minor drafting points and know what to escalate",
    ],
  },
  {
    id: "structured-finance",
    title: "Structured Finance Legal Practice",
    shortTitle: "Structured",
    description:
      "The lawyer's role on securitizations, ABS, and CLOs: reading offering summaries and waterfall provisions, and understanding SPV isolation and true-sale mechanics as document questions.",
    learningObjectives: [
      "Read a payment waterfall and trigger provisions from the documents",
      "Understand true sale, SPV isolation, and credit enhancement as legal issues",
      "Spot investor-protection and disclosure issues in offering materials",
    ],
  },
  {
    id: "private-credit",
    title: "Private Credit & Capital Solutions Legal Practice",
    shortTitle: "Private Credit",
    description:
      "The lawyer's role on directly originated loans and bespoke capital solutions: comparing direct-lending documentation to syndicated terms and reviewing unitranche, NAV, and preferred-equity structures.",
    learningObjectives: [
      "Compare direct-lending documentation to broadly syndicated terms",
      "Review unitranche, AAL, and payment-waterfall arrangements as a lawyer",
      "Assess NAV facilities and capital-solutions structures for legal risk",
    ],
  },
  {
    id: "private-funds",
    title: "Private Funds Legal Practice",
    shortTitle: "Funds",
    description:
      "The lawyer's role on fund formation and operation: reading LPAs and side letters, reviewing subscription-facility terms, and navigating the fiduciary and governance frame around GP/LP relationships.",
    learningObjectives: [
      "Read an LPA and identify key economic and governance provisions",
      "Review side letters and MFN elections for conflicts and consistency",
      "Analyze subscription-facility terms and fund-level credit support",
    ],
  },
];

export const TRACK_BY_ID = Object.fromEntries(
  TRACKS.map((t) => [t.id, t]),
) as Record<Track["id"], Track>;
