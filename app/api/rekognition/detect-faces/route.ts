import { NextRequest, NextResponse } from "next/server"
import { DetectFacesCommand } from "@aws-sdk/client-rekognition"
import { getAWSRekognitionClient } from "@/lib/aws"

export async function POST(req: NextRequest) {
  try {
    const { image } = await req.json()
    
    const command = new DetectFacesCommand({
      Image: {
        Bytes: Buffer.from(image, "base64"),
      },
      Attributes: ["ALL"],
    })

    const rekognitionClient = getAWSRekognitionClient()
    const response = await rekognitionClient.send(command)

    return NextResponse.json({
      faceDetails: response.FaceDetails,
    })
  } catch (error) {
    console.error("Erro ao detectar faces:", error)
    return NextResponse.json(
      { error: "Erro ao detectar faces" },
      { status: 500 }
    )
  }
}
