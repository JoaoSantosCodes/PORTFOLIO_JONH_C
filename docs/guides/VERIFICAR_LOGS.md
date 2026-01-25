# Como Verificar Logs da Edge Function

## 📋 Situação

A função `create-post` está sendo invocada, mas retorna erros 4xx. Precisamos verificar os logs para identificar o problema.

---

## 🔍 Verificar Logs no Dashboard

### Passo 1: Acessar Logs

1. No Supabase Dashboard, vá em **Edge Functions** → **create-post**
2. Clique na aba **"Logs"**
3. Você verá os logs de cada invocação

### Passo 2: Analisar Erros

Procure por:
- **Erros 400:** Dados inválidos (campos obrigatórios faltando)
- **Erros 401:** Problema de autenticação
- **Erros 404:** Função não encontrada (improvável, já que está sendo invocada)
- **Erros 500:** Erro interno do servidor

### Passo 3: Ver Detalhes

Clique em cada log para ver:
- **Request:** O que foi enviado
- **Response:** O que foi retornado
- **Error:** Mensagem de erro detalhada

---

## 🧪 Testar Manualmente

Você também pode testar diretamente no dashboard:

1. Vá em **Edge Functions** → **create-post**
2. Clique no botão **"Test"** (canto superior direito)
3. Configure o teste:
   - **Method:** `POST`
   - **Body:**
     ```json
     {
       "title": "Teste Manual",
       "content": "<p>Teste</p>"
     }
     ```
4. Clique em **"Run"**
5. Veja a resposta e os logs

---

## 🔧 Problemas Comuns

### Erro 400: "Title and content are required"
- **Causa:** Campos obrigatórios não foram enviados
- **Solução:** Verifique se `title` e `content` estão no body da requisição

### Erro 401: "Invalid JWT"
- **Causa:** Token de autenticação inválido ou ausente
- **Solução:** Verifique se o header `Authorization: Bearer <ANON_KEY>` está presente

### Erro 500: "Supabase configuration missing"
- **Causa:** Variáveis de ambiente não configuradas
- **Solução:** As variáveis `SUPABASE_URL` e `SUPABASE_ANON_KEY` são configuradas automaticamente. Se o erro persistir, verifique se a função foi deployada corretamente.

### Erro 409: "Slug already exists"
- **Causa:** O slug gerado já existe no banco
- **Solução:** Forneça um `slug` personalizado ou altere o título

---

## 📝 Exemplo de Teste Correto

```bash
curl -X POST \
  https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/create-post \
  -H "Authorization: Bearer sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Teste",
    "content": "<p>Conteúdo do teste</p>"
  }'
```

---

## ✅ Próximos Passos

1. Verifique os logs no dashboard
2. Identifique o erro específico
3. Corrija conforme necessário
4. Teste novamente
