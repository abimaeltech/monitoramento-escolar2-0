import { NextRequest, NextResponse } from "next/server"
import { IndexFacesCommand } from "@aws-sdk/client-rekognition"
import { getAWSRekognitionClient, AWS_COLLECTION_ID } from "@/lib/aws"

export async function POST(req: NextRequest) {
  try {
    const { image, externalImageId } = await req.json()

    const rekognitionClient = getAWSRekognitionClient()
    const command = new IndexFacesCommand({
      CollectionId: AWS_COLLECTION_ID,
      Image: {
        Bytes: Buffer.from(image, "base64"),
      },
      ExternalImageId: externalImageId,
      DetectionAttributes: ["ALL"],
      MaxFaces: 1,
      QualityFilter: "AUTO",
    })

    const response = await rekognitionClient.send(command)

    return NextResponse.json({
      faceId: response.FaceRecords?.[0]?.Face?.FaceId,
      faceRecords: response.FaceRecords,
    })
  } catch (error) {
    console.error("Erro ao indexar face:", error)
    return NextResponse.json(
      { error: "Erro ao indexar face" },
      { status: 500 }
    )
  }
}
