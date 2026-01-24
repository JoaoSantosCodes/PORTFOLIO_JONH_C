# 🎛️ Painel Administrativo

**Data:** 24 de Janeiro de 2026  
**Status:** ✅ **Implementado**

---

## 📋 Visão Geral

O painel administrativo permite gerenciar o conteúdo do blog sem precisar editar código diretamente. Você pode criar, editar e excluir posts através de uma interface web amigável.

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

**Última Atualização:** 24/01/2026
