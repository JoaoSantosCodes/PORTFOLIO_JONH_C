/**
 * Test Supabase Connection
 * 
 * Script para testar a conexão e configuração do Supabase
 * 
 * Execute: npx tsx scripts/test-supabase.ts
 */

import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = process.env.VITE_SUPABASE_URL || 'https://qbapuboiqfxzarygmxlc.supabase.co';
const SUPABASE_ANON_KEY = process.env.VITE_SUPABASE_ANON_KEY || 'sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu';

console.log('🔍 Testando conexão com Supabase...\n');
console.log(`URL: ${SUPABASE_URL}`);
console.log(`Anon Key: ${SUPABASE_ANON_KEY.substring(0, 20)}...\n`);

const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

async function testConnection() {
  console.log('📊 Testando conexão...');
  
  try {
    // Test 1: Verificar se a tabela blog_posts existe
    console.log('\n1️⃣ Testando tabela blog_posts...');
    const { data: posts, error: postsError } = await supabase
      .from('blog_posts')
      .select('count')
      .limit(1);

    if (postsError) {
      console.error('❌ Erro ao acessar tabela blog_posts:', postsError.message);
      console.log('💡 Dica: Execute o SQL em docs/sql/supabase-setup.sql no Supabase Dashboard');
      return false;
    }

    console.log('✅ Tabela blog_posts encontrada!');

    // Test 2: Verificar se o bucket images existe
    console.log('\n2️⃣ Testando bucket images...');
    
    // Tentar listar buckets primeiro
    const { data: buckets, error: bucketsError } = await supabase.storage.listBuckets();
    
    if (!bucketsError && buckets) {
      const imagesBucket = buckets.find(b => b.name === 'images');
      if (imagesBucket) {
        console.log('✅ Bucket "images" encontrado!');
        console.log(`   ID: ${imagesBucket.id}`);
        console.log(`   Público: ${imagesBucket.public ? 'Sim' : 'Não'}`);
      } else {
        // Bucket não encontrado na lista, tentar acesso direto
        console.log('ℹ️  Bucket não encontrado na lista, testando acesso direto...');
        await testBucketDirectAccess();
      }
    } else {
      // Erro ao listar ou sem permissão, tentar acesso direto
      console.log('ℹ️  Não foi possível listar buckets, testando acesso direto...');
      await testBucketDirectAccess();
    }

    async function testBucketDirectAccess() {
      const { data: files, error: filesError } = await supabase.storage
        .from('images')
        .list('', { limit: 1 });

      if (filesError) {
        if (filesError.message.includes('not found') || 
            filesError.message.includes('does not exist') ||
            filesError.message.includes('Bucket not found')) {
          console.warn('⚠️  Bucket "images" não encontrado');
          console.log('💡 Dica: Execute "npm run supabase:create-bucket" para criar');
          return false;
        }
        console.error('❌ Erro ao acessar bucket:', filesError.message);
        return false;
      }

      console.log('✅ Bucket "images" encontrado (acesso direto)!');
      return true;
    }

    // Test 3: Verificar autenticação
    console.log('\n3️⃣ Testando autenticação...');
    const { data: { session }, error: sessionError } = await supabase.auth.getSession();

    if (sessionError) {
      console.error('❌ Erro ao verificar sessão:', sessionError.message);
      return false;
    }

    if (session) {
      console.log('✅ Sessão ativa encontrada');
      console.log(`   Usuário: ${session.user.email}`);
    } else {
      console.log('ℹ️  Nenhuma sessão ativa (normal se não estiver logado)');
    }

    console.log('\n✅ Todos os testes passaram!');
    console.log('🎉 Supabase está configurado corretamente!\n');
    return true;

  } catch (error) {
    console.error('❌ Erro inesperado:', error);
    return false;
  }
}

// Executar testes
testConnection()
  .then((success) => {
    process.exit(success ? 0 : 1);
  })
  .catch((error) => {
    console.error('❌ Erro fatal:', error);
    process.exit(1);
  });
