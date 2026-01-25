/**
 * Script para testar diferentes nomes de função
 */

import { readFileSync } from 'fs';
import { join } from 'path';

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

async function testFunction(functionName: string) {
  const url = `${SUPABASE_URL}/functions/v1/${functionName}`;
  
  try {
    console.log(`\n🧪 Testando função: ${functionName}`);
    console.log(`   URL: ${url}`);
    
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'Teste',
        content: '<p>Teste</p>',
      }),
    });

    const data = await response.json();
    
    if (response.status === 404) {
      console.log(`   ❌ Função não encontrada (404)`);
      return false;
    } else if (response.status === 200 || response.status === 201) {
      console.log(`   ✅ Função encontrada e funcionando!`);
      console.log(`   Status: ${response.status}`);
      return true;
    } else {
      console.log(`   ⚠️  Status: ${response.status}`);
      console.log(`   Resposta:`, JSON.stringify(data, null, 2));
      return response.status !== 404;
    }
  } catch (error) {
    console.log(`   ❌ Erro: ${error}`);
    return false;
  }
}

async function runTests() {
  console.log('🔍 Verificando qual função está disponível...\n');
  
  const functionNames = [
    'create-post',
    'swift-service',
    'createpost',
    'create_post',
  ];
  
  let found = false;
  
  for (const name of functionNames) {
    const exists = await testFunction(name);
    if (exists) {
      found = true;
      console.log(`\n✅ Função encontrada: ${name}`);
      console.log(`\n💡 Use este nome na configuração do Make/n8n!`);
      break;
    }
  }
  
  if (!found) {
    console.log(`\n❌ Nenhuma função encontrada com os nomes testados.`);
    console.log(`\n📋 Verifique:`);
    console.log(`   1. A função foi deployada?`);
    console.log(`   2. O nome da função está correto?`);
    console.log(`   3. A função está ativa no dashboard?`);
  }
}

runTests();
