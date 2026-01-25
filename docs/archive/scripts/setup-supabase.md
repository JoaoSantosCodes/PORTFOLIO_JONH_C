# 🚀 Scripts de Setup do Supabase

Este diretório contém scripts úteis para configurar e testar o Supabase.

## 📋 Scripts Disponíveis

### 1. Test Supabase Connection

Testa a conexão e configuração do Supabase.

```bash
npx tsx scripts/test-supabase.ts
```

**O que testa:**
- ✅ Conexão com Supabase
- ✅ Existência da tabela `blog_posts`
- ✅ Existência do bucket `images`
- ✅ Status da autenticação

---

## 🔧 Pré-requisitos

1. **Instalar dependências:**
   ```bash
   npm install
   ```

2. **Configurar variáveis de ambiente:**
   - Criar `.env.local` com as credenciais do Supabase
   - Ou usar os valores padrão em `src/lib/supabase/config.ts`

3. **Criar tabela no Supabase:**
   - Executar `docs/sql/supabase-setup.sql` no SQL Editor

4. **Criar bucket no Supabase:**
   - Criar bucket `images` no Storage Dashboard

---

## 📝 Notas

- Os scripts usam `tsx` para executar TypeScript diretamente
- Certifique-se de ter `tsx` instalado: `npm install -D tsx`
- Ou use `ts-node` como alternativa
