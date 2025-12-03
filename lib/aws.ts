import { RekognitionClient } from "@aws-sdk/client-rekognition"
import { env } from "@/env.mjs"

let awsClientInstance: RekognitionClient | null = null

export function getAWSRekognitionClient(): RekognitionClient {
  if (awsClientInstance) {
    return awsClientInstance
  }

  awsClientInstance = new RekognitionClient({
    region: env.AWS_REGION,
    credentials: {
      accessKeyId: env.AWS_ACCESS_KEY_ID,
      secretAccessKey: env.AWS_SECRET_ACCESS_KEY,
    },
  })

  return awsClientInstance
}

export const AWS_COLLECTION_ID = env.AWS_REKOGNITION_COLLECTION_ID
