'use server'

import { createClient } from '@supabase/supabase-js'
import { revalidatePath } from 'next/cache'

// Supabase Client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

const BUCKET_NAME = 'student-photos'

/**
 * Versão simplificada para demonstração
 * Salva apenas no banco sem integração AWS (para apresentação)
 */
export async function registerStudentDemo(formData: FormData) {
  try {
    const nome = formData.get('nome') as string
    const matricula = formData.get('matricula') as string
    const photoFile = formData.get('photo') as File

    if (!nome || !matricula || !photoFile) {
      return { success: false, error: 'Dados incompletos' }
    }

    // Validar matrícula única
    const { data: existingStudent } = await supabase
      .from('students')
      .select('id')
      .eq('matricula', matricula)
      .single()

    if (existingStudent) {
      return { success: false, error: 'Matrícula já cadastrada' }
    }

    // Converter foto para buffer
    const arrayBuffer = await photoFile.arrayBuffer()
    const buffer = Buffer.from(arrayBuffer)

    // Upload da foto para Supabase Storage
    const fileName = `${matricula}-${Date.now()}.jpg`
    const { error: uploadError } = await supabase.storage
      .from(BUCKET_NAME)
      .upload(fileName, buffer, {
        contentType: photoFile.type,
        upsert: false,
      })

    if (uploadError) {
      console.error('Erro no upload:', uploadError)
      return { success: false, error: 'Erro ao fazer upload da foto' }
    }

    // Obter URL pública da foto
    const { data: { publicUrl } } = supabase.storage
      .from(BUCKET_NAME)
      .getPublicUrl(fileName)

    // Salvar aluno no banco de dados (sem aws_face_id para demo)
    const { data: student, error: dbError } = await supabase
      .from('students')
      .insert({
        nome,
        matricula,
        foto_url: publicUrl,
        status: 'active',
      })
      .select()
      .single()

    if (dbError) {
      console.error('Erro no banco:', dbError)
      return { 
        success: false, 
        error: `Erro ao salvar no banco de dados: ${dbError.message}` 
      }
    }

    revalidatePath('/simulation')
    
    return { 
      success: true, 
      student: {
        id: student.id,
        nome: student.nome,
        matricula: student.matricula,
        foto_url: student.foto_url,
      }
    }

  } catch (error: any) {
    console.error('Erro no cadastro:', error)
    
    return { 
      success: false, 
      error: error.message || 'Erro ao cadastrar aluno' 
    }
  }
}
