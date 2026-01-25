-- ============================================
-- Adicionar Coluna de Tags ao blog_posts
-- ============================================
-- Execute este script no SQL Editor do Supabase Dashboard
-- https://supabase.com/dashboard/project/YOUR_PROJECT_ID/sql/new
-- ============================================

-- Adicionar coluna tags (array de strings)
ALTER TABLE blog_posts 
ADD COLUMN IF NOT EXISTS tags TEXT[] DEFAULT '{}';

-- Criar índice GIN para busca eficiente em arrays
CREATE INDEX IF NOT EXISTS idx_blog_posts_tags 
ON blog_posts USING gin(tags);

-- Comentário na coluna
COMMENT ON COLUMN blog_posts.tags IS 'Array de tags para organização e busca dos posts';

-- ============================================
-- Exemplo de uso:
-- ============================================
-- Buscar posts por tag:
-- SELECT * FROM blog_posts WHERE 'react' = ANY(tags);
--
-- Buscar posts com múltiplas tags:
-- SELECT * FROM blog_posts WHERE tags && ARRAY['react', 'typescript'];
--
-- Contar posts por tag:
-- SELECT unnest(tags) as tag, COUNT(*) 
-- FROM blog_posts 
-- WHERE published = true 
-- GROUP BY tag 
-- ORDER BY COUNT(*) DESC;
