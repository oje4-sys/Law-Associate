import type { GlossaryEntry } from "../types";

/**
 * Glossary of terms referenced by the simulations. Entries are intentionally
 * concise, practice-oriented definitions written for a junior associate.
 * All content is educational and synthetic — no client materials.
 */
export const GLOSSARY: GlossaryEntry[] = [
  {
    id: "market-flex",
    term: "Market Flex",
    tracks: ["leveraged-finance"],
    definition:
      "A right in the commitment/fee letter allowing the arrangers to change the pricing, structure, or terms of a facility to ensure a successful syndication.",
    practiceNote:
      "Flex is almost always capped and enumerated. The fight is over the size of the cap, which levers are in play (margin, OID, step-downs, covenants), and whether flex can touch documentation or conditionality.",
    seeAlso: ["oid", "tlb", "soft-call"],
  },
  {
    id: "oid",
    term: "Original Issue Discount (OID)",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "A discount to par at which a loan or bond is issued (e.g., issued at 99 for 100 of face), effectively increasing yield to the lender.",
    practiceNote:
      "In flex clauses OID is often convertible to/from margin on a formula basis (e.g., 25 bps of OID counts as 5 bps of margin), and is amortized over an assumed life when measured for MFN.",
    seeAlso: ["market-flex", "all-in-yield"],
  },
  {
    id: "soft-call",
    term: "Soft Call / Call Protection",
    tracks: ["leveraged-finance"],
    definition:
      "A prepayment premium (typically 101 for 6–12 months) payable if the loan is repriced or refinanced during the protected period.",
    practiceNote:
      "Protects institutional TLB investors against being repriced away immediately after purchase. 'Soft' call is a small premium on repricing; 'hard' call is broader prepayment protection more common in bonds.",
    seeAlso: ["tlb", "market-flex"],
  },
  {
    id: "tlb",
    term: "Term Loan B (TLB)",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "An institutional term loan syndicated primarily to non-bank investors (CLOs, funds), typically covenant-lite with minimal amortization and a bullet maturity.",
    practiceNote:
      "Contrast with a Term Loan A (bank-held, amortizing, with maintenance covenants). The TLB market's conventions drive much of leveraged-finance documentation.",
    seeAlso: ["covenant-lite", "soft-call"],
  },
  {
    id: "certain-funds",
    term: "Certain Funds",
    tracks: ["leveraged-finance"],
    definition:
      "A financing package structured so the buyer can be confident the debt will fund at closing, by limiting the conditions to funding to a short, objective, buyer-controllable list.",
    practiceNote:
      "Essential in acquisition finance where the buyer is contractually obligated to close. The key is aligning the lenders' conditions with the buyer's obligation to close under the acquisition agreement.",
    seeAlso: ["specified-representations", "conditions-precedent", "sungevity-mac"],
  },
  {
    id: "specified-representations",
    term: "Specified Representations",
    tracks: ["leveraged-finance"],
    definition:
      "The narrow set of borrower representations (e.g., organization, authorization, no conflicts, solvency, Patriot Act, use of proceeds) that may condition initial funding under a certain-funds package.",
    practiceNote:
      "Paired with 'Specified Merger Agreement Representations' (the SunGard reps) — those reps in the acquisition agreement whose breach would let the buyer decline to close. Nothing else should gate funding.",
    seeAlso: ["certain-funds", "conditions-precedent"],
  },
  {
    id: "conditions-precedent",
    term: "Conditions Precedent (CPs)",
    tracks: ["leveraged-finance", "structured-finance", "private-credit"],
    definition:
      "The conditions that must be satisfied before lenders are obligated to fund.",
    practiceNote:
      "In certain-funds deals the CP list is deliberately short and objective. Watch for discretionary 'satisfactory to the arrangers' qualifiers, which are outs in disguise.",
    seeAlso: ["certain-funds", "specified-representations"],
  },
  {
    id: "sungevity-mac",
    term: "Material Adverse Effect / Change (MAE/MAC)",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "A defined threshold of adverse change that, if triggered, may relieve a party of an obligation (to close, to fund, etc.).",
    practiceNote:
      "In certain-funds financing, a standalone financing MAC is disfavored; lenders' MAC protection should be tied to the acquisition agreement's MAE so the buyer's obligation to close and the lenders' obligation to fund move together.",
    seeAlso: ["certain-funds", "conditions-precedent"],
  },
  {
    id: "consolidated-ebitda",
    term: "Consolidated EBITDA",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "A defined, adjusted earnings measure that serves as the denominator for leverage ratios and the basis for most baskets and tests in a credit agreement.",
    practiceNote:
      "Because nearly every ratio flexes with EBITDA, the definition — especially the add-backs — is one of the most consequential negotiations in the whole agreement.",
    seeAlso: ["addbacks", "synergies-cap", "ratio-based-capacity"],
  },
  {
    id: "addbacks",
    term: "EBITDA Add-Backs",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "Items added back to net income in computing Consolidated EBITDA (e.g., non-recurring charges, projected synergies, non-cash items, transaction costs).",
    practiceNote:
      "Aggressive add-backs inflate EBITDA and therefore leverage capacity. Lenders push for caps, time limits, identification requirements, and anti-double-count language.",
    seeAlso: ["consolidated-ebitda", "synergies-cap"],
  },
  {
    id: "synergies-cap",
    term: "Cost-Savings / Synergy Add-Back",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "An add-back for projected, not-yet-realized cost savings and synergies from acquisitions or initiatives, calculated on a pro forma run-rate basis.",
    practiceNote:
      "The most contested add-back. Lenders seek a cap (often 20–25% of EBITDA), a realization window (12–24 months), and 'reasonably identifiable and factually supportable' qualifiers.",
    seeAlso: ["addbacks", "consolidated-ebitda"],
  },
  {
    id: "ratio-based-capacity",
    term: "Ratio-Based Capacity",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "Basket capacity that is available so long as a pro forma financial ratio (usually leverage) is satisfied, as opposed to a fixed-dollar basket.",
    practiceNote:
      "Because ratio baskets grow with EBITDA and shrink with debt, changes to the EBITDA definition ripple across incremental, restricted-payment, and investment capacity simultaneously.",
    seeAlso: ["consolidated-ebitda", "incremental-facility"],
  },
  {
    id: "mfn",
    term: "MFN (Most Favored Nation)",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "A provision requiring that if new pari passu debt is incurred at a yield above the existing loans by more than a cushion (often 50 bps), the existing loans' rate is increased to within the cushion.",
    practiceNote:
      "Protects existing lenders from being repriced away by cheaper-to-the-borrower but higher-yielding new money. Scope, cushion, sunset, and carve-outs are heavily negotiated.",
    seeAlso: ["mfn-sunset", "all-in-yield", "incremental-facility"],
  },
  {
    id: "mfn-sunset",
    term: "MFN Sunset",
    tracks: ["leveraged-finance"],
    definition:
      "A time limit after which the MFN protection no longer applies to incremental debt (e.g., 6, 12, or 18 months after closing), or the absence of any time limit ('no sunset').",
    practiceNote:
      "A short sunset is borrower-friendly. Buyers of existing paper must diligence the sunset — after it runs, there is no repricing protection at all.",
    seeAlso: ["mfn", "incremental-facility"],
  },
  {
    id: "incremental-facility",
    term: "Incremental Facility",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "A provision allowing the borrower to add term or revolving debt under the existing agreement, up to a fixed 'free-and-clear' amount plus an unlimited amount subject to a pro forma ratio test.",
    practiceNote:
      "Structure drives protection: whether the new debt is pari or junior, its maturity relative to existing debt, and whether MFN and 'no-priming' protections reach it.",
    seeAlso: ["mfn", "ratio-based-capacity", "all-in-yield"],
  },
  {
    id: "all-in-yield",
    term: "All-In Yield",
    tracks: ["leveraged-finance"],
    definition:
      "The total yield to lenders used to measure MFN, typically including margin, OID (amortized), and any interest-rate floor, but often excluding arrangement and consent fees.",
    practiceNote:
      "What is included/excluded changes the MFN trigger math. Excluding fees lets a borrower shift economics into fees to stay under the MFN cushion.",
    seeAlso: ["mfn", "oid"],
  },
  {
    id: "covenant-lite",
    term: "Covenant-Lite",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "A loan with no financial maintenance covenant (or only a springing covenant tested when a revolver is drawn), relying instead on incurrence-based negative covenants.",
    practiceNote:
      "In cov-lite deals, lender protection lives in the negative covenants and definitions. Leakage analysis (RP, investments, unrestricted subs) becomes the main event.",
    seeAlso: ["builder-basket", "unrestricted-subsidiary", "tlb"],
  },
  {
    id: "builder-basket",
    term: "Builder / Cumulative-Credit Basket",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "A restricted-payments (and often investment) basket that grows over time with retained earnings (e.g., 50% of cumulative net income), equity proceeds, and certain returns.",
    practiceNote:
      "Lenders seek a leverage condition on use of the builder for dividends so cash cannot be paid out while leverage rises, plus a no-default condition and anti-duplication language.",
    seeAlso: ["covenant-lite", "unrestricted-subsidiary"],
  },
  {
    id: "unrestricted-subsidiary",
    term: "Unrestricted Subsidiary",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "A subsidiary designated as outside the credit group — not bound by the covenants and not part of the guarantee/collateral package.",
    practiceNote:
      "Designating a sub as unrestricted moves its assets outside lenders' reach. Watch the designation conditions (leverage test), how much value can be moved, and whether material assets/IP can be transferred out.",
    seeAlso: ["trap-door", "builder-basket", "covenant-lite"],
  },
  {
    id: "trap-door",
    term: "Trap-Door / Drop-Down (Collateral Leakage)",
    tracks: ["leveraged-finance", "private-credit"],
    definition:
      "A maneuver in which valuable collateral (often intellectual property) is transferred to an unrestricted subsidiary outside the collateral package, then used to raise structurally senior debt.",
    practiceNote:
      "Named after well-known market episodes. Lenders defend with 'blocker' provisions prohibiting transfers of material assets/IP to unrestricted subs and tightening designation and investment capacity.",
    seeAlso: ["unrestricted-subsidiary", "covenant-lite"],
  },
];

export const GLOSSARY_BY_ID = Object.fromEntries(
  GLOSSARY.map((g) => [g.id, g]),
) as Record<string, GlossaryEntry>;
