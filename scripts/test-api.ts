/**
 * Script para testar a API de criação de posts
 * 
 * Execute: npm run test:api
 * 
 * Ou: tsx scripts/test-api.ts
 */

import { readFileSync } from 'fs';
import { join } from 'path';

// Ler variáveis de ambiente do .env.local
function getEnvVar(key: string, defaultValue: string): string {
  try {
    const envPath = join(process.cwd(), '.env.local');
    const envContent = readFileSync(envPath, 'utf-8');
    const match = envContent.match(new RegExp(`^${key}=(.+)$`, 'm'));
    if (match) {
      return match[1].trim();
    }
  } catch (error) {
    // Ignorar erro se arquivo não existir
  }
  return defaultValue;
}

const SUPABASE_URL = getEnvVar('VITE_SUPABASE_URL', 'https://qbapuboiqfxzarygmxlc.supabase.co');
const SUPABASE_ANON_KEY = getEnvVar('VITE_SUPABASE_ANON_KEY', 'sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu');

// Função padrão: swift-service (nome atual da função no Supabase)
// Se você renomear para create-post, altere aqui
const FUNCTION_NAME = process.env.FUNCTION_NAME || 'swift-service';
const API_URL = `${SUPABASE_URL}/functions/v1/${FUNCTION_NAME}`;

interface TestPost {
  title: string;
  content: string;
  excerpt?: string;
  category?: string;
  published?: boolean;
  slug?: string;
  date?: string;
  seo?: {
    metaDescription?: string;
    keywords?: string;
    ogImage?: string;
    twitterCard?: 'summary' | 'summary_large_image';
  };
}

async function testCreatePost(post: TestPost) {
  try {
    console.log('📤 Enviando requisição...');
    console.log('URL:', API_URL);
    console.log('Payload:', JSON.stringify(post, null, 2));

    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(post),
    });

    const data = await response.json();

    if (response.ok) {
      console.log('✅ Sucesso!');
      console.log('Resposta:', JSON.stringify(data, null, 2));
    } else {
      console.error('❌ Erro:', response.status, response.statusText);
      console.error('Resposta:', JSON.stringify(data, null, 2));
    }

    return { success: response.ok, data };
  } catch (error) {
    console.error('❌ Erro na requisição:', error);
    throw error;
  }
}

// Teste 1: Postagem mínima
async function test1() {
  console.log('\n🧪 Teste 1: Postagem Mínima');
  console.log('='.repeat(50));
  
  await testCreatePost({
    title: 'Teste via API - Postagem Mínima',
    content: '<p>Este é um teste de criação de post via API com apenas título e conteúdo.</p>',
  });
}

// Teste 2: Postagem completa
async function test2() {
  console.log('\n🧪 Teste 2: Postagem Completa');
  console.log('='.repeat(50));
  
  await testCreatePost({
    title: 'Teste via API - Postagem Completa',
    content: `
      <h1>Introdução</h1>
      <p>Este é um teste completo de criação de post via API.</p>
      <h2>Seção 1</h2>
      <p>Conteúdo da seção 1.</p>
      <h2>Seção 2</h2>
      <p>Conteúdo da seção 2.</p>
    `,
    excerpt: 'Teste completo de criação de post via API com todos os campos preenchidos',
    category: 'Teste',
    published: true,
    seo: {
      metaDescription: 'Teste completo de criação de post via API com todos os campos preenchidos',
      keywords: 'teste, api, blog, automação',
      ogImage: 'https://via.placeholder.com/1200x630',
      twitterCard: 'summary_large_image',
    },
  });
}

// Teste 3: Postagem com slug personalizado
async function test3() {
  console.log('\n🧪 Teste 3: Postagem com Slug Personalizado');
  console.log('='.repeat(50));
  
  await testCreatePost({
    title: 'Teste com Slug Personalizado',
    content: '<p>Este post tem um slug personalizado.</p>',
    slug: 'teste-slug-personalizado-' + Date.now(),
    category: 'Teste',
  });
}

// Executar todos os testes
async function runTests() {
  console.log('🚀 Iniciando testes da API de criação de posts\n');
  console.log('URL da API:', API_URL);
  console.log('Anon Key:', SUPABASE_ANON_KEY.substring(0, 20) + '...\n');

  try {
    await test1();
    await new Promise(resolve => setTimeout(resolve, 1000)); // Aguardar 1 segundo
    
    await test2();
    await new Promise(resolve => setTimeout(resolve, 1000)); // Aguardar 1 segundo
    
    await test3();
    
    console.log('\n✅ Todos os testes concluídos!');
  } catch (error) {
    console.error('\n❌ Erro durante os testes:', error);
    process.exit(1);
  }
}

// Executar se chamado diretamente
runTests();

export { testCreatePost, runTests };
