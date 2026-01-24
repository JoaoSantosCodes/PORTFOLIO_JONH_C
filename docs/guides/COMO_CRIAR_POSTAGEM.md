# 📝 Como Criar uma Nova Postagem

**Data:** 24 de Janeiro de 2026  
**Status:** ✅ **Guia Completo**

---

## 🚀 Passo a Passo

### 1. **Acessar o Painel Administrativo**

1. Acesse: `http://localhost:5173/admin/login` (ou sua URL de produção)
2. Faça login com:
   - **Usuário:** `admin`
   - **Senha:** `admin123`

> ⚠️ **Nota:** Em produção, essas credenciais devem ser alteradas ou usar autenticação Supabase.

---

### 2. **Navegar para Criar Novo Post**

**Opção A: Pelo Dashboard**
1. Após o login, você estará no Dashboard (`/admin`)
2. Clique no botão **"Novo Post"** ou **"Criar Post"**
3. Ou use o atalho: `Ctrl + N`

**Opção B: URL Direta**
- Acesse diretamente: `/admin/posts/new`

---

### 3. **Preencher o Formulário**

O formulário possui várias seções organizadas em abas:

#### **Aba: Conteúdo**

**Campos Obrigatórios:**

1. **Título** ⭐
   - Título do post
   - Mínimo: 3 caracteres
   - Máximo: 100 caracteres
   - Exemplo: "Como Criar uma Nova Postagem"

2. **URL (Slug)** 🔗
   - Gerado automaticamente a partir do título
   - Você pode desativar a geração automática e personalizar
   - Deve ser único (sem espaços, apenas letras, números e hífens)
   - Exemplo: `como-criar-uma-nova-postagem`

3. **Resumo** 📄
   - Descrição curta do post (aparece na listagem)
   - Mínimo: 10 caracteres
   - Máximo: 300 caracteres
   - Exemplo: "Guia completo sobre como criar e publicar posts no blog"

4. **Categoria** 🏷️
   - Selecione uma categoria existente
   - Opções: Tecnologia, Criatividade, Automação, etc.

5. **Data** 📅
   - Data de publicação
   - Padrão: Data atual
   - Formato: YYYY-MM-DD

6. **Conteúdo** ✍️
   - Editor rich text (WYSIWYG)
   - Suporta formatação (negrito, itálico, listas, links, imagens)
   - Mínimo: 50 caracteres
   - Use o botão de imagem para inserir imagens

#### **Aba: SEO**

**Campos Opcionais (mas recomendados):**

1. **Meta Description**
   - Descrição para motores de busca
   - Ideal: 150-160 caracteres
   - Aparece nos resultados de busca

2. **Keywords**
   - Palavras-chave separadas por vírgula
   - Exemplo: "blog, tutorial, guia, postagem"

3. **OG Image**
   - URL da imagem para compartilhamento social
   - Tamanho recomendado: 1200x630px
   - Formato: JPG ou PNG

4. **Twitter Card**
   - Tipo de card para Twitter
   - Opções: `summary` ou `summary_large_image`

#### **Aba: Publicação**

1. **Status de Publicação**
   - ☑️ **Publicado:** Post visível no blog
   - ☐ **Rascunho:** Post salvo mas não visível

2. **Data Agendada** (Opcional)
   - Agende publicação para data futura
   - Formato: YYYY-MM-DD HH:MM

---

### 4. **Recursos do Editor**

#### **Barra de Ferramentas**

- **Formatação de Texto:**
  - Negrito (Ctrl+B)
  - Itálico (Ctrl+I)
  - Sublinhado
  - Tachado

- **Estrutura:**
  - Títulos (H1, H2, H3)
  - Listas (ordenadas e não ordenadas)
  - Citações
  - Código inline e blocos

- **Inserção:**
  - Links (Ctrl+K)
  - Imagens (botão de imagem)
  - Linha horizontal

- **Cores:**
  - Cor do texto
  - Cor de fundo

#### **Inserir Imagem**

1. Clique no botão de imagem na barra de ferramentas
2. Abre o **Gerenciador de Mídia**
3. Opções:
   - **Upload:** Fazer upload de nova imagem
   - **Buscar:** Buscar imagens existentes
   - **URL:** Inserir URL de imagem externa

4. Se usar Supabase Storage:
   - Imagem será salva no bucket `images`
   - URL pública será gerada automaticamente

#### **Preview**

- Clique em **"Visualizar"** para ver como ficará
- Abre em nova aba
- Atualiza em tempo real

---

### 5. **Salvar o Post**

#### **Auto-save (Automático)**

- O sistema salva automaticamente a cada 30 segundos
- Indicador visual mostra quando está salvando
- Rascunhos salvos em `localStorage` ou Supabase

#### **Salvar Manualmente**

1. Clique no botão **"Salvar"** ou **"Publicar"**
2. O sistema valida todos os campos
3. Se houver erros, eles serão exibidos
4. Se tudo estiver OK, o post é salvo

**Onde é salvo:**
- **Com Supabase:** Salvo no banco de dados (tabela `blog_posts`)
- **Sem Supabase:** Salvo no `localStorage` do navegador

---

### 6. **Validação**

O sistema valida automaticamente:

- ✅ Título preenchido (mínimo 3 caracteres)
- ✅ Slug único (não pode duplicar)
- ✅ Resumo preenchido (mínimo 10 caracteres)
- ✅ Conteúdo preenchido (mínimo 50 caracteres)
- ✅ Data válida
- ✅ URL de imagem válida (se fornecida)

**Feedback Visual:**
- ✅ Campo válido: Borda verde
- ❌ Campo inválido: Borda vermelha + mensagem de erro
- ⚠️ Campo com aviso: Borda amarela

---

## 🎯 Exemplo Prático

### Criando um Post "Como Usar o Supabase"

1. **Título:** "Como Usar o Supabase no Projeto"
2. **Slug:** `como-usar-supabase-no-projeto` (gerado automaticamente)
3. **Resumo:** "Guia completo sobre integração e uso do Supabase como backend para o projeto."
4. **Categoria:** Tecnologia
5. **Data:** 2026-01-24
6. **Conteúdo:** 
   ```html
   <h2>Introdução</h2>
   <p>O Supabase é uma excelente alternativa ao Firebase...</p>
   <h2>Configuração</h2>
   <p>Primeiro, instale o pacote...</p>
   ```
7. **SEO:**
   - Meta Description: "Aprenda a integrar Supabase no seu projeto React. Guia completo com exemplos práticos."
   - Keywords: "supabase, react, backend, tutorial"
8. **Status:** Publicado

---

## 💡 Dicas e Truques

### Atalhos de Teclado

- `Ctrl + N` - Criar novo post (no Dashboard)
- `Ctrl + K` - Inserir link (no editor)
- `Ctrl + B` - Negrito (no editor)
- `Ctrl + I` - Itálico (no editor)
- `Ctrl + U` - Abrir gerenciador de mídia

### Boas Práticas

1. **Títulos:**
   - Seja claro e descritivo
   - Use palavras-chave relevantes
   - Mantenha entre 40-60 caracteres

2. **Slugs:**
   - Use hífens, não underscores
   - Mantenha curto e descritivo
   - Evite caracteres especiais

3. **Resumo:**
   - Seja conciso
   - Capture a essência do post
   - Use para chamar atenção

4. **Conteúdo:**
   - Use formatação para melhorar legibilidade
   - Inclua imagens relevantes
   - Quebre em seções com títulos

5. **SEO:**
   - Sempre preencha meta description
   - Use keywords relevantes
   - Adicione imagem OG para compartilhamento

---

## 🔄 Fluxo Completo

```
1. Login → /admin/login
   ↓
2. Dashboard → /admin
   ↓
3. Criar Post → /admin/posts/new
   ↓
4. Preencher Formulário
   ↓
5. Inserir Conteúdo (Editor)
   ↓
6. Configurar SEO (Opcional)
   ↓
7. Definir Status (Publicado/Rascunho)
   ↓
8. Salvar/Publicar
   ↓
9. Redirecionado para Dashboard
   ↓
10. Post visível no blog (/blog)
```

---

## 🐛 Solução de Problemas

### Erro: "Esta URL já está em uso"

**Solução:** Altere o slug para um valor único.

### Erro: "Campo obrigatório não preenchido"

**Solução:** Verifique se todos os campos obrigatórios estão preenchidos:
- Título
- Resumo
- Conteúdo

### Imagem não aparece

**Solução:**
1. Verifique se a URL da imagem é válida
2. Se usando Supabase, verifique se o bucket `images` existe
3. Verifique se a imagem é pública

### Post não aparece no blog

**Solução:**
1. Verifique se o status está como "Publicado"
2. Verifique se a data não está no futuro
3. Recarregue a página do blog

---

## 📚 Recursos Adicionais

- **Dashboard:** `/admin` - Gerenciar todos os posts
- **Editar Post:** `/admin/posts/edit/:slug` - Editar post existente
- **Visualizar Post:** `/blog/:slug` - Ver post publicado

---

## ✅ Checklist de Criação

Antes de publicar, verifique:

- [ ] Título preenchido e descritivo
- [ ] Slug único e válido
- [ ] Resumo claro e atrativo
- [ ] Conteúdo completo e formatado
- [ ] Categoria selecionada
- [ ] Data correta
- [ ] Meta description preenchida (SEO)
- [ ] Imagem OG configurada (opcional)
- [ ] Status definido (Publicado/Rascunho)
- [ ] Preview visualizado
- [ ] Sem erros de validação

---

**Última Atualização:** 24/01/2026
