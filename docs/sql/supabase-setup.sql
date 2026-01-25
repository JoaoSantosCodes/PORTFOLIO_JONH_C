-- ============================================
-- Supabase Setup SQL Script
-- ============================================
-- Execute este script no SQL Editor do Supabase Dashboard
-- https://supabase.com/dashboard/project/YOUR_PROJECT_ID/sql/new
-- ============================================

-- ============================================
-- 1. Criar Tabela de Blog Posts
-- ============================================

CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  category TEXT,
  date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  read_time TEXT,
  tags TEXT[] DEFAULT '{}',
  published BOOLEAN DEFAULT true,
  seo_meta_description TEXT,
  seo_keywords TEXT,
  seo_og_image TEXT,
  seo_twitter_card TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ============================================
-- 2. Criar Índices para Performance
-- ============================================

CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published);
CREATE INDEX IF NOT EXISTS idx_blog_posts_date ON blog_posts(date DESC);
CREATE INDEX IF NOT EXISTS idx_blog_posts_category ON blog_posts(category);
CREATE INDEX IF NOT EXISTS idx_blog_posts_tags ON blog_posts USING gin(tags);

-- Índice para busca full-text (opcional, requer extensão)
-- CREATE EXTENSION IF NOT EXISTS pg_trgm;
-- CREATE INDEX IF NOT EXISTS idx_blog_posts_search 
-- ON blog_posts USING gin(to_tsvector('portuguese', title || ' ' || COALESCE(excerpt, '') || ' ' || COALESCE(content, '')));

-- ============================================
-- 3. Habilitar Row Level Security (RLS)
-- ============================================

ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- ============================================
-- 4. Políticas de Segurança
-- ============================================

-- Política: Todos podem ler posts publicados
CREATE POLICY "Public posts are viewable by everyone"
  ON blog_posts FOR SELECT
  USING (published = true);

-- Política: Apenas autenticados podem criar posts
CREATE POLICY "Authenticated users can insert posts"
  ON blog_posts FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

-- Política: Apenas autenticados podem atualizar posts
CREATE POLICY "Authenticated users can update posts"
  ON blog_posts FOR UPDATE
  USING (auth.role() = 'authenticated')
  WITH CHECK (auth.role() = 'authenticated');

-- Política: Apenas autenticados podem deletar posts
CREATE POLICY "Authenticated users can delete posts"
  ON blog_posts FOR DELETE
  USING (auth.role() = 'authenticated');

-- ============================================
-- 5. Função para Atualizar updated_at
-- ============================================

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger para atualizar updated_at automaticamente
CREATE TRIGGER update_blog_posts_updated_at
  BEFORE UPDATE ON blog_posts
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();

-- ============================================
-- 6. Storage Policies (para bucket 'images')
-- ============================================
-- Execute após criar o bucket 'images' no Storage

-- Política: Todos podem ler imagens
CREATE POLICY "Public images are viewable by everyone"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'images');

-- Política: Apenas autenticados podem fazer upload
CREATE POLICY "Authenticated users can upload images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'images' AND auth.role() = 'authenticated');

-- Política: Apenas autenticados podem deletar
CREATE POLICY "Authenticated users can delete images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'images' AND auth.role() = 'authenticated');

-- ============================================
-- 7. Verificação
-- ============================================

-- Verificar se tabela foi criada
SELECT table_name, column_name, data_type 
FROM information_schema.columns 
WHERE table_name = 'blog_posts'
ORDER BY ordinal_position;

-- Verificar políticas RLS
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual
FROM pg_policies
WHERE tablename = 'blog_posts';
