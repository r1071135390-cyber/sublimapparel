-- supabase/migrations/20261203_r145_target_project.sql
--
-- 2026-12-03 (R145): full schema for the TARGET Supabase project
-- oioirgmwohibqeoobgla (https://oioirgmwohibqeoobgla.supabase.co).
--
-- Why this file exists
-- --------------------
-- The site has been talking to the Supabase project viyqjlfdguhycbvqbrny
-- since day one. That project is not owned by us, so the whole site
-- database is being moved into the owner's own project. This script
-- recreates that database inside the new project so the data copy has
-- somewhere to land.
--
-- Status: APPLIED and LIVE as of 2026-12-03. The copy ran, the row
-- counts and every cell were verified identical against the source, and
-- the Cloudflare Pages deployment now points COZE_SUPABASE_URL /
-- COZE_SUPABASE_SERVICE_ROLE_KEY at oioirgmwohibqeoobgla. The old
-- project was left untouched and still holds the original data as a
-- rollback source.
--
-- The column list below was dumped from the LIVE source project
-- (GET /rest/v1/ OpenAPI schema, captured 2026-12-03) — not guessed
-- from the migration history — so the target matches the source
-- exactly, including the columns the older migrations added late.
--
-- Deltas versus the source project
-- --------------------------------
--   * proforma_invoices gains bank_confirmed_at / bank_confirmed_by /
--     bank_reference / bank_notes. The source project never got those
--     columns, so the /pay page's "I have wired the money" button has
--     been failing there. The target fixes that.
--   * proforma_invoices_revisions is created. The source project does
--     not have it either, so /admin/edit-pi/ cannot snapshot a PI.
--   * The CHECK constraints are deliberately PERMISSIVE supersets of
--     what the code writes, so a row copied from the source can never
--     hit a constraint violation on the way in.
--
-- How to run
-- ----------
-- Open the SQL Editor of the TARGET project (oioirgmwohibqeoobgla) and
-- paste the whole file. Everything is idempotent — IF NOT EXISTS /
-- DROP IF EXISTS / CREATE OR REPLACE throughout — so a partial run can
-- simply be re-run.
--
-- There is deliberately NO BEGIN/COMMIT wrapper. In the Supabase SQL
-- Editor a single failing statement inside one big transaction rolls
-- everything back, which would hide the offending statement. Each
-- statement below auto-commits on its own.
--
-- AFTER the data copy has run, re-run this same file once more: the
-- last section re-points the id sequences at the copied rows'
-- max(id), so new PIs / payments get ids that continue after the
-- migrated ones instead of colliding with them.

-- ============================================================================
-- 0. Schema-wide grants
-- ============================================================================
-- PostgREST reaches the tables as the `service_role` role. RLS is bypassed
-- by that role, but the table-level GRANT is still required — without it
-- every query answers "permission denied for table …".
--
-- These are also the default privileges of a fresh Supabase project, but
-- stating them explicitly means the script does not depend on how the
-- project was provisioned.
GRANT USAGE ON SCHEMA public TO postgres, anon, authenticated, service_role;

-- ============================================================================
-- 1. proforma_invoices
-- ============================================================================
CREATE TABLE IF NOT EXISTS proforma_invoices (
  id                          BIGSERIAL PRIMARY KEY,
  pi_number                   TEXT NOT NULL UNIQUE,
  status                      TEXT NOT NULL DEFAULT 'draft',
  issue_date                  DATE NOT NULL DEFAULT CURRENT_DATE,
  valid_until                 DATE,
  paid_at                     TIMESTAMPTZ,
  created_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  lead_time_days              INTEGER NOT NULL DEFAULT 25,
  production_time_days        INTEGER NOT NULL DEFAULT 20,
  payment_terms               TEXT NOT NULL DEFAULT '30% deposit, 70% before shipment',
  payment_percentage          INTEGER NOT NULL DEFAULT 30,
  customer_name               TEXT,
  customer_email              TEXT,
  customer_phone              TEXT,
  customer_company            TEXT,
  customer_address            TEXT,
  items                       JSONB NOT NULL DEFAULT '[]'::jsonb,
  subtotal_cents              INTEGER NOT NULL DEFAULT 0,
  shipping_cents              INTEGER NOT NULL DEFAULT 0,
  total_cents                 INTEGER NOT NULL DEFAULT 0,
  currency                    TEXT NOT NULL DEFAULT 'usd',
  amount_due_cents            INTEGER,
  amount_paid_cents           INTEGER NOT NULL DEFAULT 0,
  lead_time_text              TEXT,
  payment_terms_text          TEXT,
  shipping_label              TEXT,
  shipping_method             TEXT,
  image_url                   TEXT,
  inquiry_id                  BIGINT,
  quote_id                    BIGINT,
  stripe_client_secret        TEXT,
  stripe_payment_intent_id    TEXT,
  payment_site                TEXT NOT NULL DEFAULT 'sublimapparel',
  metadata                    JSONB NOT NULL DEFAULT '{}'::jsonb,

  -- R145: bank-transfer confirmation trail. The source project never
  -- received these four columns, which is why POST
  -- /api/pi/{pi_number}/confirm-bank failed there. Written by
  -- functions/api/pi/pi-actions/confirm-bank.ts.
  bank_confirmed_at           TIMESTAMPTZ,
  bank_confirmed_by           TEXT,
  bank_reference              TEXT,
  bank_notes                  TEXT
);

-- The status state machine. Superset of every value the code writes:
--   draft / sent / paid / partially_paid / pending_bank / canceled / expired
-- ('partially_paid' was added by R133 for deposit-then-balance PIs.)
ALTER TABLE proforma_invoices
  DROP CONSTRAINT IF EXISTS proforma_invoices_status_check;
ALTER TABLE proforma_invoices
  ADD CONSTRAINT proforma_invoices_status_check
  CHECK (status IN (
    'draft','sent','paid','partially_paid','pending_bank','canceled','expired'
  ));

-- Multi-site whitelist. Keep in sync with ALLOWED_SITE_SLUGS in
-- functions/api/stripe/*.ts and functions/api/pi/stripe-payment-*.ts.
ALTER TABLE proforma_invoices
  DROP CONSTRAINT IF EXISTS proforma_invoices_payment_site_check;
ALTER TABLE proforma_invoices
  ADD CONSTRAINT proforma_invoices_payment_site_check
  CHECK (payment_site IN ('sublimapparel'));

CREATE INDEX IF NOT EXISTS idx_proforma_invoices_pi_number
  ON proforma_invoices(pi_number);
CREATE INDEX IF NOT EXISTS idx_proforma_invoices_status
  ON proforma_invoices(status);
CREATE INDEX IF NOT EXISTS idx_proforma_invoices_stripe_payment_intent_id
  ON proforma_invoices(stripe_payment_intent_id);
CREATE INDEX IF NOT EXISTS idx_proforma_invoices_payment_site
  ON proforma_invoices(payment_site);
CREATE INDEX IF NOT EXISTS idx_proforma_invoices_customer_email
  ON proforma_invoices(customer_email);
CREATE INDEX IF NOT EXISTS idx_proforma_invoices_amount_paid_cents
  ON proforma_invoices(amount_paid_cents);
-- text_pattern_ops so the LIKE 'SA2026…%' lookup used by the PI number
-- allocator stays an index range scan (see 20261005_r113_next_pi_number_rpc.sql).
CREATE INDEX IF NOT EXISTS idx_proforma_invoices_pi_number_pattern
  ON proforma_invoices (pi_number text_pattern_ops);

-- auto-bump updated_at
CREATE OR REPLACE FUNCTION trg_set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS proforma_invoices_set_updated_at ON proforma_invoices;
CREATE TRIGGER proforma_invoices_set_updated_at
  BEFORE UPDATE ON proforma_invoices
  FOR EACH ROW
  EXECUTE FUNCTION trg_set_updated_at();

ALTER TABLE proforma_invoices ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS proforma_invoices_deny_all ON proforma_invoices;
CREATE POLICY proforma_invoices_deny_all
  ON proforma_invoices
  FOR ALL
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

-- ============================================================================
-- 2. payments
-- ============================================================================
-- The payments table predates the migration history (it was created in
-- the Supabase dashboard), so this block is transcribed from the live
-- source project's OpenAPI schema rather than from a migration file.
CREATE TABLE IF NOT EXISTS payments (
  id                          BIGSERIAL PRIMARY KEY,
  created_at                  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  stripe_payment_intent_id    TEXT,
  stripe_checkout_session_id  TEXT,
  stripe_customer_id          TEXT,
  stripe_charge_id            TEXT,
  scenario                    TEXT NOT NULL DEFAULT 'shop_order',
  status                      TEXT NOT NULL DEFAULT 'pending',
  last_error                  TEXT,
  amount_cents                BIGINT NOT NULL,
  currency                    TEXT NOT NULL DEFAULT 'usd',
  customer_name               TEXT,
  customer_email              TEXT,
  customer_phone              TEXT,
  customer_company            TEXT,
  inquiry_id                  TEXT,
  quote_id                    TEXT,
  pi_id                       TEXT,
  order_items                 JSONB,
  metadata                    JSONB NOT NULL DEFAULT '{}'::jsonb,
  payment_site                TEXT NOT NULL DEFAULT 'sublimapparel',
  paid_at                     TIMESTAMPTZ,
  refunded_at                 TIMESTAMPTZ
);

-- scenario values written by the code:
--   shop_order (checkout-session.ts), pi_payment (mark-received.ts,
--   stripe-payment-intent.ts, stripe-payment-link.ts),
--   inquiry_deposit / sample_fee / bulk_deposit (create-payment-intent.ts)
ALTER TABLE payments
  DROP CONSTRAINT IF EXISTS payments_scenario_check;
ALTER TABLE payments
  ADD CONSTRAINT payments_scenario_check
  CHECK (scenario IN (
    'shop_order','pi_payment','inquiry_deposit','sample_fee','bulk_deposit'
  ));

-- status values written by the code:
--   pending / succeeded / failed / canceled / refunded
ALTER TABLE payments
  DROP CONSTRAINT IF EXISTS payments_status_check;
ALTER TABLE payments
  ADD CONSTRAINT payments_status_check
  CHECK (status IN (
    'pending','succeeded','failed','canceled','refunded'
  ));

ALTER TABLE payments
  DROP CONSTRAINT IF EXISTS payments_payment_site_check;
ALTER TABLE payments
  ADD CONSTRAINT payments_payment_site_check
  CHECK (payment_site IN ('sublimapparel'));

CREATE INDEX IF NOT EXISTS idx_payments_pi_id_status
  ON payments(pi_id, status);
CREATE INDEX IF NOT EXISTS idx_payments_stripe_payment_intent_id
  ON payments(stripe_payment_intent_id);
CREATE INDEX IF NOT EXISTS idx_payments_status
  ON payments(status);
CREATE INDEX IF NOT EXISTS idx_payments_payment_site
  ON payments(payment_site);
CREATE INDEX IF NOT EXISTS idx_payments_payment_site_status
  ON payments(payment_site, status);

ALTER TABLE payments ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS payments_deny_all ON payments;
CREATE POLICY payments_deny_all
  ON payments
  FOR ALL
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

-- ============================================================================
-- 3. customers
-- ============================================================================
CREATE TABLE IF NOT EXISTS customers (
  id              BIGSERIAL PRIMARY KEY,
  customer_name   TEXT NOT NULL,
  company         TEXT,
  address         TEXT,
  phone           TEXT,
  email           TEXT,
  pi_count        INTEGER NOT NULL DEFAULT 0,
  last_used_at    TIMESTAMPTZ,
  created_by      BIGINT,
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Case-insensitive lookup key on (name + email).
--
-- This is an INDEX, not a table constraint: Postgres does not accept
-- expressions inside a table-level UNIQUE constraint, only inside a
-- UNIQUE INDEX. (The source project's own migration file wrote it as a
-- constraint and therefore never created it.)
--
-- Deliberately NOT unique: the source data is copied in verbatim, and
-- two customers that share a name and an empty e-mail would make a
-- unique index fail to build. Nothing at runtime relies on the
-- uniqueness — /api/admin/customers/* only reads the table.
CREATE INDEX IF NOT EXISTS idx_customers_name_email_lower
  ON customers (LOWER(customer_name), COALESCE(LOWER(email), ''));

CREATE INDEX IF NOT EXISTS idx_customers_name_lower
  ON customers (LOWER(customer_name));
CREATE INDEX IF NOT EXISTS idx_customers_company_lower
  ON customers (LOWER(COALESCE(company, '')));
CREATE INDEX IF NOT EXISTS idx_customers_email_lower
  ON customers (LOWER(COALESCE(email, '')));

CREATE OR REPLACE FUNCTION customers_touch_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_customers_touch_updated_at ON customers;
CREATE TRIGGER trg_customers_touch_updated_at
  BEFORE UPDATE ON customers
  FOR EACH ROW
  EXECUTE FUNCTION customers_touch_updated_at();

ALTER TABLE customers ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS customers_service_all ON customers;
CREATE POLICY customers_service_all
  ON customers
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- 4. bank_accounts
-- ============================================================================
CREATE TABLE IF NOT EXISTS bank_accounts (
  id                  BIGSERIAL PRIMARY KEY,
  site_slug           TEXT NOT NULL DEFAULT 'sublimapparel',
  currency            TEXT NOT NULL,
  label               TEXT NOT NULL,
  symbol              TEXT NOT NULL,
  beneficiary         TEXT NOT NULL,
  company_address     TEXT NOT NULL,
  bank_name           TEXT NOT NULL,
  account             TEXT NOT NULL,
  swift               TEXT NOT NULL,
  bank_address        TEXT NOT NULL,
  iban                TEXT,
  bank_country        TEXT,
  routing_number      TEXT,
  cnaps               TEXT,
  intermediary_bank   TEXT,
  notes               TEXT,
  created_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at          TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CONSTRAINT bank_accounts_site_currency_unique UNIQUE (site_slug, currency)
);

CREATE OR REPLACE FUNCTION bank_accounts_set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS bank_accounts_updated_at ON bank_accounts;
CREATE TRIGGER bank_accounts_updated_at
  BEFORE UPDATE ON bank_accounts
  FOR EACH ROW
  EXECUTE FUNCTION bank_accounts_set_updated_at();

ALTER TABLE bank_accounts ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS bank_accounts_deny_all ON bank_accounts;
CREATE POLICY bank_accounts_deny_all
  ON bank_accounts
  FOR ALL
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

-- No seed rows on purpose. The real receiving account / SWIFT / CNAPS
-- values are copied from the source project by the migration function;
-- seeding placeholders here would overwrite them with ON CONFLICT
-- semantics that do not match the real data.

-- ============================================================================
-- 5. proforma_invoices_revisions
-- ============================================================================
-- Missing from the source project. /admin/edit-pi/ snapshots the
-- pre-edit row here before every PATCH; without the table the edit
-- endpoint fails.
CREATE TABLE IF NOT EXISTS proforma_invoices_revisions (
  revision_id                BIGSERIAL PRIMARY KEY,
  pi_id                      BIGINT NOT NULL,
  pi_number                  TEXT NOT NULL,
  revision_number            INTEGER NOT NULL,
  saved_at                   TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  change_note                TEXT NOT NULL DEFAULT '',
  source                     TEXT NOT NULL DEFAULT 'manual',

  status                     TEXT NOT NULL,
  issue_date                 DATE NOT NULL,
  valid_until                DATE,
  lead_time_days             INTEGER,
  production_time_days       INTEGER,
  payment_terms              TEXT,
  payment_percentage         INTEGER,
  payment_terms_text         TEXT,
  lead_time_text             TEXT,
  shipping_label             TEXT,
  shipping_method            TEXT,

  customer_name              TEXT,
  customer_email             TEXT,
  customer_phone             TEXT,
  customer_company           TEXT,
  customer_address           TEXT,

  items                      JSONB NOT NULL DEFAULT '[]'::jsonb,

  subtotal_cents             INTEGER NOT NULL DEFAULT 0,
  shipping_cents             INTEGER NOT NULL DEFAULT 0,
  total_cents                INTEGER NOT NULL DEFAULT 0,
  currency                   TEXT NOT NULL DEFAULT 'usd',
  amount_due_cents           INTEGER,
  amount_paid_cents          INTEGER NOT NULL DEFAULT 0,

  stripe_client_secret       TEXT,
  stripe_payment_intent_id   TEXT,
  payment_site               TEXT NOT NULL DEFAULT 'sublimapparel',

  metadata                   JSONB NOT NULL DEFAULT '{}'::jsonb
);

CREATE INDEX IF NOT EXISTS idx_proforma_invoices_revisions_pi_id
  ON proforma_invoices_revisions(pi_id);
CREATE INDEX IF NOT EXISTS idx_proforma_invoices_revisions_pi_number
  ON proforma_invoices_revisions(pi_number);
CREATE INDEX IF NOT EXISTS idx_proforma_invoices_revisions_saved_at
  ON proforma_invoices_revisions(saved_at DESC);

ALTER TABLE proforma_invoices_revisions ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS proforma_invoices_revisions_deny_all
  ON proforma_invoices_revisions;
CREATE POLICY proforma_invoices_revisions_deny_all
  ON proforma_invoices_revisions
  FOR ALL
  TO anon, authenticated
  USING (false)
  WITH CHECK (false);

-- ============================================================================
-- 6. inquiries
-- ============================================================================
-- The R142 lead table. It may already exist in the target project (the
-- owner created it there by hand) — IF NOT EXISTS keeps that intact.
CREATE TABLE IF NOT EXISTS inquiries (
  id              BIGSERIAL PRIMARY KEY,
  kind            TEXT NOT NULL DEFAULT 'quote'
                    CHECK (kind IN ('quote', 'chat', 'newsletter')),
  name            TEXT,
  email           TEXT NOT NULL,
  company         TEXT,
  phone           TEXT,
  product         TEXT,
  quantity        TEXT,
  process         TEXT,
  fabric          TEXT,
  design_status   TEXT,
  size_breakdown  TEXT,
  ship_country    TEXT,
  ship_zip        TEXT,
  deadline        TEXT,
  message         TEXT,
  topic           TEXT,
  artwork_files   TEXT[],
  source_path     TEXT,
  source_label    TEXT,
  page_url        TEXT,
  user_agent      TEXT,
  status          TEXT NOT NULL DEFAULT 'new'
                    CHECK (status IN ('new', 'contacted', 'quoted', 'closed')),
  created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_inquiries_created_at
  ON inquiries (created_at DESC);
CREATE INDEX IF NOT EXISTS idx_inquiries_kind
  ON inquiries (kind);
CREATE INDEX IF NOT EXISTS idx_inquiries_email
  ON inquiries (LOWER(email));
CREATE INDEX IF NOT EXISTS idx_inquiries_status
  ON inquiries (status);

CREATE OR REPLACE FUNCTION inquiries_touch_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_inquiries_touch_updated_at ON inquiries;
CREATE TRIGGER trg_inquiries_touch_updated_at
  BEFORE UPDATE ON inquiries
  FOR EACH ROW
  EXECUTE FUNCTION inquiries_touch_updated_at();

ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS inquiries_service_all ON inquiries;
CREATE POLICY inquiries_service_all
  ON inquiries
  FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);

-- ============================================================================
-- 7. Reporting views (R124)
-- ============================================================================
-- "this customer was charged twice" — one row per PI that collected
-- money from more than one PaymentIntent.
CREATE OR REPLACE VIEW v_duplicate_pi_payments AS
WITH per_intent AS (
  SELECT DISTINCT ON (stripe_payment_intent_id)
         pi_id,
         stripe_payment_intent_id,
         amount_cents,
         currency,
         metadata->>'pi_number'  AS pi_number,
         paid_at
    FROM payments
   WHERE status = 'succeeded'
     AND pi_id IS NOT NULL
     AND stripe_payment_intent_id IS NOT NULL
   ORDER BY stripe_payment_intent_id, created_at DESC
)
SELECT pi_id,
       MIN(pi_number)                    AS pi_number,
       COUNT(*)                          AS succeeded_intent_count,
       SUM(amount_cents)                 AS total_paid_cents,
       MIN(currency)                     AS currency,
       MIN(paid_at)                      AS first_paid_at,
       MAX(paid_at)                      AS last_paid_at,
       ARRAY_AGG(stripe_payment_intent_id) AS intent_ids
  FROM per_intent
 GROUP BY pi_id
HAVING COUNT(*) > 1;

-- every PI that still has an unpaid intent hanging off it
CREATE OR REPLACE VIEW v_pending_pi_intents AS
SELECT pi_id,
       metadata->>'pi_number'  AS pi_number,
       stripe_payment_intent_id,
       amount_cents,
       currency,
       customer_name,
       customer_email,
       created_at
  FROM payments
 WHERE status = 'pending'
   AND stripe_payment_intent_id IS NOT NULL
 ORDER BY created_at DESC;

-- ============================================================================
-- 8. next_pi_number RPC (R113)
-- ============================================================================
CREATE OR REPLACE FUNCTION public.next_pi_number(p_prefix text)
RETURNS text
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public, pg_temp
AS $$
DECLARE
  v_max int := 0;
  v_last text;
  v_suffix int;
BEGIN
  IF p_prefix IS NULL OR p_prefix !~ '^SA[0-9]{8}$' THEN
    RAISE EXCEPTION 'next_pi_number: invalid prefix %, expected SA + YYYYMMDD', p_prefix;
  END IF;

  SELECT pi_number
    INTO v_last
    FROM proforma_invoices
   WHERE pi_number LIKE p_prefix || '%'
     AND pi_number ~ ('^' || p_prefix || '[0-9]+$')
   ORDER BY pi_number DESC
   LIMIT 1;

  IF v_last IS NULL THEN
    RETURN p_prefix || '0001';
  END IF;

  BEGIN
    v_suffix := CAST(SUBSTRING(v_last FROM (LENGTH(p_prefix) + 1)) AS int) + 1;
  EXCEPTION WHEN OTHERS THEN
    RETURN p_prefix || '0001';
  END;

  IF v_suffix > 9999 THEN
    RAISE EXCEPTION 'next_pi_number: prefix % has exhausted all 4-digit suffixes (10000+)', p_prefix;
  END IF;

  RETURN p_prefix || LPAD(v_suffix::text, 4, '0');
END;
$$;

REVOKE ALL ON FUNCTION public.next_pi_number(text) FROM PUBLIC;
REVOKE ALL ON FUNCTION public.next_pi_number(text) FROM anon;
REVOKE ALL ON FUNCTION public.next_pi_number(text) FROM authenticated;
GRANT EXECUTE ON FUNCTION public.next_pi_number(text) TO service_role;

-- ============================================================================
-- 9. Grants for the service role
-- ============================================================================
-- The GRANTs are wrapped in a DO block that skips anything that does not
-- exist. The Supabase SQL Editor runs the whole script in one transaction,
-- so a bare `GRANT … ON SEQUENCE inquiries_id_seq` would abort and roll
-- back every statement above it whenever a sequence happens to be named
-- differently (a table created by hand in the dashboard, for example).
DO $$
DECLARE
  r   text;
  sql text;
BEGIN
  FOREACH r IN ARRAY ARRAY[
    'proforma_invoices',
    'payments',
    'customers',
    'bank_accounts',
    'proforma_invoices_revisions',
    'inquiries',
    'v_duplicate_pi_payments',
    'v_pending_pi_intents'
  ] LOOP
    IF to_regclass('public.' || r) IS NOT NULL THEN
      sql := 'GRANT ALL ON TABLE public.' || quote_ident(r) || ' TO service_role';
      EXECUTE sql;
    END IF;
  END LOOP;

  FOREACH r IN ARRAY ARRAY[
    'proforma_invoices_id_seq',
    'payments_id_seq',
    'customers_id_seq',
    'bank_accounts_id_seq',
    'proforma_invoices_revisions_revision_id_seq',
    'inquiries_id_seq'
  ] LOOP
    IF to_regclass('public.' || r) IS NOT NULL THEN
      sql := 'GRANT ALL ON SEQUENCE public.' || quote_ident(r) || ' TO service_role';
      EXECUTE sql;
    END IF;
  END LOOP;
END $$;

-- ============================================================================
-- 10. Tell PostgREST the schema changed
-- ============================================================================
-- Without this notification the API keeps answering PGRST205 ("Could
-- not find the table 'public.X' in the schema cache") even though the
-- table exists. This is the exact error that made the inquiry form look
-- broken on 2026-12-03.
NOTIFY pgrst, 'reload schema';

-- ============================================================================
-- 11. Reset the id sequences to the copied rows
-- ============================================================================
-- The data copy inserts explicit ids, which does NOT advance the
-- sequence. Without this, the next PI created in the target would get
-- id=1 and collide with a migrated row.
--
-- Run this section again AFTER the data copy has finished. It is
-- idempotent and self-adjusting: it reads MAX(id) from each table.
--
-- setval(seq, 1, false)  -> next value is 1   (table is empty)
-- setval(seq, n, true)   -> next value is n+1 (max id is n)
--
-- Written as a DO block so a table that has no sequence (or does not
-- exist yet) is skipped instead of aborting the whole script.
DO $$
DECLARE
  t     text;
  c     text;
  seq   text;
  mx    bigint;
BEGIN
  FOREACH t IN ARRAY ARRAY[
    'proforma_invoices',
    'payments',
    'customers',
    'bank_accounts',
    'proforma_invoices_revisions',
    'inquiries'
  ] LOOP
    IF to_regclass('public.' || t) IS NULL THEN
      CONTINUE;
    END IF;

    c := CASE WHEN t = 'proforma_invoices_revisions' THEN 'revision_id' ELSE 'id' END;
    seq := pg_get_serial_sequence('public.' || t, c);
    IF seq IS NULL THEN
      CONTINUE;
    END IF;

    EXECUTE format('SELECT MAX(%I) FROM public.%I', c, t) INTO mx;
    IF mx IS NULL THEN
      PERFORM setval(seq, 1, false);
    ELSE
      PERFORM setval(seq, mx, true);
    END IF;
  END LOOP;
END $$;

-- ============================================================================
-- 12. Verify
-- ============================================================================
SELECT 'proforma_invoices' AS t, COUNT(*) FROM proforma_invoices
UNION ALL SELECT 'payments', COUNT(*) FROM payments
UNION ALL SELECT 'customers', COUNT(*) FROM customers
UNION ALL SELECT 'bank_accounts', COUNT(*) FROM bank_accounts
UNION ALL SELECT 'proforma_invoices_revisions', COUNT(*) FROM proforma_invoices_revisions
UNION ALL SELECT 'inquiries', COUNT(*) FROM inquiries;

SELECT pi_number, status, total_cents, currency, payment_site
  FROM proforma_invoices
 ORDER BY id DESC
 LIMIT 5;

-- refresh the schema cache one final time
NOTIFY pgrst, 'reload schema';
