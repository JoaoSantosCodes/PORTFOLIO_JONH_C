# 🗄️ Guia de Configuração do Supabase

**Data:** 24 de Janeiro de 2026  
**Status:** ✅ Estrutura Preparada

---

## 📋 Visão Geral

O projeto está preparado para integração com Supabase como backend. A estrutura está pronta e pode ser ativada facilmente quando necessário.

---

## 🎯 O que está Preparado

### ✅ Estrutura Criada

1. **`src/lib/supabase/config.ts`**
   - ✅ Configuração do Supabase
   - ✅ Verificação de disponibilidade
   - ✅ Funções de configuração

2. **`src/lib/supabase/client.ts`**
   - ✅ Cliente Supabase preparado
   - ✅ Verificação de disponibilidade
   - ✅ Código comentado pronto para uso

3. **`src/lib/supabase/auth.ts`**
   - ✅ Funções de autenticação preparadas
   - ✅ Sign in, sign up, sign out
   - ✅ Get current user/session

4. **`src/lib/supabase/blog.ts`**
   - ✅ Funções para blog posts
   - ✅ CRUD completo preparado
   - ✅ Integração com tipos existentes

5. **`src/lib/supabase/storage.ts`**
   - ✅ Funções para storage de imagens
   - ✅ Upload, delete, list images
   - ✅ Public URL generation

---

## 🚀 Como Ativar o Supabase

### Passo 1: Instalar o Pacote

```bash
npm install @supabase/supabase-js
```

### Passo 2: Configurar Variáveis de Ambiente

Crie `.env.local` (não commitado):

```env
VITE_SUPABASE_URL=https://qbapuboiqfxzarygmxlc.supabase.co
VITE_SUPABASE_ANON_KEY=sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu
```

**⚠️ IMPORTANTE:** 
- Use `.env.local` para variáveis locais
- Nunca commite `.env.local` no Git
- Use `VITE_SUPABASE_ANON_KEY` (publishable key) no cliente
- `VITE_SUPABASE_SERVICE_KEY` (secret key) apenas server-side

### Passo 3: Criar Tabela no Supabase

Acesse o SQL Editor no Supabase Dashboard e execute:

```sql
-- Criar tabela de blog posts
CREATE TABLE IF NOT EXISTS blog_posts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  excerpt TEXT,
  content TEXT,
  category TEXT,
  date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  read_time TEXT,
  published BOOLEAN DEFAULT true,
  seo_meta_description TEXT,
  seo_keywords TEXT,
  seo_og_image TEXT,
  seo_twitter_card TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Criar índice para busca
CREATE INDEX IF NOT EXISTS idx_blog_posts_slug ON blog_posts(slug);
CREATE INDEX IF NOT EXISTS idx_blog_posts_published ON blog_posts(published);
CREATE INDEX IF NOT EXISTS idx_blog_posts_date ON blog_posts(date DESC);

-- Habilitar Row Level Security (RLS)
ALTER TABLE blog_posts ENABLE ROW LEVEL SECURITY;

-- Política: Todos podem ler posts publicados
CREATE POLICY "Public posts are viewable by everyone"
  ON blog_posts FOR SELECT
  USING (published = true);

-- Política: Apenas autenticados podem criar/editar/deletar
CREATE POLICY "Users can insert their own posts"
  ON blog_posts FOR INSERT
  WITH CHECK (auth.role() = 'authenticated');

CREATE POLICY "Users can update their own posts"
  ON blog_posts FOR UPDATE
  USING (auth.role() = 'authenticated');

CREATE POLICY "Users can delete their own posts"
  ON blog_posts FOR DELETE
  USING (auth.role() = 'authenticated');
```

### Passo 4: Criar Storage Bucket

1. Acesse Storage no Supabase Dashboard
2. Crie um bucket chamado `images`
3. Configure como público (para imagens de posts)
4. Configure políticas de acesso:

```sql
-- Política: Todos podem ler imagens
CREATE POLICY "Public images are viewable by everyone"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'images');

-- Política: Apenas autenticados podem fazer upload
CREATE POLICY "Users can upload images"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'images' AND auth.role() = 'authenticated');

-- Política: Apenas autenticados podem deletar
CREATE POLICY "Users can delete images"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'images' AND auth.role() = 'authenticated');
```

### Passo 5: Descomentar Código

**Arquivo:** `src/lib/supabase/client.ts`

Descomente:

```tsx
import { createClient } from '@supabase/supabase-js';
import { isSupabaseConfigured, getSupabaseUrl, getSupabaseAnonKey } from './config';

export const supabase = isSupabaseConfigured()
  ? createClient(getSupabaseUrl(), getSupabaseAnonKey(), {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;

export const getSupabaseClient = () => {
  if (!isSupabaseAvailable()) {
    return null;
  }
  return supabase;
};
```

Repita para outros arquivos (`auth.ts`, `blog.ts`, `storage.ts`).

### Passo 6: Integrar com Código Existente

**Arquivo:** `src/lib/blog-storage.ts`

Adicione fallback para Supabase:

```tsx
import { getAllBlogPostsFromSupabase } from './supabase/blog';

export const getAllBlogPosts = async (includeDrafts = false) => {
  // Try Supabase first
  if (isSupabaseAvailable()) {
    try {
      const posts = await getAllBlogPostsFromSupabase(includeDrafts);
      if (posts.length > 0) {
        return posts;
      }
    } catch (error) {
      console.error('Error fetching from Supabase, falling back to localStorage:', error);
    }
  }
  
  // Fallback to localStorage
  return getAllBlogPostsFromStorage(includeDrafts);
};
```

---

## 📊 Funcionalidades Disponíveis

### Autenticação

- ✅ Sign in com email/password
- ✅ Sign up com email/password
- ✅ Sign out
- ✅ Get current user
- ✅ Get current session
- ✅ Auto refresh tokens
- ✅ Session persistence

### Blog Posts

- ✅ Listar posts
- ✅ Buscar post por slug
- ✅ Criar post
- ✅ Atualizar post
- ✅ Deletar post
- ✅ Filtrar por publicado/rascunho
- ✅ Ordenar por data

### Storage (Imagens)

- ✅ Upload de imagens
- ✅ Deletar imagens
- ✅ Listar imagens
- ✅ URLs públicas
- ✅ Compressão automática (via Supabase)

---

## 🔧 Configuração Avançada

### Row Level Security (RLS)

Configure políticas de segurança no Supabase:

```sql
-- Exemplo: Apenas posts do usuário autenticado
CREATE POLICY "Users can only see their own posts"
  ON blog_posts FOR SELECT
  USING (auth.uid() = user_id);
```

### Real-time Subscriptions

```tsx
// Escutar mudanças em tempo real
const subscription = supabase
  .channel('blog_posts')
  .on('postgres_changes', 
    { event: '*', schema: 'public', table: 'blog_posts' },
    (payload) => {
      console.log('Change received!', payload);
    }
  )
  .subscribe();
```

### Full-Text Search

```sql
-- Criar índice para busca full-text
CREATE INDEX IF NOT EXISTS idx_blog_posts_search 
ON blog_posts USING gin(to_tsvector('portuguese', title || ' ' || excerpt || ' ' || content));
```

---

## 🧪 Testando

### Teste de Conexão

```tsx
import { isSupabaseAvailable, getSupabaseClient } from '@/lib/supabase';

const testConnection = async () => {
  if (!isSupabaseAvailable()) {
    console.log('Supabase not configured');
    return;
  }

  const supabase = getSupabaseClient();
  const { data, error } = await supabase.from('blog_posts').select('count');

  if (error) {
    console.error('Connection error:', error);
  } else {
    console.log('Connected successfully!', data);
  }
};
```

### Teste de Autenticação

```tsx
import { signIn } from '@/lib/supabase/auth';

const testAuth = async () => {
  try {
    const { user, session } = await signIn('email@example.com', 'password');
    console.log('Signed in:', user);
  } catch (error) {
    console.error('Auth error:', error);
  }
};
```

---

## 📝 Notas Importantes

### Segurança

- ✅ **Nunca exponha a service key no cliente**
- ✅ Use apenas `anon_key` (publishable key) no cliente
- ✅ Configure RLS (Row Level Security) no Supabase
- ✅ Valide dados no servidor (Edge Functions)

### Performance

- ✅ Use índices para queries frequentes
- ✅ Use paginação para listas grandes
- ✅ Cache resultados quando apropriado
- ✅ Use real-time apenas quando necessário

### Migração

**Estratégia de Migração:**
1. Manter localStorage como fallback
2. Migrar dados gradualmente
3. Usar Supabase como fonte primária
4. Sincronizar quando necessário

---

## 🔄 Próximas Melhorias

1. **Migração de Dados:**
   - Script para migrar posts do localStorage
   - Sincronização bidirecional
   - Backup automático

2. **Autenticação:**
   - Integrar com AdminContext
   - Substituir autenticação local
   - Adicionar refresh tokens

3. **Storage:**
   - Substituir base64 por Supabase Storage
   - CDN automático
   - Otimização de imagens

---

## 📚 Referências

- [Supabase Documentation](https://supabase.com/docs)
- [Supabase JavaScript Client](https://supabase.com/docs/reference/javascript/introduction)
- [Row Level Security](https://supabase.com/docs/guides/auth/row-level-security)
- [Storage Guide](https://supabase.com/docs/guides/storage)

---

**Última Atualização:** 24/01/2026
