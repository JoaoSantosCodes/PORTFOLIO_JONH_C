# Guia de Deploy - Portfolio Jonh C.

Este guia fornece instruções detalhadas para fazer deploy do projeto em diferentes plataformas.

## 🚀 Opções de Deploy

### 1. Vercel (Recomendado)

**Vantagens:**
- Deploy automático via GitHub
- CDN global
- SSL automático
- Preview deployments

**Passos:**

1. **Via GitHub (Recomendado):**
   ```bash
   # 1. Faça push do código para GitHub
   git push origin main
   
   # 2. Acesse https://vercel.com
   # 3. Conecte seu repositório GitHub
   # 4. Vercel detectará automaticamente Vite
   # 5. Clique em Deploy
   ```

2. **Via CLI:**
   ```bash
   # Instalar Vercel CLI
   npm i -g vercel
   
   # Login
   vercel login
   
   # Deploy
   vercel
   
   # Deploy de produção
   vercel --prod
   ```

**Configuração:**
- Framework Preset: Vite
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

---

### 2. Netlify

**Vantagens:**
- Deploy automático via GitHub
- Formulários serverless
- Split testing

**Passos:**

1. **Via GitHub:**
   ```bash
   # 1. Faça push do código
   git push origin main
   
   # 2. Acesse https://netlify.com
   # 3. Conecte repositório
   # 4. Configure:
   #    - Build command: npm run build
   #    - Publish directory: dist
   ```

2. **Via CLI:**
   ```bash
   # Instalar Netlify CLI
   npm i -g netlify-cli
   
   # Login
   netlify login
   
   # Deploy
   netlify deploy --prod
   ```

**Arquivo `netlify.toml` (opcional):**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

---

### 3. GitHub Pages

**Vantagens:**
- Gratuito
- Integrado com GitHub
- Custom domain

**Passos:**

1. **Configurar GitHub Actions:**
   - O workflow já está configurado em `.github/workflows/deploy.yml`
   - Apenas ative GitHub Pages nas configurações do repositório

2. **Ativar GitHub Pages:**
   ```
   Settings → Pages → Source: GitHub Actions
   ```

3. **Deploy Automático:**
   - Push para `main` → Deploy automático
   - Site disponível em: `https://joaosantoscodes.github.io/PORTFOLIO_JONH_C/`

**Nota:** O `vite.config.ts` já está configurado com `base: '/PORTFOLIO_JONH_C/'`

---

### 4. Cloudflare Pages

**Vantagens:**
- CDN global
- Deploy rápido
- Integração com Cloudflare Workers

**Passos:**

1. **Via GitHub:**
   ```bash
   # 1. Push para GitHub
   git push origin main
   
   # 2. Acesse https://pages.cloudflare.com
   # 3. Conecte repositório
   # 4. Configure:
   #    - Framework: Vite
   #    - Build command: npm run build
   #    - Build output: dist
   ```

2. **Via Wrangler CLI:**
   ```bash
   npm i -g wrangler
   wrangler pages deploy dist
   ```

---

### 5. Render

**Vantagens:**
- Deploy automático
- SSL automático
- Custom domains

**Passos:**

1. Acesse https://render.com
2. Conecte repositório GitHub
3. Configure:
   - Build Command: `npm run build`
   - Publish Directory: `dist`
   - Environment: Static Site

---

## 🔧 Pré-requisitos para Deploy

### Build Local (Teste Antes)

```bash
# Instalar dependências
npm install

# Build de produção
npm run build

# Preview do build
npm run preview
```

### Variáveis de Ambiente

Atualmente não há variáveis de ambiente necessárias. Se adicionar analytics:

```env
VITE_GA_ID=your-google-analytics-id
VITE_PLAUSIBLE_DOMAIN=your-domain.com
```

---

## 📝 Configurações por Plataforma

### Vercel

**`vercel.json` (opcional):**
```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

### Netlify

**`netlify.toml`:**
```toml
[build]
  command = "npm run build"
  publish = "dist"

[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200

[build.environment]
  NODE_VERSION = "18"
```

### GitHub Pages

Já configurado via `.github/workflows/deploy.yml`

---

## 🌐 Domínio Customizado

### Vercel

1. Settings → Domains
2. Adicione seu domínio
3. Configure DNS conforme instruções

### Netlify

1. Site settings → Domain management
2. Add custom domain
3. Configure DNS

### GitHub Pages

1. Settings → Pages
2. Custom domain
3. Configure DNS (CNAME)

---

## 🔒 SSL/HTTPS

Todas as plataformas acima fornecem SSL automático:
- ✅ Vercel - SSL automático
- ✅ Netlify - SSL automático
- ✅ GitHub Pages - SSL automático
- ✅ Cloudflare Pages - SSL automático

---

## 📊 Monitoramento Pós-Deploy

### Verificar Deploy

1. **Testar funcionalidades:**
   - Navegação
   - Animações
   - Links externos
   - Responsividade

2. **Performance:**
   - Lighthouse score
   - PageSpeed Insights
   - WebPageTest

3. **SEO:**
   - Google Search Console
   - Meta tags verificadas
   - Sitemap (se adicionar)

---

## 🐛 Troubleshooting

### Build Falha

```bash
# Limpar cache e node_modules
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Rotas não funcionam

- Verificar configuração de redirects (SPA)
- Verificar `base` no `vite.config.ts`
- Verificar configuração do servidor

### Assets não carregam

- Verificar paths relativos
- Verificar `base` no `vite.config.ts`
- Verificar configuração de CDN

---

## ✅ Checklist de Deploy

- [ ] Build local funciona (`npm run build`)
- [ ] Preview funciona (`npm run preview`)
- [ ] Testes passam (`npm run test`)
- [ ] Lint sem erros (`npm run lint`)
- [ ] Variáveis de ambiente configuradas (se necessário)
- [ ] Domínio configurado (se aplicável)
- [ ] SSL ativado
- [ ] Analytics configurado (se necessário)
- [ ] Monitoramento configurado

---

## 🚀 Deploy Rápido (Vercel)

```bash
# Opção mais rápida
npm i -g vercel
vercel
```

**Pronto!** Seu site estará no ar em segundos.

---

**Última Atualização:** 24/01/2026
