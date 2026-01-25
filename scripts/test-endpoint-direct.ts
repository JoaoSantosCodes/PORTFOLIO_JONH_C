/**
 * Teste direto do endpoint
 */

const SUPABASE_URL = 'https://qbapuboiqfxzarygmxlc.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_JehXueYK9bapaivIHdpwBQ_AVjo-zVu';

async function testEndpoint(endpoint: string, name: string) {
  try {
    console.log(`\n🧪 Testando: ${name}`);
    console.log(`   URL: ${endpoint}`);
    
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${SUPABASE_ANON_KEY}`,
        'apikey': SUPABASE_ANON_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        title: 'Teste',
        content: '<p>Teste</p>',
      }),
    });

    const data = await response.json();
    
    console.log(`   Status: ${response.status}`);
    
    if (response.status === 404) {
      console.log(`   ❌ Não encontrado`);
      return false;
    } else if (response.status === 200 || response.status === 201) {
      console.log(`   ✅ Sucesso!`);
      console.log(`   Resposta:`, JSON.stringify(data, null, 2));
      return true;
    } else {
      console.log(`   ⚠️  Resposta:`, JSON.stringify(data, null, 2));
      return response.status !== 404;
    }
  } catch (error) {
    console.log(`   ❌ Erro: ${error}`);
    return false;
  }
}

async function runTests() {
  console.log('🔍 Testando diferentes endpoints...\n');
  
  const endpoints = [
    { url: `${SUPABASE_URL}/functions/v1/create-post`, name: 'create-post (padrão)' },
    { url: `${SUPABASE_URL}/functions/v1/swift-service`, name: 'swift-service' },
    { url: `${SUPABASE_URL}/functions/v1/swift-service/create-post`, name: 'swift-service/create-post' },
  ];
  
  for (const endpoint of endpoints) {
    const success = await testEndpoint(endpoint.url, endpoint.name);
    if (success) {
      console.log(`\n✅ Endpoint funcionando: ${endpoint.url}`);
      console.log(`\n💡 Use este endpoint na configuração do Make/n8n!`);
      break;
    }
  }
}

runTests();
