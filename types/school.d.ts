export interface Student {
  id: string
  full_name: string
  student_id: string
  aws_face_id: string | null
  photo_url: string | null
  grade: string | null
  guardian_name: string | null
  guardian_phone: string | null
  is_active: boolean
  created_at: string
  updated_at: string
}

export interface AccessLog {
  id: string
  student_id: string
  entry_time: string
  exit_time: string | null
  status: "entered" | "exited"
  confidence_score: number
  photo_capture_url: string | null
  device_id: string | null
  created_at: string
}

export interface Profile {
  id: string
  email: string
  full_name: string
  role: "admin" | "staff" | "parent"
  created_at: string
  updated_at: string
}

export interface FaceRecognitionResult {
  success: boolean
  student?: Student
  confidence?: number
  message?: string
  error?: string
}
