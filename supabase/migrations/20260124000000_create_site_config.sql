-- Site-wide editable content (hero, footer, featured book, discography, projects, courses, social section)
-- Keys: hero, footer, featured_book, discography, projects, courses, social_section

CREATE TABLE IF NOT EXISTS site_config (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  key TEXT UNIQUE NOT NULL,
  value JSONB NOT NULL DEFAULT '{}',
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_site_config_key ON site_config(key);

ALTER TABLE site_config ENABLE ROW LEVEL SECURITY;

-- Public read (homepage and all visitors)
CREATE POLICY "Allow anon read site_config"
  ON site_config FOR SELECT TO anon, authenticated
  USING (true);

-- Only authenticated (Supabase Auth) can write
CREATE POLICY "Allow authenticated write site_config"
  ON site_config FOR ALL TO authenticated
  USING (true)
  WITH CHECK (true);

COMMENT ON TABLE site_config IS 'Site-wide content: hero, footer, featured book, discography, projects, courses, social section';
