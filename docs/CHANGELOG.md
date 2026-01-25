# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Semantic Versioning](https://semver.org/lang/pt-BR/).

## [1.2.0] - 2026-01-24

### ✨ Adicionado
- **Hero com foto de perfil**: Campo `heroImage` no Hero (admin); layout duas colunas (foto à esquerda, texto à direita) quando há URL
- **Upload de imagem no Hero**: Uso de `ImageUrlOrFileField` — colar URL ou enviar arquivo do computador (JPEG, PNG, GIF, WebP até 5 MB)
- **Efeito 3D na foto do Hero**: Mesmo efeito do card do livro — `perspective` + `rotateY(-15deg) rotateX(5deg)` no hover
- **Transição P&B → cor na foto**: Foto 100% preto e branco em repouso; ao passar o mouse, ganha cor e efeito 3D (transição 0,6s)
- **@playwright/test** em `devDependencies` para rodar E2E em qualquer ambiente

### 🔧 Melhorado
- **Hero (com foto)**: Badge e nome centralizados na coluna da direita; parágrafos e CTA centralizados; alinhamento vertical com `items-start` e `md:pt-1`
- **Hero (geral)**: Ordem do bloco — tagline antes do CTA “INICIAR EXPERIÊNCIA”; animação de flutuação contínua com `useInView` + fallback por scroll no topo; animações de entrada suaves (`easeSuave`) em todos os elementos
- **Últimas Atualizações**: Carrossel no estilo Projetos — 3 itens por página, até 9 publicações de redes diferentes, setas e “N de Total”; `maxItems` padrão 9
- **Admin Cursos**: Mesma lógica dos Projetos — pills por curso, um formulário por vez, adicionar/remover
- **Validação e docs**: `VALIDACAO_PROJETO_ORGANIZACAO.md` com melhorias, pendências e organização; link no README

### 🐛 Corrigido
- Teste `EducationSection`: ajuste para carrossel (1 curso visível por vez); assertiva apenas do primeiro curso.

### 📚 Documentação
- `docs/status/VALIDACAO_PROJETO_ORGANIZACAO.md` — validação, checklist e próximos passos
- README — link para o documento de validação na seção “Documentação rápida”

---

## [1.1.0] - 2026-01-24

### ✨ Adicionado
- **Validação em Tempo Real**: Validação enquanto digita no PostForm e Login
- **Componente PageTransition**: Transições suaves entre páginas com Framer Motion
- **BlogPostCard**: Componente separado e memoizado para melhor performance
- **MediaManager**: Gerenciador completo de mídia com upload, busca e gerenciamento
- **FormError**: Componente reutilizável para exibição de erros de formulário
- **FieldStatus**: Componente para indicadores visuais de status de validação
- **Highlighting de Texto**: Destaque de termos de busca nos resultados do blog
- **Atalhos de Teclado**: Sistema completo de atalhos (Ctrl+U, Ctrl+K, Esc) no MediaManager
- **Contadores de Caracteres**: Feedback visual de progresso em campos de formulário
- **Animações de Micro-interações**: Animações suaves em botões, navegação e cards
- **Skeletons Contextuais**: Loading states específicos por seção (Dashboard)
- **Componente ImageOptimized**: Componente para otimização de imagens (preparado para uso futuro)
- **Search Utils**: Utilitários para busca e highlighting de texto
- **URL Validation**: Validação e sanitização de URLs
- **HTML Sanitizer**: Biblioteca completa de sanitização HTML (proteção XSS)
- **Auth Utils**: Utilitários de autenticação (validação, sanitização, rate limiting)
- **Keyboard Shortcuts Hook**: Hook customizado para gerenciar atalhos de teclado
- **Editor Context**: Context para integração do editor com outros componentes

### 🔧 Melhorado
- **Performance**: 
  - Bundle principal reduzido de ~197KB para 37KB (81% de redução)
  - Code splitting granular no Vite (chunks mais específicos)
  - Memoização extensiva (useMemo, useCallback, React.memo)
  - Lazy loading de rotas não críticas
- **UX/UI**:
  - Feedback visual imediato em formulários
  - Indicadores de status (bordas coloridas, ícones)
  - Animações suaves com Framer Motion
  - Micro-interações em elementos interativos
  - Loading states melhorados com skeletons contextuais
- **Acessibilidade**:
  - ARIA labels e descriptions completos
  - Navegação por teclado aprimorada
  - Atalhos de teclado documentados
  - Focus management melhorado
- **ErrorBoundary**: 
  - Animações suaves
  - Múltiplas opções de navegação
  - UX aprimorada com ícones e mensagens claras
- **NotFound Page**:
  - Animações melhoradas
  - Múltiplas opções de navegação
  - Design mais profissional
- **BlogSearch**:
  - Highlighting de resultados
  - Animações suaves
  - Botão "Limpar filtros"
  - Feedback visual melhorado
- **Login**:
  - Validação em tempo real
  - Indicadores visuais de status
  - Contador de caracteres para senha
  - Botão desabilitado quando formulário inválido
- **PostForm**:
  - Validação em tempo real em todos os campos
  - Contadores de caracteres (título e resumo)
  - Feedback visual imediato
  - Handlers otimizados com memoização

### 🐛 Corrigido
- Erro de sintaxe JSX no Dashboard (ternário incompleto)
- Extensão de arquivo incorreta (search-utils.ts → search-utils.tsx)
- Variáveis não definidas após refatoração manual (emptyStateVariants, resultsVariants)
- Meta tag depreciada removida (apple-mobile-web-app-capable)

### 📚 Documentação
- 11 novos arquivos de documentação (MELHORIAS_24_01_PARTE10-20)
- Guia de atalhos de teclado criado
- Resumos completos de melhorias
- Documentação de validação em tempo real
- Documentação de otimizações de performance

---

## [1.0.0] - 2026-01-24

### ✨ Adicionado
- Portfolio completo com seções: Hero, Obras Literárias, Discografia, Projetos, Educação
- Componentes UI com shadcn/ui
- Sistema de rotas com React Router
- Animações com Framer Motion
- Error Boundary para tratamento de erros
- Loading states e lazy loading de componentes
- SEO completo (meta tags, Open Graph, Twitter Cards)
- Acessibilidade (ARIA labels, roles semânticos)
- TypeScript com strict mode habilitado
- GitHub Actions para CI/CD
- Workflow de deploy automático
- Templates de Issues e Pull Requests
- Documentação completa (README, CONTRIBUTING, CHANGELOG)

### 🔧 Melhorado
- Performance com code splitting
- Otimização de fontes (preconnect)
- Suporte para prefers-reduced-motion
- QueryClient configurado adequadamente
- Logging otimizado (apenas em desenvolvimento)

### 🐛 Corrigido
- Links placeholder substituídos por URLs funcionais
- Console.error removido em produção
- Erros de lint corrigidos
- TypeScript strict mode habilitado gradualmente

### 📚 Documentação
- README.md completo
- CONTRIBUTING.md adicionado
- CHANGELOG.md criado
- Relatórios de validação e melhorias

### 🔒 Segurança
- Links externos com rel="noopener noreferrer"
- Dependências atualizadas
- Vulnerabilidades corrigidas

---

## Tipos de Mudanças

- `Adicionado` - para novas funcionalidades
- `Modificado` - para mudanças em funcionalidades existentes
- `Descontinuado` - para funcionalidades que serão removidas
- `Removido` - para funcionalidades removidas
- `Corrigido` - para correções de bugs
- `Segurança` - para vulnerabilidades
