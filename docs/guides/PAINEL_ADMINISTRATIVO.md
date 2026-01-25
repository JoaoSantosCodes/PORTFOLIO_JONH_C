# 🎛️ Painel Administrativo

**Data:** 26 de Janeiro de 2026  
**Status:** ✅ **Implementado**

---

## 📋 Visão Geral

O painel administrativo centraliza **tudo que pode ser modificado no projeto**: posts do blog, configurações da home, mensagens de contato, inscritos na newsletter e comentários dos posts. Em toda tela do admin há uma navegação (Posts | Configurações | Mensagens | Newsletter | Comentários) para trocar de área.

---

## 🗂️ Áreas do painel

| Área | Rota | O que você modifica / gerencia |
|------|------|---------------------------------|
| **Posts** | `/admin` | Lista, cria, edita e exclui posts do blog; rascunhos; mídia |
| **Configurações** | `/admin/site` | Textos da home: hero, livro, discografia, projetos, cursos, rodapé, redes sociais |
| **Mensagens** | `/admin/contact-messages` | Mensagens recebidas pelo formulário de contato (`/contact`); marcar como lida |
| **Newsletter** | `/admin/newsletter` | Lista de e-mails inscritos pelo formulário do rodapé |
| **Comentários** | `/admin/comments` | Comentários dos posts do blog; aprovar, rejeitar ou excluir |

- **Criar/editar post:** `/admin/posts/new` e `/admin/posts/edit/:slug`
- As áreas **Mensagens**, **Newsletter** e **Comentários** dependem das tabelas no Supabase (`contact_messages`, `newsletter_subscribers`, `post_comments`). Se a tabela não existir, a tela mostra lista vazia e instruções. Veja `docs/CONCLUIR_PENDENCIAS.md` para os SQLs.

---

## 🔐 Acesso ao Painel

### Credenciais Padrão

- **URL:** `/admin/login`
- **Usuário:** `admin`
- **Senha:** `admin123`

> ⚠️ **Importante:** Em produção, altere essas credenciais ou implemente autenticação mais robusta.

---

## 🚀 Funcionalidades

### 1. **Dashboard** (`/admin`)

- Lista todos os posts do blog
- Visualização de título, resumo, data, categoria
- Ações rápidas: Editar e Excluir
- Botão para criar novo post

### 2. **Criar Post** (`/admin/posts/new`)

- Formulário completo para criar novos posts
- Campos:
  - **Título:** Título do post
  - **URL (Slug):** Gerado automaticamente ou personalizado
  - **Resumo:** Descrição curta (aparece na listagem)
  - **Categoria:** Tecnologia, Criatividade, Automação, etc.
  - **Data:** Data de publicação
  - **Conteúdo:** HTML formatado (Editor Rich Text)
  - **SEO:** Meta description, keywords, OG image, Twitter card
  - **Status:** Publicado ou Rascunho

**📖 Guia Completo:** Ver `docs/guides/COMO_CRIAR_POSTAGEM.md`

### 3. **Editar Post** (`/admin/posts/edit/:slug`)

- Mesmo formulário de criação, pré-preenchido
- Permite atualizar qualquer campo do post

### 4. **Visualização**

- Botão "Visualizar" no formulário abre o post em nova aba
- Permite ver como ficará antes de publicar

### 5. **Configurações do site** (`/admin/site`)

Permite gerenciar **todo o conteúdo da página inicial** sem editar código:

| Aba | O que controla |
|-----|-----------------|
| **Página inicial** | Textos do Hero: badge, nome, manifesto (linhas 1 e 2), tagline, texto do indicador de scroll |
| **Livro** | Livro em destaque: título da seção (ex. "Obras Literárias"), título do livro, descrição, descrição complementar (opcional), link (ex. Amazon), formatos, capa |
| **Discografia** | Álbum e faixa em preview no player: título do álbum, ano, faixa, duração, links Spotify/SoundCloud |
| **Projetos** | Lista de projetos multidisciplinares (título, subtítulo, descrição, link, tags). Se houver itens, a home usa esse grid; senão, mantém o layout bento padrão |
| **Cursos** | Cursos da seção "Educação & Mentoria": título, avaliação, número de alunos, link |
| **Últimas atualizações** | Seção de redes sociais: exibir ou não, título da seção, quantidade máxima de itens |
| **Rodapé** | Nome da marca, frase do rodapé, texto de copyright, exibir ano |

- Acesso pelo link **"Configurações"** na navegação do admin ou em `/admin/site`.
- As alterações são salvas na tabela **`site_config`** do Supabase (chave/valor em JSON).
- **Requisito:** login com **Supabase Auth** para poder salvar; visitantes e o próprio site leem os dados em modo público.

**Criar a tabela no Supabase:** execute o SQL em `docs/sql/create-site-config-table.sql` no SQL Editor do projeto.

### 6. **Mensagens de contato** (`/admin/contact-messages`)

- Lista todas as mensagens enviadas pelo formulário em `/contact`
- Agrupadas em **Não lidas** e **Lidas**
- Ação: marcar como lida
- **Requisito:** tabela `contact_messages` no Supabase e leitura autenticada (RLS). SQL: `docs/sql/create-contact-table.sql`

### 7. **Inscritos na newsletter** (`/admin/newsletter`)

- Lista os e-mails cadastrados no formulário do rodapé
- Exibe data de inscrição
- **Requisito:** tabela `newsletter_subscribers` no Supabase. SQL: `docs/sql/create-newsletter-table.sql`

### 8. **Comentários dos posts** (`/admin/comments`)

- Lista todos os comentários dos posts do blog
- Ações: **Aprovar**, **Rejeitar** (ocultar do post), **Excluir**
- Link para abrir o post em nova aba
- **Requisito:** tabela `post_comments` no Supabase. SQL: `docs/sql/create-post-comments-table.sql`

---

## 💾 Armazenamento

### LocalStorage (Atual)

Os posts são salvos no `localStorage` do navegador:

- **Chave de lista:** `blog_posts_custom`
- **Chave de conteúdo completo:** `blog_posts_full_custom`

### Migração para API (Futuro)

O sistema está preparado para migrar para uma API. Basta atualizar as funções em `src/lib/blog-storage.ts`:

```typescript
// Exemplo de migração para API
export const saveBlogPost = async (post: BlogPost): Promise<void> => {
  const response = await fetch('/api/blog/posts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(post),
  });
  if (!response.ok) throw new Error('Failed to save post');
};
```

---

## 🎨 Interface

### Design

- Interface consistente com o tema do site
- Cards premium com animações suaves
- Formulários intuitivos e responsivos
- Feedback visual com toasts (Sonner)

### Componentes Utilizados

- `shadcn/ui` para componentes base
- `framer-motion` para animações
- `react-router-dom` para navegação
- `sonner` para notificações

---

## 🔒 Segurança

### Autenticação Atual

- Autenticação básica via `AdminContext`
- Credenciais armazenadas em `localStorage`
- Rotas protegidas com `ProtectedRoute`

### Melhorias Recomendadas

1. **Autenticação JWT:** Implementar tokens JWT
2. **API Backend:** Criar API REST para gerenciar posts
3. **Validação:** Adicionar validação de formulários mais robusta
4. **Permissões:** Sistema de roles e permissões
5. **Auditoria:** Log de ações administrativas

---

## 📝 Como Usar

### Criar um Novo Post

1. Acesse `/admin/login`
2. Faça login com as credenciais
3. Clique em "Novo Post"
4. Preencha os campos:
   - Título: "Meu Novo Artigo"
   - O slug será gerado automaticamente: "meu-novo-artigo"
   - Resumo: Breve descrição
   - Categoria: Selecione uma categoria
   - Data: Escolha a data de publicação
   - Conteúdo: HTML formatado
5. Clique em "Criar Post"

### Editar um Post

1. No dashboard, clique em "Editar" no post desejado
2. Modifique os campos necessários
3. Clique em "Atualizar Post"

### Excluir um Post

1. No dashboard, clique em "Excluir" no post desejado
2. Confirme a exclusão

---

## 🛠️ Estrutura de Arquivos

```
src/
├── contexts/
│   └── AdminContext.tsx          # Contexto de autenticação
├── components/
│   └── admin/
│       └── ProtectedRoute.tsx     # Componente de rota protegida
├── pages/
│   └── admin/
│       ├── Login.tsx              # Página de login
│       ├── Dashboard.tsx           # Dashboard principal
│       └── PostForm.tsx            # Formulário de criação/edição
└── lib/
    └── blog-storage.ts             # Funções de armazenamento
```

---

## 🔄 Integração com o Blog

O sistema de armazenamento está integrado com:

- `BlogPostList`: Lista posts do storage
- `BlogPost`: Exibe post individual do storage
- `BlogSearch`: Busca funciona com posts do storage

---

## 📚 Próximos Passos

1. **Editor Rich Text:** Implementar editor WYSIWYG (ex: TipTap, Quill)
2. **Upload de Imagens:** Sistema de upload e gerenciamento de imagens
3. **Rascunhos:** Sistema de rascunhos e publicação agendada
4. **Tags:** Sistema de tags além de categorias
5. **SEO Avançado:** Campos para meta tags personalizadas
6. **Estatísticas:** Visualização de views, likes, etc.

---

## ⚙️ Configuração

### Alterar Credenciais

Edite `src/contexts/AdminContext.tsx`:

```typescript
const login = async (username: string, password: string): Promise<boolean> => {
  // Altere aqui
  if (username === 'seu_usuario' && password === 'sua_senha') {
    // ...
  }
};
```

### Adicionar Categorias

Edite `src/pages/admin/PostForm.tsx`:

```typescript
<SelectContent>
  <SelectItem value="Tecnologia">Tecnologia</SelectItem>
  <SelectItem value="Nova Categoria">Nova Categoria</SelectItem>
</SelectContent>
```

---

**Última Atualização:** 26/01/2026
