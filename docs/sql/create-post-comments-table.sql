-- Create post_comments table for Supabase
-- Run this SQL in your Supabase SQL Editor

CREATE TABLE IF NOT EXISTS post_comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  post_slug TEXT NOT NULL,
  author_name TEXT NOT NULL,
  author_email TEXT NOT NULL,
  content TEXT NOT NULL,
  approved BOOLEAN DEFAULT true,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_post_comments_post_slug ON post_comments(post_slug);
CREATE INDEX IF NOT EXISTS idx_post_comments_created_at ON post_comments(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_post_comments_approved ON post_comments(approved) WHERE approved = true;

ALTER TABLE post_comments ENABLE ROW LEVEL SECURITY;

-- Anyone can insert a comment
CREATE POLICY "Allow public insert comment" ON post_comments
  FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Anyone can read approved comments
CREATE POLICY "Allow public read approved" ON post_comments
  FOR SELECT
  TO anon, authenticated
  USING (approved = true);

-- Only authenticated (admin) can read all / update / delete
CREATE POLICY "Allow authenticated read all" ON post_comments
  FOR SELECT TO authenticated USING (true);

CREATE POLICY "Allow authenticated update" ON post_comments
  FOR UPDATE TO authenticated USING (true);

CREATE POLICY "Allow authenticated delete" ON post_comments
  FOR DELETE TO authenticated USING (true);

COMMENT ON TABLE post_comments IS 'Blog post comments (approved by default; admin can moderate)';
