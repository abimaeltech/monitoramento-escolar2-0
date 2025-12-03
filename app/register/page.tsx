'use client'

import { useState, useRef, useCallback } from 'react'
import Webcam from 'react-webcam'
import { registerStudent } from '@/app/actions/facial-auth'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Loader2, Camera, CheckCircle2, AlertCircle } from 'lucide-react'

export default function RegisterPage() {
  const [nome, setNome] = useState('')
  const [matricula, setMatricula] = useState('')
  const [isCapturing, setIsCapturing] = useState(false)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)
  const [result, setResult] = useState<{ success: boolean; message: string } | null>(null)
  const [cameraError, setCameraError] = useState<string | null>(null)
  
  const webcamRef = useRef<Webcam>(null)

  const videoConstraints = {
    width: 1280,
    height: 720,
    facingMode: 'user',
  }

  const capturePhoto = useCallback(() => {
    if (webcamRef.current) {
      const imageSrc = webcamRef.current.getScreenshot()
      if (imageSrc) {
        setCapturedImage(imageSrc)
        setIsCapturing(false)
      }
    }
  }, [])

  const retakePhoto = () => {
    setCapturedImage(null)
    setIsCapturing(true)
    setResult(null)
    setCameraError(null)
  }

  const handleUserMediaError = (error: string | DOMException) => {
    console.error('Erro ao acessar câmera:', error)
    setCameraError('Não foi possível acessar a câmera. Verifique as permissões do navegador.')
    setIsCapturing(false)
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!nome.trim() || !matricula.trim() || !capturedImage) {
      setResult({
        success: false,
        message: 'Preencha todos os campos e capture uma foto'
      })
      return
    }

    setLoading(true)
    setResult(null)

    try {
      // Converter base64 para File
      const response = await fetch(capturedImage)
      const blob = await response.blob()
      const file = new File([blob], `${matricula}.jpg`, { type: 'image/jpeg' })

      // Criar FormData
      const formData = new FormData()
      formData.append('nome', nome.trim())
      formData.append('matricula', matricula.trim())
      formData.append('photo', file)

      // Chamar server action
      const result = await registerStudent(formData)

      if (result.success) {
        setResult({
          success: true,
          message: `Aluno ${result.student?.nome} cadastrado com sucesso!`
        })
        
        // Limpar formulário após 3 segundos
        setTimeout(() => {
          setNome('')
          setMatricula('')
          setCapturedImage(null)
          setResult(null)
        }, 3000)
      } else {
        setResult({
          success: false,
          message: result.error || 'Erro ao cadastrar aluno'
        })
      }
    } catch (error: any) {
      console.error('Erro:', error)
      setResult({
        success: false,
        message: error.message || 'Erro inesperado ao cadastrar'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container max-w-4xl py-10">
      <Card>
        <CardHeader>
          <CardTitle className="text-3xl">Cadastro de Aluno</CardTitle>
          <CardDescription>
            Cadastre um novo aluno no sistema de reconhecimento facial
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Campos de Texto */}
            <div className="space-y-4">
              <div>
                <Label htmlFor="nome">Nome Completo</Label>
                <Input
                  id="nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  placeholder="João da Silva"
                  required
                  disabled={loading}
                />
              </div>
              
              <div>
                <Label htmlFor="matricula">Matrícula</Label>
                <Input
                  id="matricula"
                  value={matricula}
                  onChange={(e) => setMatricula(e.target.value.toUpperCase())}
                  placeholder="ALU001"
                  required
                  disabled={loading}
                />
              </div>
            </div>

            {/* Área da Câmera */}
            <div className="space-y-4">
              <Label>Foto do Aluno</Label>
              
              <div className="relative aspect-video bg-muted rounded-lg overflow-hidden">
                {!isCapturing && !capturedImage && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Button
                      type="button"
                      size="lg"
                      onClick={() => setIsCapturing(true)}
                      disabled={loading}
                    >
                      <Camera className="mr-2 h-5 w-5" />
                      Abrir Câmera
                    </Button>
                  </div>
                )}

                {isCapturing && !capturedImage && (
                  <>
                    <Webcam
                      ref={webcamRef}
                      audio={false}
                      screenshotFormat="image/jpeg"
                      videoConstraints={videoConstraints}
                      className="w-full h-full object-cover"
                      onUserMediaError={handleUserMediaError}
                    />
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-64 h-64 border-4 border-green-500 rounded-full opacity-50" />
                    </div>
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-4">
                      <Button
                        type="button"
                        variant="secondary"
                        onClick={() => setIsCapturing(false)}
                        disabled={loading}
                      >
                        Cancelar
                      </Button>
                      <Button
                        type="button"
                        onClick={capturePhoto}
                        disabled={loading}
                      >
                        <Camera className="mr-2 h-4 w-4" />
                        Capturar
                      </Button>
                    </div>
                  </>
                )}

                {capturedImage && (
                  <>
                    <img
                      src={capturedImage}
                      alt="Foto capturada"
                      className="w-full h-full object-cover"
                    />
                    {!loading && (
                      <div className="absolute bottom-4 left-0 right-0 flex justify-center">
                        <Button
                          type="button"
                          variant="secondary"
                          onClick={retakePhoto}
                        >
                          Tirar Outra Foto
                        </Button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Mensagens de Resultado */}
            {cameraError && (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>{cameraError}</AlertDescription>
              </Alert>
            )}

            {result && (
              <Alert variant={result.success ? 'default' : 'destructive'}>
                {result.success ? (
                  <CheckCircle2 className="h-4 w-4" />
                ) : (
                  <AlertCircle className="h-4 w-4" />
                )}
                <AlertDescription>{result.message}</AlertDescription>
              </Alert>
            )}

            {/* Botão de Submit */}
            <Button
              type="submit"
              size="lg"
              className="w-full"
              disabled={loading || !capturedImage || !nome || !matricula}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Cadastrando...
                </>
              ) : (
                <>
                  <CheckCircle2 className="mr-2 h-5 w-5" />
                  Cadastrar Aluno
                </>
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
