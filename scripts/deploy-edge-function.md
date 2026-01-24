# Deploy da Edge Function - create-post

## Pré-requisitos

1. Node.js instalado
2. Supabase CLI instalado
3. Acesso ao projeto Supabase

## Instalação do Supabase CLI

```bash
npm install -g supabase
```

## Login no Supabase

```bash
supabase login
```

## Link ao Projeto

```bash
supabase link --project-ref qbapuboiqfxzarygmxlc
```

## Deploy da Função

```bash
supabase functions deploy create-post
```

## Configurar Variáveis de Ambiente

No Supabase Dashboard:
1. Vá em **Edge Functions**
2. Clique em **Settings**
3. Adicione as variáveis:
   - `API_KEY` (opcional): Chave personalizada para autenticação

## Testar a Função

```bash
curl -X POST \
  https://qbapuboiqfxzarygmxlc.supabase.co/functions/v1/create-post \
  -H "Authorization: Bearer sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu" \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Teste",
    "content": "<p>Conteúdo de teste</p>"
  }'
```
