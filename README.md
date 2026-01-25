# Portfolio Jonh C. - Arquitetura Digital & Criação Artística

![License](https://img.shields.io/badge/license-Private-red)
![TypeScript](https://img.shields.io/badge/TypeScript-5.8-blue)
![React](https://img.shields.io/badge/React-18.3-blue)
![Vite](https://img.shields.io/badge/Vite-5.4-purple)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38bdf8)
![CI/CD](https://img.shields.io/badge/CI%2FCD-GitHub%20Actions-success)

Portfolio profissional de Jonh C. - Arquitetando fundações digitais robustas, narrando mundos imaginários e compondo a trilha sonora da inovação.

## 🚀 Tecnologias

Este projeto foi construído com:

- **React 18** - Biblioteca JavaScript para interfaces de usuário
- **TypeScript** - Superset do JavaScript com tipagem estática
- **Vite** - Build tool rápida e moderna
- **Tailwind CSS** - Framework CSS utility-first
- **shadcn/ui** - Componentes UI acessíveis e customizáveis
- **Framer Motion** - Biblioteca de animações
- **React Router** - Roteamento para React
- **TanStack Query** - Gerenciamento de estado do servidor
- **Vitest** - Framework de testes

## 📋 Pré-requisitos

- Node.js 18+ e npm (ou yarn/pnpm)
- Git

## 🛠️ Instalação

```bash
# Clone o repositório
git clone https://github.com/JoaoSantosCodes/PORTFOLIO_JONH_C.git

# Entre no diretório
cd PORTFOLIO_JONH_C

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

O projeto estará disponível em `http://localhost:8080` (ou outra porta se 8080 estiver em uso).

## 📜 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor de desenvolvimento

# Build
npm run build        # Cria build de produção
npm run build:dev    # Cria build em modo desenvolvimento
npm run preview      # Preview do build de produção

# Qualidade de Código
npm run lint         # Executa ESLint

# Testes
npm run test         # Executa testes
npm run test:watch   # Executa testes em modo watch
npm run test:coverage # Executa testes com cobertura
npm run test:ui      # Executa testes com UI interativa

# Configuração e release
npm run config:check  # Verifica variáveis de ambiente (Supabase, GA4, Sentry)
npm run release-check # config:check + testes + build (validação antes de deploy)
```

## 📌 Documentação rápida

- **[docs/README.md](docs/README.md)** — índice completo da documentação
- **[Validação do projeto](docs/status/VALIDACAO_PROJETO_ORGANIZACAO.md)** — melhorias, pendências e organização (visão geral)
- **[O que falta / como concluir](docs/CONCLUIR_PENDENCIAS.md)** — pendências, configuração e próximos passos
- **[Status do projeto](docs/status/PENDENCIAS_STATUS_ATUAL.md)** — melhorias opcionais e roadmap
- **[Painel administrativo](docs/guides/PAINEL_ADMINISTRATIVO.md)** — uso do `/admin` e configurações do site

## 🎨 Estrutura do Projeto

```
PORTFOLIO_JONH_C/
├── public/              # Arquivos estáticos
├── src/
│   ├── components/      # Componentes React
│   │   ├── ui/         # Componentes UI (shadcn/ui)
│   │   └── ...         # Componentes customizados
│   ├── hooks/          # Custom hooks
│   ├── lib/            # Utilitários
│   ├── pages/          # Páginas/rotas
│   └── test/           # Testes
├── index.html          # HTML principal
└── package.json        # Dependências e scripts
```

## ✨ Funcionalidades

### Core
- ✅ **Portfolio Completo** - Seções: Hero, Obras Literárias, Discografia, Projetos, Educação
- ✅ **Blog Completo** - Sistema de posts com busca, filtros e categorias
- ✅ **Painel Administrativo** - Dashboard completo com gerenciamento de posts
- ✅ **Editor Rich Text** - Editor WYSIWYG com TipTap
- ✅ **Gerenciador de Mídia** - Upload, busca e gerenciamento de imagens

### Performance & Otimização
- ✅ **SEO Otimizado** - Meta tags dinâmicas, Open Graph, Twitter Cards, Structured Data
- ✅ **Performance** - Bundle reduzido em 81%, lazy loading, code splitting granular
- ✅ **Memoização** - useMemo, useCallback, React.memo extensivamente aplicados
- ✅ **Code Splitting** - Chunks otimizados por categoria (react-vendor, ui-vendor, etc.)

### UX/UI
- ✅ **Animações** - Transições suaves com Framer Motion, micro-interações
- ✅ **Validação em Tempo Real** - Feedback imediato em formulários (PostForm, Login)
- ✅ **Loading States** - Skeletons contextuais e loading states melhorados
- ✅ **Error Handling** - ErrorBoundary e NotFound com UX aprimorada
- ✅ **Highlighting** - Destaque de termos de busca nos resultados

### Acessibilidade
- ✅ **ARIA Completo** - Labels, descriptions, roles semânticos
- ✅ **Navegação por Teclado** - Atalhos de teclado (Ctrl+U, Ctrl+K, Esc)
- ✅ **Screen Readers** - Suporte completo para leitores de tela
- ✅ **Focus Management** - Gerenciamento de foco aprimorado
- ✅ **Reduced Motion** - Suporte para prefers-reduced-motion

### Segurança
- ✅ **Sanitização HTML** - Proteção XSS completa
- ✅ **Validação de Entrada** - Validação client-side robusta
- ✅ **URL Validation** - Validação e sanitização de URLs
- ✅ **Rate Limiting** - Rate limiting básico (client-side)

### Outros
- ✅ **TypeScript** - Tipagem rigorosa habilitada
- ✅ **Responsivo** - Design adaptável para todos os dispositivos
- ✅ **PWA** - Progressive Web App com Service Worker
- ✅ **Testes** - Testes unitários com Vitest
- ✅ **Analytics** - Tracking completo de eventos
- ✅ **Documentação** - Documentação completa e organizada

## 📦 Melhorias Implementadas

Todas as melhorias críticas e importantes foram aplicadas:

- ✅ Meta tags e SEO configurados
- ✅ Links placeholder substituídos
- ✅ Console.error otimizado
- ✅ QueryClient configurado
- ✅ Acessibilidade melhorada
- ✅ Lazy loading implementado
- ✅ Error Boundary criado
- ✅ Loading states adicionados
- ✅ TypeScript strict mode habilitado
- ✅ Performance otimizada

Veja mais detalhes em:
- [docs/improvements/MELHORIAS_IMPLEMENTADAS.md](./docs/improvements/MELHORIAS_IMPLEMENTADAS.md)
- [docs/status/VALIDACAO_PENDENCIAS_26_01.md](./docs/status/VALIDACAO_PENDENCIAS_26_01.md)
- [docs/README.md](./docs/README.md) — índice de toda a documentação

## 🚀 Deploy

O projeto pode ser deployado em qualquer plataforma que suporte aplicações React/Vite:

- **Vercel** (recomendado) - Deploy automático via GitHub
- **Netlify** - Deploy automático via GitHub
- **GitHub Pages** - Configurado via Actions (veja `.github/workflows/deploy.yml`)
- **Cloudflare Pages** - Deploy via Git

### Deploy Automático

O projeto possui GitHub Actions configurado para:
- ✅ **CI/CD Pipeline** - Lint, Build e Testes automáticos
- ✅ **Deploy Automático** - Deploy para GitHub Pages no push para `main`

### Deploy Manual na Vercel

```bash
# Instale a CLI da Vercel
npm i -g vercel

# Deploy
vercel
```

### Deploy Manual no Netlify

```bash
# Build do projeto
npm run build

# A pasta dist/ pode ser deployada diretamente no Netlify
```

## 📄 Licença

Este projeto é privado e todos os direitos são reservados.

## 👤 Autor

**Jonh C.**

- Portfolio: [Em breve]
- LinkedIn: [Em breve]
- GitHub: [@JoaoSantosCodes](https://github.com/JoaoSantosCodes)

## 🙏 Agradecimentos

- [shadcn/ui](https://ui.shadcn.com/) - Componentes UI incríveis
- [Framer Motion](https://www.framer.com/motion/) - Animações fluidas
- [Lucide Icons](https://lucide.dev/) - Ícones modernos

---

**Arquitetando o futuro, uma linha de código e uma nota musical por vez.** 🎵💻
