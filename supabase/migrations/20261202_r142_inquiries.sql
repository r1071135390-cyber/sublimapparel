-- supabase/migrations/20261202_r142_inquiries.sql
--
-- 2026-12-02 (R142): inquiries table for the public web forms.
--
-- Before R142 the contact form, the "Request a quote" modal, the
-- newsletter signup and the floating chat only built `mailto:` links —
-- nothing was ever stored server-side, so a lead existed only if the
-- customer pressed Send in their own mail client. R142 adds the
-- /api/inquiry and /api/chat-message Pages Functions, which store every
-- submission here and notify the sales inbox over SMTP.
--
-- One table covers all three submission types; `kind` tells them apart:
--     'quote'      — contact form / quote modal
--     'chat'       — floating chat widget
--     'newsletter' — homepage newsletter signup
--
-- Idempotent: safe to re-run.
--
-- No BEGIN/COMMIT wrapper on purpose. In the Supabase SQL Editor a single
-- failing statement inside a transaction rolls the whole thing back, so a
-- typo in the RLS section would silently leave the table uncreated. Each
-- statement below auto-commits on its own and every one of them is
-- idempotent, so a partial run can simply be re-run.
--
-- The project this site talks to is oioirgmwohibqeoobgla (R145 moved the
-- whole site database there from viyqjlfdguhycbvqbrny) — make sure the
-- SQL Editor is opened on THAT project.

-- ============================================================================
-- 1. inquiries table
-- ============================================================================
CREATE TABLE IF NOT EXISTS inquiries (
    id              BIGSERIAL PRIMARY KEY,
    -- Which form produced this row.
    kind            TEXT        NOT NULL DEFAULT 'quote'
                                CHECK (kind IN ('quote', 'chat', 'newsletter')),
    -- Contact details
    name            TEXT,
    email           TEXT        NOT NULL,
    company         TEXT,
    phone           TEXT,
    -- Project details (quote requests)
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
    -- Chat-specific
    topic           TEXT,
    -- File names the customer attached in the browser. The browser never
    -- uploads the bytes themselves, so this is a manifest only.
    artwork_files   TEXT[],
    -- Where the submission came from
    source_path     TEXT,
    source_label    TEXT,
    page_url        TEXT,
    user_agent      TEXT,
    -- Workflow
    status          TEXT        NOT NULL DEFAULT 'new'
                                CHECK (status IN ('new', 'contacted', 'quoted', 'closed')),
    created_at      TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at      TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Newest first is the only order the inbox ever needs.
CREATE INDEX IF NOT EXISTS idx_inquiries_created_at
    ON inquiries (created_at DESC);

CREATE INDEX IF NOT EXISTS idx_inquiries_kind
    ON inquiries (kind);

CREATE INDEX IF NOT EXISTS idx_inquiries_email
    ON inquiries (LOWER(email));

CREATE INDEX IF NOT EXISTS idx_inquiries_status
    ON inquiries (status);

-- Touch updated_at on every UPDATE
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

-- RLS: enable, but only service_role can read/write. The public forms
-- write through a Pages Function that holds the service role key.
ALTER TABLE inquiries ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS inquiries_service_all ON inquiries;
CREATE POLICY inquiries_service_all ON inquiries
    FOR ALL
    TO service_role
    USING (true)
    WITH CHECK (true);

-- ============================================================================
-- 2. Verify
-- ============================================================================
SELECT COUNT(*) AS inquiry_count FROM inquiries;

-- PostgREST caches the schema. Without this notification the API keeps
-- answering PGRST205 ("Could not find the table 'public.inquiries' in the
-- schema cache") right after the table was created.
NOTIFY pgrst, 'reload schema';
