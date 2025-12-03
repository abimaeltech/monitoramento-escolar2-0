import { NextRequest, NextResponse } from "next/server"
import { DeleteFacesCommand } from "@aws-sdk/client-rekognition"
import { getAWSRekognitionClient, AWS_COLLECTION_ID } from "@/lib/aws"

export async function DELETE(req: NextRequest) {
  try {
    const { faceIds } = await req.json()

    const rekognitionClient = getAWSRekognitionClient()
    const command = new DeleteFacesCommand({
      CollectionId: AWS_COLLECTION_ID,
      FaceIds: faceIds,
    })

    const response = await rekognitionClient.send(command)

    return NextResponse.json({
      deletedFaces: response.DeletedFaces,
    })
  } catch (error) {
    console.error("Erro ao deletar faces:", error)
    return NextResponse.json(
      { error: "Erro ao deletar faces" },
      { status: 500 }
    )
  }
}
