-- Outworld Initial Schema
-- Run this in your Supabase SQL editor

-- Region lookup table
CREATE TABLE IF NOT EXISTS regions (
  code        TEXT NOT NULL,
  country_code TEXT NOT NULL,
  name        TEXT NOT NULL,
  country     TEXT NOT NULL,
  center_lat  DOUBLE PRECISION,
  center_lng  DOUBLE PRECISION,
  bbox_north  DOUBLE PRECISION,
  bbox_south  DOUBLE PRECISION,
  bbox_east   DOUBLE PRECISION,
  bbox_west   DOUBLE PRECISION,
  PRIMARY KEY (code, country_code)
);

-- Seed regions
INSERT INTO regions (code, country_code, name, country, center_lat, center_lng, bbox_north, bbox_south, bbox_east, bbox_west) VALUES
  ('MSU', 'LSO', 'Maseru', 'Lesotho', -29.3134, 27.4844, -29.0, -29.6, 27.8, 27.1),
  ('MSU', 'ZWE', 'Masvingo', 'Zimbabwe', -20.0637, 30.8276, -19.5, -21.0, 31.5, 30.0),
  ('HRE', 'ZWE', 'Harare', 'Zimbabwe', -17.8252, 31.0335, -17.6, -18.1, 31.3, 30.8),
  ('BYO', 'ZWE', 'Bulawayo', 'Zimbabwe', -20.1325, 28.6265, -19.9, -20.4, 28.9, 28.3),
  ('GAB', 'BWA', 'Gaborone', 'Botswana', -24.6282, 25.9231, -24.4, -24.9, 26.2, 25.6),
  ('LUN', 'ZMB', 'Lusaka', 'Zambia', -15.4167, 28.2833, -15.2, -15.6, 28.5, 28.0),
  ('JNB', 'ZAF', 'Johannesburg', 'South Africa', -26.2041, 28.0473, -25.8, -26.5, 28.4, 27.7)
ON CONFLICT (code, country_code) DO NOTHING;

-- Minted OAT tokens
CREATE TABLE IF NOT EXISTS oat_tokens (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  token       TEXT UNIQUE NOT NULL,
  lat         DOUBLE PRECISION NOT NULL,
  lng         DOUBLE PRECISION NOT NULL,
  region_code TEXT NOT NULL,
  owner_id    UUID,
  status      TEXT DEFAULT 'active',
  created_at  TIMESTAMPTZ DEFAULT now(),
  metadata    JSONB DEFAULT '{}'
);

CREATE INDEX IF NOT EXISTS idx_oat_tokens_region ON oat_tokens(region_code);
CREATE INDEX IF NOT EXISTS idx_oat_tokens_token  ON oat_tokens(token);
CREATE INDEX IF NOT EXISTS idx_oat_tokens_owner  ON oat_tokens(owner_id);

-- User profiles
CREATE TABLE IF NOT EXISTS profiles (
  id          UUID PRIMARY KEY,
  username    TEXT UNIQUE,
  created_at  TIMESTAMPTZ DEFAULT now()
);

-- RLS
ALTER TABLE oat_tokens ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Anyone can read tokens" ON oat_tokens;
DROP POLICY IF EXISTS "Anyone can insert tokens" ON oat_tokens;
DROP POLICY IF EXISTS "Users can claim tokens" ON oat_tokens;

CREATE POLICY "Anyone can read tokens" ON oat_tokens FOR SELECT USING (true);
CREATE POLICY "Anyone can insert tokens" ON oat_tokens FOR INSERT WITH CHECK (true);
CREATE POLICY "Users can claim tokens" ON oat_tokens FOR UPDATE USING (true) WITH CHECK (true);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Anyone can read profiles" ON profiles FOR SELECT USING (true);
