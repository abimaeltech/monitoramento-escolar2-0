import { createClient } from '@supabase/supabase-js'
import 'dotenv/config'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.SUPABASE_SERVICE_ROLE_KEY
)

async function fixStudentsTable() {
  console.log('🔧 Corrigindo tabela students...\n')

  try {
    // Executar SQL para adicionar coluna
    const { data, error } = await supabase.rpc('exec_sql', {
      sql: `
        ALTER TABLE students 
        ADD COLUMN IF NOT EXISTS aws_face_id TEXT;
        
        CREATE INDEX IF NOT EXISTS idx_students_aws_face_id 
        ON students(aws_face_id);
      `
    })

    if (error) {
      console.error('❌ Erro ao executar SQL:', error)
      console.log('\n📝 Execute manualmente no Supabase SQL Editor:')
      console.log('\nALTER TABLE students ADD COLUMN IF NOT EXISTS aws_face_id TEXT;')
      console.log('CREATE INDEX IF NOT EXISTS idx_students_aws_face_id ON students(aws_face_id);')
      return
    }

    console.log('✅ Coluna aws_face_id adicionada com sucesso!')
    
    // Verificar colunas da tabela
    const { data: columns, error: colError } = await supabase
      .from('students')
      .select('*')
      .limit(0)

    if (!colError) {
      console.log('\n📋 Estrutura da tabela students verificada!')
    }

  } catch (error) {
    console.error('❌ Erro:', error.message)
    console.log('\n📝 Adicione a coluna manualmente no Supabase:')
    console.log('1. Acesse: https://supabase.com/dashboard/project/_/editor')
    console.log('2. Vá para SQL Editor')
    console.log('3. Execute:')
    console.log('\nALTER TABLE students ADD COLUMN IF NOT EXISTS aws_face_id TEXT;')
    console.log('CREATE INDEX IF NOT EXISTS idx_students_aws_face_id ON students(aws_face_id);')
  }
}

fixStudentsTable()
