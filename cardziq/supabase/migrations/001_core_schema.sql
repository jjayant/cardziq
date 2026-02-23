-- ═══════════════════════════════════════════════════════════════
-- CardzIQ Database Schema v1.0
-- Migration 001: Core Tables
-- PostgreSQL 15+ / Supabase
-- ═══════════════════════════════════════════════════════════════

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- ─── BANKS ────────────────────────────────────────────────────

CREATE TABLE banks (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name        VARCHAR(100) NOT NULL,
    slug        VARCHAR(50)  NOT NULL UNIQUE,
    logo_url    TEXT,
    website_url TEXT,
    created_at  TIMESTAMPTZ  NOT NULL DEFAULT now(),
    updated_at  TIMESTAMPTZ  NOT NULL DEFAULT now()
);

INSERT INTO banks (name, slug) VALUES
  ('HDFC Bank','hdfc'),('SBI Card','sbi'),('ICICI Bank','icici'),
  ('Axis Bank','axis'),('IDFC First Bank','idfc'),('Yes Bank','yes'),
  ('HSBC India','hsbc'),('American Express','amex'),
  ('Kotak Mahindra Bank','kotak'),('Standard Chartered','sc'),
  ('IndusInd Bank','indusind'),('AU Small Finance Bank','au'),
  ('OneCard','onecard'),('Federal Bank','federal'),
  ('Bank of Baroda','bob'),('RBL Bank','rbl');

-- ─── CARDS ────────────────────────────────────────────────────

CREATE TABLE cards (
    id                      UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    bank_id                 UUID NOT NULL REFERENCES banks(id),
    name                    VARCHAR(200) NOT NULL,
    slug                    VARCHAR(200) NOT NULL UNIQUE,
    network                 VARCHAR(20) NOT NULL CHECK (network IN ('Visa','Mastercard','Amex','RuPay','Diners')),
    tier                    VARCHAR(20) NOT NULL CHECK (tier IN ('entry','mid','premium','super-premium')),
    annual_fee              INTEGER NOT NULL DEFAULT 0,
    joining_fee             INTEGER NOT NULL DEFAULT 0,
    annual_fee_waiver_spend INTEGER,
    image_url               TEXT,
    apply_url               TEXT,
    description             TEXT,
    discontinued            BOOLEAN NOT NULL DEFAULT FALSE,
    discontinued_date       DATE,
    created_at              TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at              TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_cards_bank   ON cards(bank_id);
CREATE INDEX idx_cards_tier   ON cards(tier);
CREATE INDEX idx_cards_active ON cards(discontinued) WHERE discontinued = FALSE;

-- ─── SPEND CATEGORIES ─────────────────────────────────────────

CREATE TABLE spend_categories (
    id          UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    name        VARCHAR(50)  NOT NULL,
    slug        VARCHAR(30)  NOT NULL UNIQUE,
    description TEXT,
    sort_order  INTEGER NOT NULL DEFAULT 0,
    is_core     BOOLEAN NOT NULL DEFAULT TRUE
);

INSERT INTO spend_categories (name, slug, sort_order, is_core) VALUES
  ('Online Shopping','online',1,TRUE),('Food Delivery','food',2,TRUE),
  ('Groceries','grocery',3,TRUE),('Fuel','fuel',4,TRUE),
  ('Utilities & Bills','utilities',5,TRUE),('UPI Payments','upi',6,TRUE),
  ('Travel','travel',7,FALSE),('Dining Out','dining',8,FALSE),
  ('Rent','rent',9,FALSE),('Insurance','insurance',10,FALSE),
  ('Education','education',11,FALSE),('Entertainment','entertainment',12,FALSE),
  ('EMI Payments','emi',13,FALSE),('International','international',14,FALSE),
  ('Other','other',15,FALSE);

-- ─── CARD REWARDS ─────────────────────────────────────────────

CREATE TABLE card_rewards (
    id                UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    card_id           UUID NOT NULL REFERENCES cards(id) ON DELETE CASCADE,
    category_slug     VARCHAR(30) NOT NULL REFERENCES spend_categories(slug),
    reward_rate       NUMERIC(6,4) NOT NULL,
    monthly_cap_inr   INTEGER,
    min_spend_inr     INTEGER,
    merchant_specific VARCHAR(100),
    notes             TEXT,
    is_active         BOOLEAN NOT NULL DEFAULT TRUE,
    created_at        TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at        TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_rewards_card     ON card_rewards(card_id);
CREATE INDEX idx_rewards_category ON card_rewards(category_slug);
CREATE INDEX idx_rewards_active   ON card_rewards(card_id, category_slug) WHERE is_active = TRUE;

-- ─── CARD MILESTONES ──────────────────────────────────────────

CREATE TABLE card_milestones (
    id                   UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    card_id              UUID NOT NULL REFERENCES cards(id) ON DELETE CASCADE,
    spend_threshold_inr  INTEGER NOT NULL,
    bonus_type           VARCHAR(50) NOT NULL,
    bonus_value_inr      INTEGER NOT NULL,
    description          TEXT,
    period               VARCHAR(20) NOT NULL DEFAULT 'annual'
                         CHECK (period IN ('monthly','quarterly','annual')),
    is_active            BOOLEAN NOT NULL DEFAULT TRUE,
    created_at           TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_milestones_card ON card_milestones(card_id);

-- ─── CARD DEVALUATIONS ────────────────────────────────────────

CREATE TABLE card_devaluations (
    id                        UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    card_id                   UUID NOT NULL REFERENCES cards(id),
    change_type               VARCHAR(50) NOT NULL CHECK (change_type IN (
        'reward_rate_change','cap_change','benefit_removal',
        'fee_increase','milestone_change','partner_change'
    )),
    severity                  VARCHAR(20) NOT NULL CHECK (severity IN ('minor','moderate','major','critical')),
    description               TEXT NOT NULL,
    before_value              TEXT NOT NULL,
    after_value               TEXT NOT NULL,
    estimated_annual_loss_inr INTEGER NOT NULL DEFAULT 0,
    effective_date            DATE NOT NULL,
    source_url                TEXT,
    created_at                TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_devals_card     ON card_devaluations(card_id);
CREATE INDEX idx_devals_severity ON card_devaluations(severity);
CREATE INDEX idx_devals_date     ON card_devaluations(effective_date DESC);

-- ─── WAITLIST SIGNUPS ─────────────────────────────────────────

CREATE TABLE waitlist_signups (
    id               UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    email            VARCHAR(255) NOT NULL UNIQUE,
    spend_online     INTEGER,
    spend_food       INTEGER,
    spend_grocery    INTEGER,
    spend_fuel       INTEGER,
    spend_utilities  INTEGER,
    spend_upi        INTEGER,
    spend_total      INTEGER GENERATED ALWAYS AS (
        COALESCE(spend_online,0) + COALESCE(spend_food,0) +
        COALESCE(spend_grocery,0) + COALESCE(spend_fuel,0) +
        COALESCE(spend_utilities,0) + COALESCE(spend_upi,0)
    ) STORED,
    source           VARCHAR(50) DEFAULT 'homepage',
    converted_to_user BOOLEAN DEFAULT FALSE,
    created_at       TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_waitlist_email ON waitlist_signups(email);

-- ─── SIMULATION RUNS ──────────────────────────────────────────

CREATE TABLE simulation_runs (
    id                    UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    session_id            VARCHAR(100),
    user_id               UUID,
    spend_online          INTEGER NOT NULL DEFAULT 0,
    spend_food            INTEGER NOT NULL DEFAULT 0,
    spend_grocery         INTEGER NOT NULL DEFAULT 0,
    spend_fuel            INTEGER NOT NULL DEFAULT 0,
    spend_utilities       INTEGER NOT NULL DEFAULT 0,
    spend_upi             INTEGER NOT NULL DEFAULT 0,
    spend_total           INTEGER GENERATED ALWAYS AS (
        spend_online + spend_food + spend_grocery +
        spend_fuel + spend_utilities + spend_upi
    ) STORED,
    result_card_1_id      UUID REFERENCES cards(id),
    result_card_1_net     INTEGER,
    result_card_2_id      UUID REFERENCES cards(id),
    result_card_2_net     INTEGER,
    result_card_3_id      UUID REFERENCES cards(id),
    result_card_3_net     INTEGER,
    converted_to_waitlist BOOLEAN DEFAULT FALSE,
    created_at            TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX idx_simruns_session ON simulation_runs(session_id);
CREATE INDEX idx_simruns_date    ON simulation_runs(created_at DESC);

-- ═══════════════════════════════════════════════════════════════
-- RECOMMENDATION ENGINE FUNCTION
-- ═══════════════════════════════════════════════════════════════

CREATE OR REPLACE FUNCTION fn_simulate_best_cards(
    p_online     INTEGER DEFAULT 0,
    p_food       INTEGER DEFAULT 0,
    p_grocery    INTEGER DEFAULT 0,
    p_fuel       INTEGER DEFAULT 0,
    p_utilities  INTEGER DEFAULT 0,
    p_upi        INTEGER DEFAULT 0,
    p_top_n      INTEGER DEFAULT 5
)
RETURNS TABLE (
    card_id          UUID,
    card_name        VARCHAR,
    bank_name        VARCHAR,
    card_slug        VARCHAR,
    annual_fee       INTEGER,
    gross_annual_inr NUMERIC,
    net_annual_inr   NUMERIC,
    effective_rate   NUMERIC,
    breakdown        JSONB
)
LANGUAGE plpgsql STABLE
AS $$
DECLARE
    v_total_annual INTEGER;
BEGIN
    v_total_annual := (p_online + p_food + p_grocery + p_fuel + p_utilities + p_upi) * 12;

    RETURN QUERY
    WITH card_category_rewards AS (
        SELECT
            c.id AS cid,
            c.name AS cname,
            b.name AS bname,
            c.slug AS cslug,
            c.annual_fee AS cfee,
            cr.category_slug,
            -- Monthly reward = spend * rate, clamped to monthly cap
            LEAST(
                CASE cr.category_slug
                    WHEN 'online'    THEN p_online
                    WHEN 'food'      THEN p_food
                    WHEN 'grocery'   THEN p_grocery
                    WHEN 'fuel'      THEN p_fuel
                    WHEN 'utilities' THEN p_utilities
                    WHEN 'upi'       THEN p_upi
                    ELSE 0
                END * cr.reward_rate,
                COALESCE(cr.monthly_cap_inr, 999999999)
            ) * 12 AS annual_reward
        FROM cards c
        JOIN banks b ON b.id = c.bank_id
        JOIN card_rewards cr ON cr.card_id = c.id AND cr.is_active = TRUE
        WHERE c.discontinued = FALSE
          AND cr.category_slug IN ('online','food','grocery','fuel','utilities','upi')
    ),
    card_totals AS (
        SELECT
            cid, cname, bname, cslug, cfee,
            SUM(annual_reward) AS gross,
            jsonb_object_agg(category_slug, ROUND(annual_reward, 0)) AS breakdown_json
        FROM card_category_rewards
        GROUP BY cid, cname, bname, cslug, cfee
    )
    SELECT
        ct.cid,
        ct.cname,
        ct.bname,
        ct.cslug,
        ct.cfee,
        ROUND(ct.gross, 0),
        ROUND(ct.gross - ct.cfee, 0),
        CASE WHEN v_total_annual > 0
             THEN ROUND((ct.gross / v_total_annual) * 100, 2)
             ELSE 0
        END,
        ct.breakdown_json
    FROM card_totals ct
    ORDER BY (ct.gross - ct.cfee) DESC
    LIMIT p_top_n;
END;
$$;

-- ═══════════════════════════════════════════════════════════════
-- ANALYTICS VIEWS
-- ═══════════════════════════════════════════════════════════════

-- Top recommended cards (which cards win most simulations)
CREATE OR REPLACE VIEW v_top_recommended_cards AS
SELECT
    c.name AS card_name,
    b.name AS bank_name,
    COUNT(*) AS recommendation_count,
    ROUND(AVG(sr.result_card_1_net), 0) AS avg_net_reward
FROM simulation_runs sr
JOIN cards c ON c.id = sr.result_card_1_id
JOIN banks b ON b.id = c.bank_id
WHERE sr.result_card_1_id IS NOT NULL
GROUP BY c.name, b.name
ORDER BY recommendation_count DESC;

-- Waitlist spend profile distribution
CREATE OR REPLACE VIEW v_waitlist_spend_profiles AS
SELECT
    COUNT(*) AS total_signups,
    ROUND(AVG(spend_total), 0)     AS avg_monthly_spend,
    ROUND(AVG(spend_online), 0)    AS avg_online,
    ROUND(AVG(spend_food), 0)      AS avg_food,
    ROUND(AVG(spend_grocery), 0)   AS avg_grocery,
    ROUND(AVG(spend_fuel), 0)      AS avg_fuel,
    ROUND(AVG(spend_utilities), 0) AS avg_utilities,
    ROUND(AVG(spend_upi), 0)       AS avg_upi
FROM waitlist_signups
WHERE spend_total > 0;

-- ═══════════════════════════════════════════════════════════════
-- ROW LEVEL SECURITY (Supabase)
-- ═══════════════════════════════════════════════════════════════

-- Banks & cards: public read
ALTER TABLE banks ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read banks" ON banks FOR SELECT USING (true);

ALTER TABLE cards ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read cards" ON cards FOR SELECT USING (true);

ALTER TABLE spend_categories ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read categories" ON spend_categories FOR SELECT USING (true);

ALTER TABLE card_rewards ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read rewards" ON card_rewards FOR SELECT USING (true);

ALTER TABLE card_milestones ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read milestones" ON card_milestones FOR SELECT USING (true);

ALTER TABLE card_devaluations ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read devaluations" ON card_devaluations FOR SELECT USING (true);

-- Waitlist: anon can insert, only service role can read
ALTER TABLE waitlist_signups ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anon insert waitlist" ON waitlist_signups FOR INSERT WITH CHECK (true);

-- Simulation runs: anon can insert
ALTER TABLE simulation_runs ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anon insert simulations" ON simulation_runs FOR INSERT WITH CHECK (true);
