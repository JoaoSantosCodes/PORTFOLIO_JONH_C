# Script completo de setup da integração Make/n8n
# Executa todas as configurações necessárias

Write-Host "🔧 Configurando Integração Make/n8n" -ForegroundColor Cyan
Write-Host ""

# Verificar se o Supabase CLI está disponível
$supabaseAvailable = $false
try {
    $null = Get-Command supabase -ErrorAction Stop
    $supabaseAvailable = $true
    Write-Host "✅ Supabase CLI encontrado" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Supabase CLI não encontrado" -ForegroundColor Yellow
    Write-Host "   Vamos usar o método alternativo via Dashboard" -ForegroundColor Yellow
}

Write-Host ""

# Verificar estrutura de arquivos
Write-Host "📁 Verificando estrutura de arquivos..." -ForegroundColor Cyan

$files = @(
    "supabase/functions/create-post/index.ts",
    "docs/guides/INTEGRACAO_MAKE_N8N.md",
    "scripts/test-api.ts"
)

$allFilesExist = $true
foreach ($file in $files) {
    if (Test-Path $file) {
        Write-Host "  ✅ $file" -ForegroundColor Green
    } else {
        Write-Host "  ❌ $file (não encontrado)" -ForegroundColor Red
        $allFilesExist = $false
    }
}

if (-not $allFilesExist) {
    Write-Host ""
    Write-Host "❌ Alguns arquivos estão faltando. Verifique e tente novamente." -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "✅ Todos os arquivos necessários estão presentes" -ForegroundColor Green
Write-Host ""

# Verificar variáveis de ambiente
Write-Host "🔐 Verificando configuração do Supabase..." -ForegroundColor Cyan

$envFile = ".env.local"
if (Test-Path $envFile) {
    $envContent = Get-Content $envFile -Raw
    if ($envContent -match "VITE_SUPABASE_URL" -and $envContent -match "VITE_SUPABASE_ANON_KEY") {
        Write-Host "  ✅ Variáveis de ambiente configuradas" -ForegroundColor Green
    } else {
        Write-Host "  ⚠️  Variáveis de ambiente podem estar incompletas" -ForegroundColor Yellow
    }
} else {
    Write-Host "  ⚠️  Arquivo .env.local não encontrado" -ForegroundColor Yellow
}

Write-Host ""

# Instruções de deploy
Write-Host "🚀 Próximos Passos:" -ForegroundColor Cyan
Write-Host ""

if ($supabaseAvailable) {
    Write-Host "1️⃣  Fazer login no Supabase:" -ForegroundColor Yellow
    Write-Host "   supabase login" -ForegroundColor White
    Write-Host ""
    Write-Host "2️⃣  Linkar ao projeto:" -ForegroundColor Yellow
    Write-Host "   supabase link --project-ref qbapuboiqfxzarygmxlc" -ForegroundColor White
    Write-Host ""
    Write-Host "3️⃣  Fazer deploy da função:" -ForegroundColor Yellow
    Write-Host "   supabase functions deploy create-post" -ForegroundColor White
    Write-Host ""
} else {
    Write-Host "1️⃣  Acesse o Supabase Dashboard:" -ForegroundColor Yellow
    Write-Host "   https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc/functions" -ForegroundColor White
    Write-Host ""
    Write-Host "2️⃣  Crie uma nova função chamada 'create-post'" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "3️⃣  Cole o conteúdo de: supabase/functions/create-post/index.ts" -ForegroundColor Yellow
    Write-Host ""
    Write-Host "4️⃣  Clique em 'Deploy function'" -ForegroundColor Yellow
    Write-Host ""
}

Write-Host "4️⃣  Testar a API:" -ForegroundColor Yellow
Write-Host "   npm run test:api" -ForegroundColor White
Write-Host ""

Write-Host "5️⃣  Configurar no Make/n8n:" -ForegroundColor Yellow
Write-Host "   Consulte: docs/guides/INTEGRACAO_MAKE_N8N.md" -ForegroundColor White
Write-Host ""

Write-Host "✅ Setup concluído! Siga os próximos passos acima." -ForegroundColor Green
