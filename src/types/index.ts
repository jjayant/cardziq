// ─── Card & Reward Types ─────────────────────────────────────

export type SpendCategory =
  | "online"
  | "food"
  | "grocery"
  | "fuel"
  | "utilities"
  | "upi"
  | "travel"
  | "dining"
  | "rent"
  | "insurance"
  | "education"
  | "entertainment"
  | "emi"
  | "international"
  | "other";

export type CardNetwork = "Visa" | "Mastercard" | "Amex" | "RuPay" | "Diners";

export type CardTier = "entry" | "mid" | "premium" | "super-premium";

export interface Bank {
  id: string;
  name: string;
  slug: string;
  logo_url?: string;
}

export interface Card {
  id: string;
  bank_id: string;
  bank_slug: string;
  bank_name: string;
  name: string;
  slug: string;
  network: CardNetwork;
  tier: CardTier;
  annual_fee: number;
  annual_fee_waiver_spend?: number;
  joining_fee: number;
  image_url?: string;
  apply_url?: string;
  description?: string;
  discontinued: boolean;
  discontinued_date?: string;
  created_at: string;
  updated_at: string;
}

export interface CardReward {
  id: string;
  card_id: string;
  category_slug: SpendCategory;
  reward_rate: number; // decimal e.g. 0.05 for 5%
  monthly_cap_inr?: number;
  min_spend_inr?: number;
  merchant_specific?: string; // e.g. "Swiggy", "Amazon"
  notes?: string;
  is_active: boolean;
}

export interface CardWithRewards extends Card {
  rewards: Partial<Record<SpendCategory, number>>;
  caps: Record<string, number>;
  milestone_bonus?: number;
  milestone_spend_threshold?: number;
  note: string;
}

// ─── Spend Profile ───────────────────────────────────────────

export const CORE_CATEGORIES: SpendCategory[] = [
  "online",
  "food",
  "grocery",
  "fuel",
  "utilities",
  "upi",
];

export const CATEGORY_META: Record<
  SpendCategory,
  { label: string; icon: string; maxSlider: number }
> = {
  online: { label: "Online Shopping", icon: "shopping-bag", maxSlider: 100000 },
  food: { label: "Food Delivery", icon: "utensils", maxSlider: 50000 },
  grocery: { label: "Groceries", icon: "home", maxSlider: 50000 },
  fuel: { label: "Fuel", icon: "fuel", maxSlider: 30000 },
  utilities: { label: "Utilities & Bills", icon: "zap", maxSlider: 30000 },
  upi: { label: "UPI Payments", icon: "smartphone", maxSlider: 50000 },
  travel: { label: "Travel", icon: "plane", maxSlider: 100000 },
  dining: { label: "Dining Out", icon: "coffee", maxSlider: 50000 },
  rent: { label: "Rent", icon: "building", maxSlider: 100000 },
  insurance: { label: "Insurance", icon: "shield", maxSlider: 50000 },
  education: { label: "Education", icon: "book", maxSlider: 100000 },
  entertainment: { label: "Entertainment", icon: "film", maxSlider: 30000 },
  emi: { label: "EMI Payments", icon: "calendar", maxSlider: 50000 },
  international: { label: "International", icon: "globe", maxSlider: 100000 },
  other: { label: "Other", icon: "more-horizontal", maxSlider: 50000 },
};

export type SpendProfile = Record<SpendCategory, number>;

export const DEFAULT_SPEND: Partial<SpendProfile> = {
  online: 15000,
  food: 8000,
  grocery: 10000,
  fuel: 5000,
  utilities: 4000,
  upi: 6000,
};

// ─── Presets ─────────────────────────────────────────────────

export interface SpendPreset {
  key: string;
  label: string;
  emoji: string;
  spend: Partial<SpendProfile>;
}

export const SPEND_PRESETS: SpendPreset[] = [
  {
    key: "student",
    label: "Student",
    emoji: "🎓",
    spend: { online: 5000, food: 4000, grocery: 2000, fuel: 0, utilities: 1500, upi: 3000 },
  },
  {
    key: "young_pro",
    label: "Young Pro",
    emoji: "💼",
    spend: { online: 15000, food: 8000, grocery: 6000, fuel: 5000, utilities: 3000, upi: 5000 },
  },
  {
    key: "family",
    label: "Family",
    emoji: "👨‍👩‍👧",
    spend: { online: 15000, food: 8000, grocery: 10000, fuel: 5000, utilities: 4000, upi: 6000 },
  },
  {
    key: "traveler",
    label: "Traveler",
    emoji: "✈️",
    spend: { online: 20000, food: 10000, grocery: 5000, fuel: 3000, utilities: 3000, upi: 4000 },
  },
];

// ─── Simulation Results ──────────────────────────────────────

export interface SimulationResult {
  card: CardWithRewards;
  gross_annual: number;
  net_annual: number;
  effective_rate: number;
  breakdown: Record<SpendCategory, number>; // annual ₹ per category
  fee_waiver_eligible: boolean;
  milestone_eligible: boolean;
}

// ─── Devaluation Types ───────────────────────────────────────

export type DevalSeverity = "minor" | "moderate" | "major" | "critical";
export type DevalChangeType =
  | "reward_rate_change"
  | "cap_change"
  | "benefit_removal"
  | "fee_increase"
  | "milestone_change"
  | "partner_change";

export interface CardDevaluation {
  id: string;
  card_id: string;
  card_name: string;
  bank_name: string;
  change_type: DevalChangeType;
  severity: DevalSeverity;
  description: string;
  before_value: string;
  after_value: string;
  estimated_annual_loss_inr: number;
  effective_date: string;
  source_url?: string;
  created_at: string;
}

// ─── Waitlist ────────────────────────────────────────────────

export interface WaitlistSignup {
  id: string;
  email: string;
  spend_profile?: Partial<SpendProfile>;
  source?: string;
  created_at: string;
}
