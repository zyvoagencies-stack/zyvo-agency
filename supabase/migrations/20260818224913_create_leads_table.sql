/*
# Create leads table for ZYVO enquiry form

1. New Tables
- `leads`
- `id` (uuid, primary key)
- `name` (text, not null) — submitter's name
- `email` (text, not null) — submitter's email
- `business` (text) — optional business/brand name
- `plan` (text) — interested package (ZYVO Start / Grow / Scale / Custom Plan)
- `message` (text) — optional goals message
- `created_at` (timestamptz, default now())
2. Security
- Enable RLS on `leads`.
- Allow anon + authenticated INSERT so the public contact form can submit enquiries.
- No SELECT/UPDATE/DELETE for anon — enquiries are private to the agency owner (via dashboard/auth later).
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  email text NOT NULL,
  business text,
  plan text,
  message text,
  created_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "anon_insert_leads" ON leads;
CREATE POLICY "anon_insert_leads"
ON leads FOR INSERT
TO anon, authenticated
WITH CHECK (true);
