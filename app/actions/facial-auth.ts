'use server'

import { createClient } from '@supabase/supabase-js'
import { 
  RekognitionClient, 
  IndexFacesCommand, 
  SearchFacesByImageCommand,
  IndexFacesCommandInput,
  SearchFacesByImageCommandInput
} from '@aws-sdk/client-rekognition'
import { revalidatePath } from 'next/cache'

// Supabase Client
const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
)

// AWS Rekognition Client
const rekognitionClient = new RekognitionClient({
  region: process.env.AWS_REGION!,
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY!,
  },
})

const COLLECTION_ID = 'escola-alunos-principal'
const BUCKET_NAME = 'student-photos'

export async function registerStudent(formData: FormData) {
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

    // 1. Indexar rosto na AWS Rekognition
    const indexParams: IndexFacesCommandInput = {
      CollectionId: COLLECTION_ID,
      Image: { Bytes: buffer },
      ExternalImageId: matricula,
      DetectionAttributes: ['ALL'],
      MaxFaces: 1,
      QualityFilter: 'AUTO',
    }

    const indexCommand = new IndexFacesCommand(indexParams)
    const indexResult = await rekognitionClient.send(indexCommand)

    if (!indexResult.FaceRecords || indexResult.FaceRecords.length === 0) {
      return { 
        success: false, 
        error: 'Nenhum rosto detectado na foto. Tente novamente com melhor iluminação e enquadramento.' 
      }
    }

    const faceId = indexResult.FaceRecords[0].Face?.FaceId

    if (!faceId) {
      return { success: false, error: 'Erro ao processar o rosto' }
    }

    // 2. Upload da foto para Supabase Storage
    const fileName = `${matricula}-${Date.now()}.jpg`
    const { data: uploadData, error: uploadError } = await supabase.storage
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

    // 3. Salvar aluno no banco de dados
    const { data: student, error: dbError } = await supabase
      .from('students')
      .insert({
        nome,
        matricula,
        foto_url: publicUrl,
        aws_face_id: faceId,
        status: 'active',
      })
      .select()
      .single()

    if (dbError) {
      console.error('Erro no banco:', dbError)
      return { success: false, error: 'Erro ao salvar no banco de dados' }
    }

    revalidatePath('/register')
    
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
    
    if (error.name === 'InvalidParameterException') {
      return { 
        success: false, 
        error: 'Foto inválida. Certifique-se de que há um rosto visível na imagem.' 
      }
    }
    
    return { 
      success: false, 
      error: error.message || 'Erro ao cadastrar aluno' 
    }
  }
}

export async function recognizeStudent(photoBase64: string) {
  try {
    // Remover prefixo data:image se houver
    const base64Data = photoBase64.replace(/^data:image\/\w+;base64,/, '')
    const buffer = Buffer.from(base64Data, 'base64')

    // 1. Buscar rosto na coleção da AWS
    const searchParams: SearchFacesByImageCommandInput = {
      CollectionId: COLLECTION_ID,
      Image: { Bytes: buffer },
      MaxFaces: 1,
      FaceMatchThreshold: 90,
    }

    const searchCommand = new SearchFacesByImageCommand(searchParams)
    const searchResult = await rekognitionClient.send(searchCommand)

    // 2. Verificar se encontrou correspondências
    if (!searchResult.FaceMatches || searchResult.FaceMatches.length === 0) {
      return { 
        found: false,
        message: 'Rosto não reconhecido'
      }
    }

    const match = searchResult.FaceMatches[0]
    const confidence = match.Similarity || 0

    if (confidence < 90) {
      return { 
        found: false,
        message: 'Confiança insuficiente'
      }
    }

    const awsFaceId = match.Face?.FaceId

    if (!awsFaceId) {
      return { found: false, message: 'Erro ao processar rosto' }
    }

    // 3. Buscar aluno no Supabase
    const { data: student, error: studentError } = await supabase
      .from('students')
      .select('id, nome, matricula, foto_url, status')
      .eq('aws_face_id', awsFaceId)
      .single()

    if (studentError || !student) {
      console.error('Erro ao buscar aluno:', studentError)
      return { 
        found: false,
        message: 'Aluno não encontrado no sistema'
      }
    }

    if (student.status !== 'active') {
      return {
        found: false,
        message: 'Aluno inativo'
      }
    }

    // 4. Registrar log de acesso
    const { error: logError } = await supabase
      .from('access_logs')
      .insert({
        student_id: student.id,
        timestamp: new Date().toISOString(),
        confidence: confidence,
        status: 'success',
      })

    if (logError) {
      console.error('Erro ao registrar log:', logError)
    }

    // 5. Retornar dados do aluno
    return {
      found: true,
      confidence,
      student: {
        id: student.id,
        nome: student.nome,
        matricula: student.matricula,
        foto: student.foto_url,
      }
    }

  } catch (error: any) {
    console.error('Erro no reconhecimento:', error)
    
    if (error.name === 'InvalidParameterException') {
      return { 
        found: false,
        message: 'Nenhum rosto detectado na imagem'
      }
    }
    
    return { 
      found: false,
      message: error.message || 'Erro ao reconhecer rosto'
    }
  }
}
