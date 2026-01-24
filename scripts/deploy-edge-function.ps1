# Script PowerShell para deploy da Edge Function
# Alternativa quando o Supabase CLI não está instalado globalmente

Write-Host "🚀 Deploy da Edge Function - create-post" -ForegroundColor Cyan
Write-Host ""

# Verificar se o arquivo da função existe
$functionPath = "supabase/functions/create-post/index.ts"
if (-not (Test-Path $functionPath)) {
    Write-Host "❌ Arquivo da função não encontrado: $functionPath" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Arquivo da função encontrado" -ForegroundColor Green
Write-Host ""

# Instruções para deploy manual
Write-Host "📋 Opções para fazer o deploy:" -ForegroundColor Yellow
Write-Host ""
Write-Host "OPÇÃO 1: Via Supabase Dashboard (Recomendado)" -ForegroundColor Cyan
Write-Host "1. Acesse: https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc/functions" -ForegroundColor White
Write-Host "2. Clique em 'Create a new function'" -ForegroundColor White
Write-Host "3. Nome: create-post" -ForegroundColor White
Write-Host "4. Cole o conteúdo de: supabase/functions/create-post/index.ts" -ForegroundColor White
Write-Host "5. Clique em 'Deploy function'" -ForegroundColor White
Write-Host ""

Write-Host "OPÇÃO 2: Via Supabase CLI (se instalado)" -ForegroundColor Cyan
Write-Host "npx supabase functions deploy create-post --project-ref qbapuboiqfxzarygmxlc" -ForegroundColor White
Write-Host ""

Write-Host "OPÇÃO 3: Instalar Supabase CLI via Scoop (Windows)" -ForegroundColor Cyan
Write-Host "scoop bucket add supabase https://github.com/supabase/scoop-bucket.git" -ForegroundColor White
Write-Host "scoop install supabase" -ForegroundColor White
Write-Host ""

Write-Host "📝 Após o deploy, teste a API com:" -ForegroundColor Yellow
Write-Host "npm run test:api" -ForegroundColor White
Write-Host ""

# Mostrar conteúdo do arquivo para facilitar cópia
Write-Host "📄 Conteúdo da função (para copiar no dashboard):" -ForegroundColor Yellow
Write-Host "=" * 80 -ForegroundColor Gray
Get-Content $functionPath
Write-Host "=" * 80 -ForegroundColor Gray
