import { CardDevaluation } from "@/types";

/**
 * Seed data for card devaluations — moves to card_devaluations table in Supabase.
 * Tracks all major benefit changes across Indian credit cards.
 */
export const DEVALUATIONS: CardDevaluation[] = [
  {
    id: "deval-001",
    card_id: "hdfc-regalia-gold",
    card_name: "HDFC Regalia Gold",
    bank_name: "HDFC Bank",
    change_type: "reward_rate_change",
    severity: "major",
    description:
      "Reward points earn rate reduced from 4 points per ₹150 to 2 points per ₹150 on all spends. Effective reward rate nearly halved across all categories.",
    before_value: "4 points per ₹150",
    after_value: "2 points per ₹150",
    estimated_annual_loss_inr: 4000,
    effective_date: "2025-03-01",
    source_url: "https://technofino.in",
    created_at: "2025-03-01",
  },
  {
    id: "deval-002",
    card_id: "hdfc-regalia-gold",
    card_name: "HDFC Regalia Gold",
    bank_name: "HDFC Bank",
    change_type: "benefit_removal",
    severity: "moderate",
    description:
      "Complimentary domestic lounge access reduced from 8 visits per year to 4 visits per year. International lounge access reduced from 3 to 2 visits.",
    before_value: "8 domestic + 3 international lounges/yr",
    after_value: "4 domestic + 2 international lounges/yr",
    estimated_annual_loss_inr: 6000,
    effective_date: "2025-03-01",
    source_url: "https://technofino.in",
    created_at: "2025-03-01",
  },
  {
    id: "deval-003",
    card_id: "axis-magnus",
    card_name: "Axis Magnus",
    bank_name: "Axis Bank",
    change_type: "reward_rate_change",
    severity: "major",
    description:
      "EDGE MILES earn rate slashed from 12 per ₹200 to 5 per ₹200. Online and travel category multipliers removed. Annual fee increased from ₹10,000 to ₹12,500.",
    before_value: "12 EDGE MILES per ₹200",
    after_value: "5 EDGE MILES per ₹200",
    estimated_annual_loss_inr: 10000,
    effective_date: "2025-01-15",
    source_url: "https://cardexpert.in",
    created_at: "2025-01-15",
  },
  {
    id: "deval-004",
    card_id: "icici-sapphiro",
    card_name: "ICICI Sapphiro",
    bank_name: "ICICI Bank",
    change_type: "reward_rate_change",
    severity: "moderate",
    description:
      "Reward points redemption value reduced for select categories. Travel portal pricing adjusted upward, reducing effective reward rate on travel bookings.",
    before_value: "1 point = ₹0.50 on travel",
    after_value: "1 point = ₹0.35 on travel",
    estimated_annual_loss_inr: 3000,
    effective_date: "2025-02-20",
    source_url: "https://technofino.in",
    created_at: "2025-02-20",
  },
  {
    id: "deval-005",
    card_id: "yes-marquee",
    card_name: "Yes Marquee",
    bank_name: "Yes Bank",
    change_type: "benefit_removal",
    severity: "major",
    description:
      "Card benefits restructured entirely. All 16 complimentary golf rounds removed. Lounge access cut from 12 to 4 visits/year. Reward multipliers on dining reduced.",
    before_value: "16 golf rounds, 12 lounge visits/yr",
    after_value: "0 golf rounds, 4 lounge visits/yr",
    estimated_annual_loss_inr: 20000,
    effective_date: "2025-04-01",
    source_url: "https://cardexpert.in",
    created_at: "2025-04-01",
  },
  {
    id: "deval-006",
    card_id: "amex-mrcc",
    card_name: "Amex MRCC",
    bank_name: "American Express",
    change_type: "milestone_change",
    severity: "moderate",
    description:
      "Milestone benefits thresholds doubled. Bonus MR points now require ₹3L annual spend instead of ₹1.5L. First milestone at ₹1.5L removed entirely.",
    before_value: "1,000 bonus MR at ₹1.5L spend",
    after_value: "1,000 bonus MR at ₹3L spend",
    estimated_annual_loss_inr: 3500,
    effective_date: "2025-05-01",
    source_url: "https://technofino.in",
    created_at: "2025-05-01",
  },
  {
    id: "deval-007",
    card_id: "indusind-legend",
    card_name: "IndusInd Legend",
    bank_name: "IndusInd Bank",
    change_type: "reward_rate_change",
    severity: "moderate",
    description:
      "Online shopping reward rate reduced from 2% to 1.5%. Fuel surcharge waiver monthly cap lowered from ₹400 to ₹200.",
    before_value: "2% online, ₹400 fuel surcharge cap",
    after_value: "1.5% online, ₹200 fuel surcharge cap",
    estimated_annual_loss_inr: 2500,
    effective_date: "2025-06-01",
    source_url: "https://cardexpert.in",
    created_at: "2025-06-01",
  },
  {
    id: "deval-008",
    card_id: "hdfc-diners-black",
    card_name: "HDFC Diners Club Black",
    bank_name: "HDFC Bank",
    change_type: "cap_change",
    severity: "moderate",
    description:
      "SmartBuy 10X rewards capped at 15,000 points per calendar month (previously 25,000). Effectively limits maximum monthly savings from SmartBuy transactions.",
    before_value: "25,000 points/month cap on SmartBuy",
    after_value: "15,000 points/month cap on SmartBuy",
    estimated_annual_loss_inr: 4000,
    effective_date: "2025-07-01",
    source_url: "https://technofino.in",
    created_at: "2025-07-01",
  },
];

/**
 * Get devaluations grouped by card for the devaluation banner.
 */
export function getDevaluationsByCard(): Record<string, CardDevaluation[]> {
  const grouped: Record<string, CardDevaluation[]> = {};
  for (const d of DEVALUATIONS) {
    const key = d.card_id;
    if (!grouped[key]) grouped[key] = [];
    grouped[key].push(d);
  }
  return grouped;
}

/**
 * Get unique devalued card names for the banner pills.
 */
export function getDevaluedCardSummaries(): Array<{
  card_id: string;
  card_name: string;
  bank_name: string;
  severity: string;
  total_loss: number;
  change_count: number;
}> {
  const grouped = getDevaluationsByCard();
  return Object.entries(grouped).map(([cardId, devals]) => ({
    card_id: cardId,
    card_name: devals[0].card_name,
    bank_name: devals[0].bank_name,
    severity: devals.reduce(
      (worst, d) =>
        ["critical", "major", "moderate", "minor"].indexOf(d.severity) <
        ["critical", "major", "moderate", "minor"].indexOf(worst)
          ? d.severity
          : worst,
      "minor" as string
    ),
    total_loss: devals.reduce((sum, d) => sum + d.estimated_annual_loss_inr, 0),
    change_count: devals.length,
  }));
}
