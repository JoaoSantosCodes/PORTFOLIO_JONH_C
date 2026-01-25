# Como criar a tabela `contact_messages`

A migration já está em **`supabase/migrations/20260125000000_create_contact_messages.sql`**.

## Opção 1 – SQL no Dashboard (mais rápido)

1. Abra: https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc/sql/new  
2. Abra o arquivo **`docs/sql/create-contact-table.sql`** no projeto, copie todo o conteúdo e cole no editor.  
3. Clique em **Run**.

## Opção 2 – Supabase CLI (migrations)

Se você usa o Supabase CLI e já fez login:

```bash
npx supabase login
npx supabase link --project-ref qbapuboiqfxzarygmxlc
npm run supabase:db-push
```

A tabela será criada a partir da migration.
