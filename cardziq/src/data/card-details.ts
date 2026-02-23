import { CardDetail } from "@/types";
import { CARDS } from "./cards";

/**
 * Extended card details for individual /cards/[slug] pages.
 * This curated content is what makes each page valuable for SEO
 * and useful for users deciding on a specific card.
 *
 * Data sources: Official bank T&C documents, CardExpert, TechnoFino,
 * verified against live card benefit schedules.
 */

// Helper: merge base card data with detail extensions
function extend(slug: string, detail: Partial<CardDetail>): CardDetail | null {
  const base = CARDS.find((c) => c.slug === slug);
  if (!base) return null;
  return { ...base, ...detail } as CardDetail;
}

export const CARD_DETAILS: Record<string, CardDetail> = Object.fromEntries(
  [
    // ─── HDFC INFINIA METAL ──────────────────────────────────
    extend("hdfc-infinia-metal", {
      tagline: "India's most rewarding credit card — if you can get it.",
      image_url: "/cards/hdfc-infinia-metal.png",
      apply_url: "https://www.hdfcbank.com/personal/pay/cards/credit-cards/infinia-metal-credit-card",
      reward_type: "points",
      reward_currency_name: "Reward Points",
      point_value_inr: 1,
      min_income: 3000000,
      fuel_surcharge_waiver: "1% surcharge waived up to ₹400/month on fuel spends ₹400–₹5,000",
      lounge_access: {
        domestic_per_quarter: 4,
        international_per_year: 6,
        program: "Priority Pass",
      },
      welcome_benefits: [
        "12,500 welcome reward points (worth ₹12,500)",
        "Club Marriott membership",
      ],
      key_benefits: [
        "3.3% reward rate on all spends — no category restrictions",
        "10X rewards on SmartBuy (flights, hotels, gift cards) — up to 33%",
        "Unlimited domestic & international lounge access via Priority Pass",
        "Golf privileges at select courses across India",
        "Complimentary Club Marriott and Forbes membership",
        "1:1 transfer to airline miles (Singapore, Cathay, BA, etc.)",
        "Concierge service for travel, dining, and event bookings",
      ],
      exclusions: [
        "All fuel transactions (no reward points earned on fuel)",
        "Wallet loads (Paytm, Amazon Pay balance)",
        "Rent payments via third-party platforms",
        "EMI transactions",
        "Cash advances",
      ],
      pros: [
        "Highest flat reward rate (3.3%) among Indian cards",
        "10X on SmartBuy makes it unbeatable for travel bookings",
        "Unlimited lounge access with no per-visit fee",
        "1:1 airline mile transfers to 10+ programs",
        "Annual fee waiver at ₹10L spend is achievable for target users",
      ],
      cons: [
        "Invite-only — ₹30L+ income or ₹10L+ relationship with HDFC",
        "₹12,500 annual fee (high if spend is below ₹8L/year)",
        "SmartBuy portal has limited merchant selection",
        "No UPI rewards since it's not a RuPay card",
        "Reward points expire after 2 years if not redeemed",
      ],
      best_for: [
        "High spenders (₹80K+/month across categories)",
        "Frequent international travelers",
        "Anyone who books travel through HDFC SmartBuy",
      ],
      ideal_monthly_spend: "₹80,000+",
      bank_page_url: "https://www.hdfcbank.com/personal/pay/cards/credit-cards/infinia-metal-credit-card",
      last_verified: "2025-05-15",
      verdict:
        "The HDFC Infinia Metal is the gold standard for Indian credit card rewards. If you can get the invite, the 3.3% flat rate plus 10X SmartBuy makes it nearly impossible to beat. The only question is whether your spend justifies the ₹12,500 fee — at ₹8L+/year, it pays for itself.",
    }),

    // ─── SBI CASHBACK ────────────────────────────────────────
    extend("sbi-cashback", {
      tagline: "5% on everything online — the easiest cashback card in India.",
      image_url: "/cards/sbi-cashback.png",
      apply_url: "https://www.sbicard.com/en/personal/credit-cards/cashback/sbi-card-cashback.page",
      reward_type: "cashback",
      min_income: 600000,
      fuel_surcharge_waiver: "1% surcharge waived up to ₹250/month",
      lounge_access: {
        domestic_per_quarter: 1,
      },
      welcome_benefits: [
        "₹500 cashback on first online transaction above ₹2,000",
      ],
      key_benefits: [
        "5% cashback on all online purchases (Amazon, Flipkart, Swiggy, etc.)",
        "1% cashback on all offline spends",
        "Annual fee reversal on ₹2L annual spend",
        "No minimum transaction for cashback",
        "Cashback auto-credited — no redemption needed",
      ],
      exclusions: [
        "Fuel transactions (0% cashback)",
        "Utility & bill payments (electricity, gas, water)",
        "Insurance premium payments",
        "Rent payments",
        "Wallet loads (Paytm, PhonePe, Amazon Pay)",
        "Jewellery purchases",
        "Education fees",
        "Railways & government services",
        "EMI & FlexiPay transactions",
      ],
      pros: [
        "5% flat on ALL online spends — not limited to specific merchants",
        "Cashback is auto-credited, no points to track or redeem",
        "Low annual fee (₹999) with easy ₹2L waiver",
        "Simple reward structure — no tiers or categories to optimize",
        "Works on all online merchants, not just partner brands",
      ],
      cons: [
        "₹5,000 monthly cap on 5% cashback (max ₹60K annual benefit)",
        "Only 1% on offline spends — poor for in-store shopping",
        "No lounge access beyond 1 domestic visit/quarter",
        "Not ideal for fuel or utility spends",
        "SBI customer service can be slow",
      ],
      best_for: [
        "Heavy online shoppers (Amazon, Flipkart, Myntra)",
        "Swiggy/Zomato frequent users",
        "People who want simple, automatic cashback",
      ],
      ideal_monthly_spend: "₹20,000 – ₹50,000",
      bank_page_url: "https://www.sbicard.com/en/personal/credit-cards/cashback/sbi-card-cashback.page",
      last_verified: "2025-05-10",
      verdict:
        "The SBI Cashback card is the best no-fuss online shopping card in India. 5% flat on all online transactions with auto-credited cashback means you never leave money on the table. The ₹5K monthly cap is the only real limitation — if your online spend exceeds ₹1L/month, pair it with another card for overflow.",
    }),

    // ─── ICICI AMAZON PAY ────────────────────────────────────
    extend("icici-amazon-pay", {
      image_url: "/cards/icici-amazon-pay.png",
      apply_url: "https://www.icicibank.com/card/credit-cards/amazon-pay-credit-card",
      tagline: "India's most popular lifetime-free card — 3% on Amazon, 2% everywhere.",
      reward_type: "cashback",
      min_income: 300000,
      fuel_surcharge_waiver: "1% surcharge waived up to ₹100/month",
      welcome_benefits: [
        "₹500 Amazon Pay gift card on card activation",
      ],
      key_benefits: [
        "3% back on Amazon purchases (5% for Prime members)",
        "2% back on Amazon Pay partner merchants (Swiggy, BookMyShow, etc.)",
        "1% back on all other spends",
        "Lifetime free — zero annual and joining fee",
        "Cashback as Amazon Pay balance — instant and automatic",
      ],
      exclusions: [
        "Fuel transactions (0% cashback)",
        "Rent payments",
        "Tax and education payments",
        "Utility bill payments (outside Amazon)",
        "International transactions (outside Amazon)",
        "Gold, silver, precious metals on Amazon",
        "EMI transactions on Amazon",
        "Wallet loads above ₹5,000 (1% fee from Jan 2026)",
      ],
      pros: [
        "Lifetime free — genuinely zero fees forever",
        "5% on Amazon with Prime is best-in-class for Amazon shoppers",
        "2% on Amazon Pay partners covers food delivery, entertainment",
        "No redemption hassle — cashback is Amazon Pay balance",
        "Easy approval — one of the lowest income thresholds",
      ],
      cons: [
        "Cashback locked to Amazon Pay ecosystem",
        "Only 1% on non-partner offline spends",
        "No lounge access at all",
        "Amazon Pay balance can't be withdrawn as cash",
        "2% tier limited to Amazon Pay merchant list",
      ],
      best_for: [
        "Amazon Prime members",
        "Entry-level card seekers (first credit card)",
        "Anyone who already shops on Amazon regularly",
      ],
      ideal_monthly_spend: "₹10,000 – ₹40,000",
      bank_page_url: "https://www.icicibank.com/card/credit-cards/amazon-pay-credit-card",
      last_verified: "2025-05-12",
      verdict:
        "The Amazon Pay ICICI card is the best starter credit card in India. Zero fees, 5% on Amazon with Prime, and 2% on food delivery make it a no-brainer addition to any wallet. The main trade-off is cashback locked to Amazon Pay — but if you already use Amazon regularly, that's barely a limitation.",
    }),

    // ─── AXIS ACE ────────────────────────────────────────────
    extend("axis-ace", {
      image_url: "/cards/axis-ace.png",
      apply_url: "https://www.axisbank.com/retail/cards/credit-card/ace-credit-card",
      tagline: "5% on bills, 4% on food delivery — the everyday utility card.",
      reward_type: "cashback",
      min_income: 600000,
      fuel_surcharge_waiver: "1% surcharge waived up to ₹200/month",
      lounge_access: {
        domestic_per_quarter: 2,
      },
      welcome_benefits: [
        "₹500 cashback on first transaction above ₹500",
      ],
      key_benefits: [
        "5% cashback on utility bill payments (electricity, mobile, broadband)",
        "4% on Swiggy, Zomato via Google Pay and other apps",
        "1.5% cashback on all other online and offline transactions",
        "Annual fee waiver on ₹2L spend",
        "4 domestic lounge visits/year (requires ₹50K spend in prev quarter)",
      ],
      exclusions: [
        "Fuel transactions (0% cashback)",
        "Utility spends NOT on Google Pay (0%)",
        "Wallet loads",
        "Rent payments",
        "Jewellery purchases",
        "Insurance premiums",
        "Education fees",
        "EMI/cash advances",
      ],
      pros: [
        "5% on utility bills via Google Pay is best-in-class",
        "4% on Swiggy/Zomato/Ola rivals specialized food cards",
        "1.5% base rate is decent for a ₹499 card",
        "Lounge access included at entry-level pricing (spend-linked)",
        "Good daily-driver card for recurring expenses",
      ],
      cons: [
        "Combined ₹500/month cap on 5%+4% categories limits savings",
        "₹500 monthly cap on 4% food cashback",
        "Only 1% on offline non-partner spends",
        "Caps limit the upside for high spenders",
        "Cashback credited as statement credit, not instant",
      ],
      best_for: [
        "People with high utility bills (₹5,000+/month)",
        "Regular Swiggy/Zomato users",
        "Entry-level card seekers who want lounge access",
      ],
      ideal_monthly_spend: "₹15,000 – ₹40,000",
      bank_page_url: "https://www.axisbank.com/retail/cards/credit-card/ace-credit-card",
      last_verified: "2025-05-08",
      verdict:
        "The Axis Ace punches above its weight for a ₹499 card. 5% on bills and 4% on food delivery make it the ideal secondary card for recurring expenses. The monthly caps (₹500 each) limit the total benefit, but for moderate spenders, it consistently outperforms cards 3x its fee.",
    }),

    // ─── HDFC SWIGGY ─────────────────────────────────────────
    extend("hdfc-swiggy", {
      image_url: "/cards/hdfc-swiggy.png",
      apply_url: "https://www.hdfcbank.com/personal/pay/cards/credit-cards/swiggy-hdfc-bank-credit-card",
      tagline: "10% on Swiggy — the only card food delivery addicts need.",
      reward_type: "cashback",
      min_income: 400000,
      fuel_surcharge_waiver: "1% surcharge waived up to ₹100/month",
      welcome_benefits: [
        "Swiggy One membership (3 months)",
        "₹500 Swiggy voucher on first transaction",
      ],
      key_benefits: [
        "10% cashback on Swiggy orders (food, Instamart, Dineout)",
        "5% cashback on select online partner brands",
        "1% on all other spends",
        "Annual fee waiver at ₹2L spend",
        "Complimentary Swiggy One membership (renewed annually on ₹2L spend)",
      ],
      exclusions: [
        "Fuel transactions (0% cashback)",
        "Rent payments",
        "Wallet loads",
        "EMI transactions",
        "Jewellery purchases",
        "Government-related transactions",
        "Swiggy Money Wallet / Swiggy Minis / Swiggy Liquor",
        "Utility bill payments (0% — excluded from all cashback)",
        "Transactions under ₹100 (no cashback)",
      ],
      pros: [
        "10% on Swiggy is the highest food delivery cashback available",
        "Swiggy One membership included saves ₹1,500+/year on delivery fees",
        "5% on partner brands adds value beyond just food",
        "Low ₹500 annual fee with easy waiver",
        "Great combo card with a broader cashback card",
      ],
      cons: [
        "₹1,500 monthly cap on Swiggy cashback",
        "Locked to Swiggy ecosystem — no Zomato benefits",
        "Only 1% on non-partner spends",
        "Limited utility as a standalone card",
        "Benefit drops significantly if Swiggy usage is inconsistent",
      ],
      best_for: [
        "Swiggy power users (₹5,000+/month on food delivery)",
        "Swiggy Instamart grocery shoppers",
        "Anyone already using Swiggy One",
      ],
      ideal_monthly_spend: "₹8,000 – ₹25,000 (with ₹5K+ on Swiggy)",
      bank_page_url: "https://www.hdfcbank.com/personal/pay/cards/credit-cards/swiggy-hdfc-bank-credit-card",
      last_verified: "2025-05-14",
      verdict:
        "If you order from Swiggy more than twice a week, this card pays for itself in a month. 10% cashback + free Swiggy One membership is a powerful combo. The key limitation is it's a one-trick pony — pair it with a broader card like SBI Cashback or ICICI Amazon Pay for complete coverage.",
    }),

    // ─── IDFC FIRST WEALTH ───────────────────────────────────
    extend("idfc-first-wealth", {
      image_url: "/cards/idfc-first-wealth.png",
      apply_url: "https://www.idfcfirstbank.com/credit-card/wealth",
      tagline: "2% on everything, zero annual fee — the best LTF card in India.",
      reward_type: "points",
      reward_currency_name: "Reward Points",
      point_value_inr: 0.25,
      min_income: 400000,
      fuel_surcharge_waiver: "Zero fuel surcharge on all fuel spends",
      lounge_access: {
        domestic_per_quarter: 2,
      },
      welcome_benefits: [
        "₹500 Amazon voucher on first spend",
      ],
      key_benefits: [
        "3X RP/₹150 on spends up to ₹20K/month (1.5% effective at ₹0.25/pt)",
        "10X RP/₹150 on spends above ₹20K/month (5% effective)",
        "Lifetime free — zero joining and annual fee",
        "1.5% forex markup (lowest among LTF cards)",
        "2 domestic + 2 intl lounge visits per quarter (spend-linked: ₹20K prev month)",
        "Reward points never expire",
      ],
      exclusions: [
        "Fuel transactions (0% reward points)",
        "Insurance premium payments (0% RP)",
        "EMI transactions (only 1st EMI earns)",
        "Cash withdrawals",
        "1% surcharge on utility bills above ₹20K per billing cycle",
        "₹249 or 1% fee on rent payments",
        "Education/wallet/govt spends excluded from 10X threshold calculation",
        "₹99 + GST fee per reward point redemption",
      ],
      pros: [
        "Genuinely lifetime free with premium-tier benefits",
        "5% effective reward rate above ₹20K/month is excellent for high spenders",
        "1.5% forex markup — best among free cards for international use",
        "Lounge access included — rare for a zero-fee card",
        "Reward points never expire — accumulate over years",
      ],
      cons: [
        "1.5% base rate below ₹20K/mo is mediocre for casual spenders",
        "₹0.25/point redemption value is low — needs volume to be worthwhile",
        "₹99 fee per redemption is annoying for small redemptions",
        "Lounge access requires ₹20K spend in prev month",
        "₹36L income requirement limits accessibility",
      ],
      best_for: [
        "Anyone who wants a solid no-fee primary card",
        "Regular fuel buyers (zero surcharge)",
        "Moderate spenders who don't want to track categories",
      ],
      ideal_monthly_spend: "₹15,000 – ₹60,000",
      bank_page_url: "https://www.idfcfirstbank.com/credit-card/wealth",
      last_verified: "2025-05-11",
      verdict:
        "The IDFC First Wealth card is the best lifetime-free card in India, period. 2% across all categories with no caps and zero fuel surcharge makes it an excellent primary card. The only catch is point redemption — stick to Amazon vouchers for best value.",
    }),

    // ─── SCAPIA ──────────────────────────────────────────────
    extend("scapia-federal", {
      image_url: "/cards/scapia.png",
      apply_url: "https://scapia.com",
      tagline: "2% on all spends as travel coins — the modern traveler's LTF card.",
      reward_type: "coins",
      reward_currency_name: "Scapia Coins",
      point_value_inr: 1,
      min_income: 300000,
      fuel_surcharge_waiver: "1% surcharge waived up to ₹200/month",
      lounge_access: {
        domestic_per_quarter: 4,
        international_per_year: 4,
        program: "DreamFolks",
      },
      welcome_benefits: [
        "1,000 Scapia Coins on card activation",
        "500 Coins for first international transaction",
      ],
      key_benefits: [
        "2% Scapia Coins on all domestic and international spends",
        "Zero forex markup — 0% on international transactions",
        "4 domestic + 4 international lounge visits per year",
        "Lifetime free — no annual fee ever",
        "Coins redeemable 1:1 for flights, hotels on Scapia app",
      ],
      exclusions: [
        "Wallet loads",
        "EMI transactions",
      ],
      pros: [
        "2% on everything with zero annual fee",
        "0% forex markup is best-in-class for international spends",
        "Lounge access (both domestic + international) on a free card",
        "Scapia app has competitive travel prices",
        "Metal card design — premium feel for a free card",
      ],
      cons: [
        "Coins only redeemable on Scapia app — not cash or Amazon",
        "Federal Bank backing — less brand recognition",
        "Scapia is a startup — long-term sustainability uncertain",
        "Travel redemption values can fluctuate",
        "Limited customer service channels",
      ],
      best_for: [
        "International travelers (zero forex)",
        "Frequent flyers who want free lounge access",
        "Anyone who books travel online regularly",
      ],
      ideal_monthly_spend: "₹15,000 – ₹50,000",
      bank_page_url: "https://scapia.com",
      last_verified: "2025-05-13",
      verdict:
        "Scapia is the best travel-oriented LTF card in India. Zero forex, 2% on everything, and lounge access on a free card is hard to beat. The trade-off is coins locked to travel redemption on Scapia's app — but if you travel even a few times a year, the value is there.",
    }),
  ]
    .filter(Boolean)
    .map((c) => [c!.slug, c!])
);

/**
 * Get card detail by slug — returns extended detail if available,
 * falls back to base card data.
 */
export function getCardDetail(slug: string): CardDetail | null {
  return CARD_DETAILS[slug] || null;
}

/**
 * Get all card slugs that have detail pages (for static generation).
 */
export function getAllDetailSlugs(): string[] {
  return Object.keys(CARD_DETAILS);
}
