import { NextRequest, NextResponse } from "next/server"
import { SearchFacesByImageCommand } from "@aws-sdk/client-rekognition"
import { getAWSRekognitionClient, AWS_COLLECTION_ID } from "@/lib/aws"

export async function POST(req: NextRequest) {
  try {
    const { image, threshold = 90 } = await req.json()

    const rekognitionClient = getAWSRekognitionClient()
    const command = new SearchFacesByImageCommand({
      CollectionId: AWS_COLLECTION_ID,
      Image: {
        Bytes: Buffer.from(image, "base64"),
      },
      FaceMatchThreshold: threshold,
      MaxFaces: 5,
    })

    const response = await rekognitionClient.send(command)

    return NextResponse.json({
      faceMatches: response.FaceMatches,
      searchedFaceBoundingBox: response.SearchedFaceBoundingBox,
      searchedFaceConfidence: response.SearchedFaceConfidence,
    })
  } catch (error) {
    console.error("Erro ao buscar face:", error)
    return NextResponse.json(
      { error: "Erro ao buscar face" },
      { status: 500 }
    )
  }
}
