// Script de verificação completa do ambiente
import { RekognitionClient, ListCollectionsCommand } from '@aws-sdk/client-rekognition';
import { createClient } from '@supabase/supabase-js';

console.log('🔍 Verificando configuração do ambiente...\n');

// 1. Verificar variáveis de ambiente
console.log('1️⃣  Variáveis de Ambiente:');
const requiredEnvVars = [
  'AWS_REGION',
  'AWS_ACCESS_KEY_ID',
  'AWS_SECRET_ACCESS_KEY',
  'NEXT_PUBLIC_SUPABASE_URL',
  'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  'SUPABASE_SERVICE_ROLE_KEY',
];

let envVarsOk = true;
for (const varName of requiredEnvVars) {
  const exists = !!process.env[varName];
  console.log(`   ${exists ? '✅' : '❌'} ${varName}`);
  if (!exists) envVarsOk = false;
}

if (!envVarsOk) {
  console.log('\n❌ Algumas variáveis de ambiente estão faltando no .env.local');
  process.exit(1);
}

// 2. Verificar AWS Rekognition
console.log('\n2️⃣  AWS Rekognition:');
try {
  const rekognitionClient = new RekognitionClient({
    region: process.env.AWS_REGION,
    credentials: {
      accessKeyId: process.env.AWS_ACCESS_KEY_ID,
      secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    },
  });

  const listCommand = new ListCollectionsCommand({});
  const result = await rekognitionClient.send(listCommand);
  
  console.log(`   ✅ Conexão OK`);
  console.log(`   ✅ Collections encontradas: ${result.CollectionIds?.length || 0}`);
  
  if (result.CollectionIds?.includes('escola-alunos-principal')) {
    console.log(`   ✅ Collection "escola-alunos-principal" existe`);
  } else {
    console.log(`   ❌ Collection "escola-alunos-principal" NÃO encontrada`);
    console.log(`   💡 Execute: npm run setup:aws`);
  }
} catch (error) {
  console.log(`   ❌ Erro: ${error.message}`);
}

// 3. Verificar Supabase
console.log('\n3️⃣  Supabase:');
try {
  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.SUPABASE_SERVICE_ROLE_KEY
  );

  // Verificar tabela students
  const { data: students, error: studentsError } = await supabase
    .from('students')
    .select('count')
    .limit(1);

  if (studentsError) {
    console.log(`   ❌ Tabela "students" não encontrada`);
    console.log(`   💡 Execute o SQL do SETUP-FACIAL-AUTH.md no Supabase SQL Editor`);
  } else {
    console.log(`   ✅ Tabela "students" existe`);
  }

  // Verificar tabela access_logs
  const { data: logs, error: logsError } = await supabase
    .from('access_logs')
    .select('count')
    .limit(1);

  if (logsError) {
    console.log(`   ❌ Tabela "access_logs" não encontrada`);
  } else {
    console.log(`   ✅ Tabela "access_logs" existe`);
  }

  // Verificar bucket
  const { data: buckets, error: bucketsError } = await supabase
    .storage
    .listBuckets();

  if (bucketsError) {
    console.log(`   ❌ Erro ao verificar buckets: ${bucketsError.message}`);
  } else {
    const studentPhotosBucket = buckets.find(b => b.name === 'student-photos');
    if (studentPhotosBucket) {
      console.log(`   ✅ Bucket "student-photos" existe`);
    } else {
      console.log(`   ❌ Bucket "student-photos" não encontrado`);
      console.log(`   💡 Crie o bucket no Supabase Storage`);
    }
  }

} catch (error) {
  console.log(`   ❌ Erro: ${error.message}`);
}

console.log('\n✅ Verificação concluída!');
console.log('\n📋 Próximos passos:');
console.log('   1. Acesse: http://localhost:3000/register');
console.log('   2. Cadastre um aluno');
console.log('   3. Acesse: http://localhost:3000/kiosk');
console.log('   4. Teste o reconhecimento facial');
