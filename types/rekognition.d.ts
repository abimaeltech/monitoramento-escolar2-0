export interface DetectFacesResponse {
  faceDetails: Array<{
    boundingBox: {
      width: number
      height: number
      left: number
      top: number
    }
    confidence: number
    emotions?: Array<{
      type: string
      confidence: number
    }>
  }>
}

export interface IndexFaceResponse {
  faceId: string
  faceRecords: Array<{
    face: {
      faceId: string
      boundingBox: any
      confidence: number
    }
  }>
}

export interface SearchFaceResponse {
  faceMatches: Array<{
    similarity: number
    face: {
      faceId: string
      externalImageId?: string
    }
  }>
}

export interface CompareFacesResponse {
  faceMatches: Array<{
    similarity: number
    face: {
      boundingBox: any
      confidence: number
    }
  }>
  unmatchedFaces: any[]
}
