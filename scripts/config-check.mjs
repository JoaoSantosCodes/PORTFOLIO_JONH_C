#!/usr/bin/env node
/**
 * Verifica o status da configuração do projeto.
 * Uso: node scripts/config-check.mjs
 * Ou: npm run config:check (se adicionado ao package.json)
 */

import { readFileSync, existsSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = join(__dirname, '..');

function loadEnv(path) {
  if (!existsSync(path)) return {};
  const content = readFileSync(path, 'utf-8');
  const env = {};
  for (const line of content.split('\n')) {
    const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/);
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '').trim();
  }
  return env;
}

const envLocal = loadEnv(join(root, '.env.local'));
const env = loadEnv(join(root, '.env'));

const vars = {
  VITE_SUPABASE_URL: 'Supabase URL',
  VITE_SUPABASE_ANON_KEY: 'Supabase Anon Key',
  VITE_GA_MEASUREMENT_ID: 'Google Analytics 4',
  VITE_SENTRY_DSN: 'Sentry DSN',
};

const values = { ...env, ...envLocal };

console.log('\n📋 Status da Configuração\n');

let ok = 0;
let total = Object.keys(vars).length;

for (const [key, label] of Object.entries(vars)) {
  const val = values[key];
  const set = val && val.length > 0 && !val.startsWith('sua-') && !val.startsWith('your-');
  console.log(`  ${set ? '✅' : '⬜'} ${label} (${key})${set ? '' : ' — não configurado'}`);
  if (set) ok++;
}

const allSet = Object.keys(vars).every(k => {
  const v = values[k];
  return v && v.length > 0 && !String(v).startsWith('sua-') && !String(v).startsWith('your-');
});

console.log(allSet ? '\n✅ Todas as variáveis de ambiente estão configuradas.' : '\n📌 Próximos passos (se ainda não fez):\n');
if (!allSet) {
  if (!values.VITE_GA_MEASUREMENT_ID || values.VITE_GA_MEASUREMENT_ID.length === 0) {
    console.log('  • GA4: Adicione VITE_GA_MEASUREMENT_ID=G-XXX no .env.local');
  }
  if (!values.VITE_SENTRY_DSN || values.VITE_SENTRY_DSN.length === 0) {
    console.log('  • Sentry: Adicione VITE_SENTRY_DSN=https://... no .env.local');
  }
  console.log('  • Tabela de contatos: Execute docs/sql/create-contact-table.sql no Supabase SQL Editor');
  console.log('    Link: https://supabase.com/dashboard/project/qbapuboiqfxzarygmxlc/sql/new');
}
if (allSet) {
  console.log('  • Tabela contact_messages: se já criou no Supabase, nada mais a fazer.');
  console.log('  • Tabela site_config: para usar /admin/site, execute docs/sql/create-site-config-table.sql no Supabase.');
  console.log('  • Antes de deploy: npm run release-check\n');
} else {
  console.log('');
}
