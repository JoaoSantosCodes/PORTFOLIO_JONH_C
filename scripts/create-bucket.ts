/**
 * Create Supabase Storage Bucket
 * 
 * Script para criar o bucket "images" no Supabase Storage
 * 
 * Execute: npx tsx scripts/create-bucket.ts
 * 
 * Requer: VITE_SUPABASE_SERVICE_KEY no .env.local (ou passar como argumento)
 */

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://qbapuboiqfxzarygmxlc.supabase.co';
const SUPABASE_SERVICE_KEY = process.env.VITE_SUPABASE_SERVICE_KEY || process.argv[2];

if (!SUPABASE_SERVICE_KEY) {
  console.error('❌ Erro: VITE_SUPABASE_SERVICE_KEY não encontrado');
  console.log('\n💡 Opções:');
  console.log('1. Adicione VITE_SUPABASE_SERVICE_KEY no .env.local');
  console.log('2. Ou passe como argumento: npx tsx scripts/create-bucket.ts YOUR_SERVICE_KEY');
  console.log('\n📝 Obtenha a service key em:');
  console.log('   https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc/settings/api');
  process.exit(1);
}

console.log('🔧 Criando bucket "images" no Supabase Storage...\n');
console.log(`URL: ${SUPABASE_URL}`);
console.log(`Service Key: ${SUPABASE_SERVICE_KEY.substring(0, 20)}...\n`);

// Usar service key para criar bucket (admin access)
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY, {
  auth: {
    autoRefreshToken: false,
    persistSession: false,
  },
});

async function createBucket() {
  try {
    // Verificar se bucket já existe
    console.log('1️⃣ Verificando se bucket já existe...');
    const { data: buckets, error: listError } = await supabase.storage.listBuckets();

    if (listError) {
      console.error('❌ Erro ao listar buckets:', listError.message);
      return false;
    }

    const existingBucket = buckets?.find(b => b.name === 'images');
    if (existingBucket) {
      console.log('✅ Bucket "images" já existe!');
      console.log(`   ID: ${existingBucket.id}`);
      console.log(`   Público: ${existingBucket.public ? 'Sim' : 'Não'}`);
      return true;
    }

    // Criar bucket
    console.log('\n2️⃣ Criando bucket "images"...');
    const { data: bucket, error: createError } = await supabase.storage.createBucket('images', {
      public: true,
      fileSizeLimit: 52428800, // 50MB
      allowedMimeTypes: ['image/jpeg', 'image/png', 'image/gif', 'image/webp', 'image/svg+xml'],
    });

    if (createError) {
      console.error('❌ Erro ao criar bucket:', createError.message);
      
      if (createError.message.includes('already exists')) {
        console.log('ℹ️  Bucket já existe (pode ter sido criado entre a verificação e criação)');
        return true;
      }
      
      return false;
    }

    console.log('✅ Bucket "images" criado com sucesso!');
    console.log(`   ID: ${bucket.id}`);
    console.log(`   Público: Sim`);
    console.log(`   Limite de tamanho: 50MB`);
    console.log(`   Tipos permitidos: JPEG, PNG, GIF, WebP, SVG`);

    // Configurar políticas de acesso (se necessário)
    console.log('\n3️⃣ Verificando políticas de acesso...');
    console.log('ℹ️  Políticas RLS devem ser configuradas via SQL');
    console.log('💡 Execute o SQL em docs/sql/supabase-setup.sql (seção Storage Policies)');

    return true;

  } catch (error) {
    console.error('❌ Erro inesperado:', error);
    return false;
  }
}

// Executar criação
createBucket()
  .then((success) => {
    if (success) {
      console.log('\n🎉 Setup completo!');
      console.log('💡 Execute "npm run test:supabase" para verificar');
    }
    process.exit(success ? 0 : 1);
  })
  .catch((error) => {
    console.error('❌ Erro fatal:', error);
    process.exit(1);
  });
