"use client"

import { useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Alert, AlertDescription } from "@/components/ui/alert"

export default function RegisterFacePage() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [stream, setStream] = useState<MediaStream | null>(null)
  const [studentId, setStudentId] = useState("")
  const [message, setMessage] = useState("")
  const [error, setError] = useState("")
  const [faceId, setFaceId] = useState("")

  const startWebcam = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: {
          facingMode: "user",
          width: { ideal: 1920 },
          height: { ideal: 1080 },
        },
      })
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream
      }
      setStream(mediaStream)
      setMessage("Câmera ativa - Posicione seu rosto no centro")
    } catch (err) {
      setError("Erro ao acessar câmera")
      console.error(err)
    }
  }

  const stopWebcam = () => {
    if (stream) {
      stream.getTracks().forEach((track) => track.stop())
      setStream(null)
    }
  }

  const captureAndRegister = async () => {
    const cleanStudentId = studentId.trim()
    
    if (!videoRef.current || !canvasRef.current || !cleanStudentId) {
      setError("Preencha o ID do aluno")
      return
    }

    if (!/^[a-zA-Z0-9_.\-:]+$/.test(cleanStudentId)) {
      setError("ID inválido. Use apenas letras, números, _, ., - ou :")
      return
    }

    setError("")
    setMessage("Capturando foto...")

    const canvas = canvasRef.current
    const video = videoRef.current
    const context = canvas.getContext("2d")

    if (!context) return

    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    context.drawImage(video, 0, 0, canvas.width, canvas.height)

    // Usar qualidade máxima de JPEG
    const imageBase64 = canvas.toDataURL("image/jpeg", 1.0).split(",")[1]

    setMessage("Enviando para AWS Rekognition...")

    try {
      const response = await fetch("/api/rekognition/index-face", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          image: imageBase64,
          externalImageId: cleanStudentId,
        }),
      })

      const data = await response.json()

      if (response.ok && data.faceId) {
        setFaceId(data.faceId)
        setMessage(`✅ Face cadastrada com sucesso! FaceID: ${data.faceId}`)
        setStudentId(cleanStudentId)
        stopWebcam()
      } else {
        setError(data.error || "Erro ao cadastrar face. Tente melhorar a iluminação e posição do rosto.")
      }
    } catch (err) {
      setError("Erro na conexão com o servidor")
      console.error(err)
    }
  }

  return (
    <div className="container flex min-h-screen items-center justify-center py-8">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle>Cadastrar Face do Aluno</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="studentId">ID do Aluno (ex: ALU001)</Label>
            <Input
              id="studentId"
              value={studentId}
              onChange={(e) => setStudentId(e.target.value)}
              placeholder="Digite o ID do aluno"
            />
          </div>

          <div className="space-y-2">
            <div className="relative">
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="w-full rounded-lg border bg-black"
                style={{ maxHeight: "70vh" }}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-64 h-64 border-4 border-green-500 rounded-full opacity-30"></div>
              </div>
            </div>
            <canvas ref={canvasRef} className="hidden" />
            <p className="text-sm text-muted-foreground text-center">
              📱 Dica: Posicione seu rosto dentro do círculo com boa iluminação
            </p>
          </div>

          <div className="flex gap-2">
            {!stream ? (
              <Button onClick={startWebcam} className="flex-1" size="lg">
                📷 Iniciar Câmera
              </Button>
            ) : (
              <>
                <Button
                  onClick={captureAndRegister}
                  disabled={!studentId}
                  className="flex-1"
                  size="lg"
                >
                  📸 Capturar e Cadastrar
                </Button>
                <Button onClick={stopWebcam} variant="outline" size="lg">
                  ⏹️ Parar
                </Button>
              </>
            )}
          </div>

          {message && !error && (
            <Alert>
              <AlertDescription>{message}</AlertDescription>
            </Alert>
          )}

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {faceId && (
            <Alert>
              <AlertDescription>
                <strong>Próximo passo:</strong> Vá no Supabase, Table Editor,
                tabela students, encontre o aluno com ID "{studentId}" e cole
                este FaceID no campo aws_face_id:
                <code className="mt-2 block rounded bg-muted p-2 text-sm">
                  {faceId}
                </code>
              </AlertDescription>
            </Alert>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
