import { metaRates, type MetaCategory } from "./content";

/**
 * One month of Meta's charges. The calculator and the worked examples on its
 * page both use this, so they can't disagree. Only what Meta charges: no
 * platform fee, no tax, no volume discount (Pakistan's starts above
 * metaRates.utilityListRateUpTo utility messages a month).
 */
export type Month = {
  marketing: number;
  utility: number;
  authentication: number;
  /** Replies inside the 24-hour window, by a person or a bot. */
  service: number;
  /** Phone numbers sending, each with its own free replies. */
  numbers: number;
};

export type CostLine = { category: MetaCategory; count: number; charged: number; usd: number };

export function monthCost(m: Month): { lines: CostLine[]; usd: number } {
  const free = m.numbers * metaRates.freeServicePerNumber;
  const lines = (["marketing", "utility", "authentication", "service"] as const).map((category) => {
    const count = m[category];
    const charged = category === "service" ? Math.max(0, count - free) : count;
    return { category, count, charged, usd: charged * metaRates.usd[category] };
  });
  return { lines, usd: lines.reduce((sum, l) => sum + l.usd, 0) };
}

export const rupees = (usd: number, pkrPerUsd: number = metaRates.pkrPerUsd) =>
  `PKR ${Math.round(usd * pkrPerUsd).toLocaleString("en-PK")}`;
