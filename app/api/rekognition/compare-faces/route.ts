import { NextRequest, NextResponse } from "next/server"
import { CompareFacesCommand } from "@aws-sdk/client-rekognition"
import { getAWSRekognitionClient } from "@/lib/aws"

export async function POST(req: NextRequest) {
  try {
    const { sourceImage, targetImage, similarityThreshold = 90 } = await req.json()

    const command = new CompareFacesCommand({
      SourceImage: {
        Bytes: Buffer.from(sourceImage, "base64"),
      },
      TargetImage: {
        Bytes: Buffer.from(targetImage, "base64"),
      },
      SimilarityThreshold: similarityThreshold,
    })

    const rekognitionClient = getAWSRekognitionClient()
    const response = await rekognitionClient.send(command)

    return NextResponse.json({
      faceMatches: response.FaceMatches,
      unmatchedFaces: response.UnmatchedFaces,
    })
  } catch (error) {
    console.error("Erro ao comparar faces:", error)
    return NextResponse.json(
      { error: "Erro ao comparar faces" },
      { status: 500 }
    )
  }
}
