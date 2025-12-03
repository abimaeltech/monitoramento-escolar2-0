import { NextRequest, NextResponse } from "next/server"
import { SearchFacesByImageCommand } from "@aws-sdk/client-rekognition"
import { getAWSRekognitionClient, AWS_COLLECTION_ID } from "@/lib/aws"
import { getSupabaseServer } from "@/lib/supabase/server"
import type { Student, AccessLog } from "@/types/school"

const CONFIDENCE_THRESHOLD = 95

export async function POST(req: NextRequest) {
  try {
    const { photoBase64 } = await req.json()
    const imageBuffer = Buffer.from(photoBase64, "base64")

    const rekognitionClient = getAWSRekognitionClient()

    const searchCommand = new SearchFacesByImageCommand({
      CollectionId: AWS_COLLECTION_ID,
      Image: { Bytes: imageBuffer },
      FaceMatchThreshold: CONFIDENCE_THRESHOLD,
      MaxFaces: 1,
    })

    const rekognitionResponse = await rekognitionClient.send(searchCommand)

    if (!rekognitionResponse.FaceMatches?.length) {
      return NextResponse.json({
        success: false,
        message: "Nenhum rosto reconhecido com confiança suficiente",
      })
    }

    const bestMatch = rekognitionResponse.FaceMatches[0]
    const awsFaceId = bestMatch.Face?.FaceId
    const confidence = bestMatch.Similarity || 0

    if (!awsFaceId) {
      return NextResponse.json({
        success: false,
        message: "Face ID não encontrado na resposta da AWS",
      })
    }

    const supabase = await getSupabaseServer()

    const { data: student, error: studentError } = await supabase
      .from("students")
      .select("*")
      .eq("aws_face_id", awsFaceId)
      .eq("is_active", true)
      .single()

    if (studentError || !student) {
      return NextResponse.json({
        success: false,
        message: "Aluno não encontrado no banco de dados",
        confidence,
      })
    }

    const now = new Date().toISOString()

    const { data: lastLog } = await supabase
      .from("access_logs")
      .select("*")
      .eq("student_id", student.id)
      .order("created_at", { ascending: false })
      .limit(1)
      .single()

    const status = lastLog?.status === "entered" ? "exited" : "entered"

    const logData: Partial<AccessLog> = {
      student_id: student.id,
      confidence_score: confidence,
      status,
      created_at: now,
    }

    if (status === "entered") {
      logData.entry_time = now
    } else {
      logData.exit_time = now
    }

    const { error: logError } = await supabase
      .from("access_logs")
      .insert([logData])

    if (logError) {
      console.error("Erro ao registrar log:", logError)
    }

    return NextResponse.json({
      success: true,
      student: student as Student,
      confidence,
      message: `${student.full_name} identificado com ${confidence.toFixed(1)}% de confiança`,
    })
  } catch (error) {
    console.error("Erro no reconhecimento facial:", error)
    return NextResponse.json(
      {
        success: false,
        error: error instanceof Error ? error.message : "Erro desconhecido",
      },
      { status: 500 }
    )
  }
}
