import { CardWithRewards, CORE_CATEGORIES, SimulationResult, SpendCategory } from "@/types";
import { CARDS } from "@/data/cards";

/**
 * Calculate annual rewards for a single card given a monthly spend profile.
 *
 * Logic mirrors fn_simulate_best_cards() from the PostgreSQL schema:
 * 1. For each category, apply reward_rate to monthly spend
 * 2. Clamp to monthly_cap where applicable
 * 3. Multiply by 12 for annual
 * 4. Add milestone bonus if spend threshold met
 * 5. Subtract annual fee for net
 */
export function simulateCard(
  card: CardWithRewards,
  monthlySpend: Partial<Record<SpendCategory, number>>
): SimulationResult {
  const breakdown: Record<SpendCategory, number> = {} as Record<SpendCategory, number>;
  let grossAnnual = 0;

  for (const cat of CORE_CATEGORIES) {
    const spend = monthlySpend[cat] || 0;
    const rate = card.rewards[cat] || 0;
    const monthlyReward = spend * rate;
    const cappedMonthly = card.caps[cat]
      ? Math.min(monthlyReward, card.caps[cat])
      : monthlyReward;
    const annual = cappedMonthly * 12;
    breakdown[cat] = annual;
    grossAnnual += annual;
  }

  // Milestone bonus
  const totalAnnualSpend = CORE_CATEGORIES.reduce(
    (sum, cat) => sum + (monthlySpend[cat] || 0),
    0
  ) * 12;

  let milestoneEligible = false;
  if (card.milestone_bonus && card.milestone_spend_threshold) {
    if (totalAnnualSpend >= card.milestone_spend_threshold) {
      grossAnnual += card.milestone_bonus;
      milestoneEligible = true;
    }
  }

  const netAnnual = grossAnnual - card.annual_fee;
  const effectiveRate = totalAnnualSpend > 0 ? (grossAnnual / totalAnnualSpend) * 100 : 0;

  // Fee waiver eligibility
  const feeWaiverEligible = card.annual_fee_waiver_spend
    ? totalAnnualSpend >= card.annual_fee_waiver_spend
    : false;

  return {
    card,
    gross_annual: grossAnnual,
    net_annual: netAnnual,
    effective_rate: effectiveRate,
    breakdown,
    fee_waiver_eligible: feeWaiverEligible,
    milestone_eligible: milestoneEligible,
  };
}

/**
 * Simulate all cards and return top N sorted by net annual reward.
 */
export function simulateAllCards(
  monthlySpend: Partial<Record<SpendCategory, number>>,
  topN: number = 5
): SimulationResult[] {
  return CARDS
    .filter((c) => !c.discontinued)
    .map((card) => simulateCard(card, monthlySpend))
    .sort((a, b) => b.net_annual - a.net_annual)
    .slice(0, topN);
}

/**
 * Quick best-card estimate for live preview.
 * Returns the net annual reward of the top card.
 */
export function quickBestReward(
  monthlySpend: Partial<Record<SpendCategory, number>>
): number {
  const results = simulateAllCards(monthlySpend, 1);
  return results.length > 0 ? results[0].net_annual : 0;
}

export function quickBestCard(
  monthlySpend: Partial<Record<SpendCategory, number>>
): { name: string; reward: number } | null {
  const results = simulateAllCards(monthlySpend, 1);
  if (results.length === 0) return null;
  return {
    name: `${results[0].card.bank_name} ${results[0].card.name}`,
    reward: results[0].net_annual,
  };
}

/**
 * Format currency in Indian notation
 */
export function formatINR(n: number): string {
  const abs = Math.abs(n);
  const sign = n < 0 ? "-" : "";
  if (abs >= 100000) return sign + "₹" + (abs / 100000).toFixed(1) + "L";
  if (abs >= 1000) return sign + "₹" + (abs / 1000).toFixed(1) + "k";
  return sign + "₹" + Math.round(abs);
}

export function formatINRFull(n: number): string {
  return "₹" + Math.round(Math.abs(n)).toLocaleString("en-IN");
}
