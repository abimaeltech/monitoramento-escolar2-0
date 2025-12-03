'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import Webcam from 'react-webcam'
import { recognizeStudent } from '@/app/actions/facial-auth'
import { CheckCircle2, XCircle } from 'lucide-react'

interface RecognizedStudent {
  id: number
  nome: string
  matricula: string
  foto: string
}

export default function KioskPage() {
  const [recognizedStudent, setRecognizedStudent] = useState<RecognizedStudent | null>(null)
  const [showSuccess, setShowSuccess] = useState(false)
  const [showError, setShowError] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  
  const webcamRef = useRef<Webcam>(null)
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  const videoConstraints = {
    width: 1920,
    height: 1080,
    facingMode: 'user',
  }

  const processFrame = useCallback(async () => {
    if (isProcessing || !webcamRef.current) return

    try {
      setIsProcessing(true)
      
      const imageSrc = webcamRef.current.getScreenshot()
      if (!imageSrc) return

      // Chamar reconhecimento
      const result = await recognizeStudent(imageSrc)

      if (result.found && result.student) {
        // Sucesso - Mostrar overlay verde
        setRecognizedStudent(result.student)
        setShowSuccess(true)
        setShowError(false)

        // Limpar após 3 segundos
        setTimeout(() => {
          setShowSuccess(false)
          setRecognizedStudent(null)
        }, 3000)
      } else {
        // Não reconhecido - Piscar vermelho brevemente
        setShowError(true)
        setTimeout(() => {
          setShowError(false)
        }, 500)
      }
    } catch (error) {
      console.error('Erro no processamento:', error)
    } finally {
      setIsProcessing(false)
    }
  }, [isProcessing])

  useEffect(() => {
    // Iniciar captura automática a cada 3 segundos
    intervalRef.current = setInterval(() => {
      processFrame()
    }, 3000)

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current)
      }
    }
  }, [processFrame])

  return (
    <div className="relative w-screen h-screen bg-black overflow-hidden">
      {/* Webcam em tela cheia */}
      <Webcam
        ref={webcamRef}
        audio={false}
        screenshotFormat="image/jpeg"
        videoConstraints={videoConstraints}
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Overlay de Sucesso */}
      {showSuccess && recognizedStudent && (
        <div className="absolute inset-0 bg-green-500/95 flex items-center justify-center z-50 animate-in fade-in duration-300">
          <div className="text-center space-y-8 p-8">
            {/* Ícone de Sucesso */}
            <div className="flex justify-center">
              <div className="rounded-full bg-white p-6">
                <CheckCircle2 className="h-24 w-24 text-green-500" />
              </div>
            </div>

            {/* Foto do Aluno */}
            {recognizedStudent.foto && (
              <div className="flex justify-center">
                <img
                  src={recognizedStudent.foto}
                  alt={recognizedStudent.nome}
                  className="w-48 h-48 rounded-full object-cover border-8 border-white shadow-2xl"
                />
              </div>
            )}

            {/* Nome e Matrícula */}
            <div className="space-y-2">
              <h1 className="text-6xl font-bold text-white">
                {recognizedStudent.nome}
              </h1>
              <p className="text-3xl text-white/90">
                Matrícula: {recognizedStudent.matricula}
              </p>
            </div>

            {/* Mensagem */}
            <div className="space-y-2">
              <p className="text-5xl font-bold text-white">
                ✓ ACESSO LIBERADO
              </p>
              <p className="text-2xl text-white/80">
                Bem-vindo(a) de volta!
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Borda de Erro (Piscar Vermelho) */}
      {showError && (
        <div className="absolute inset-0 border-8 border-red-500 pointer-events-none z-40 animate-pulse" />
      )}

      {/* Indicador de Status (Canto Superior) */}
      <div className="absolute top-8 left-8 z-30">
        <div className="flex items-center gap-3 bg-black/50 backdrop-blur-sm px-6 py-3 rounded-full">
          <div className={`w-3 h-3 rounded-full ${isProcessing ? 'bg-yellow-400 animate-pulse' : 'bg-green-400'}`} />
          <span className="text-white font-medium">
            {isProcessing ? 'Processando...' : 'Aguardando'}
          </span>
        </div>
      </div>

      {/* Guia Visual (Círculo Central) */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
        <div className="w-96 h-96 border-4 border-white/30 rounded-full" />
      </div>

      {/* Instruções na parte inferior */}
      <div className="absolute bottom-8 left-0 right-0 z-30">
        <div className="text-center">
          <p className="text-white text-2xl font-medium drop-shadow-lg">
            Posicione seu rosto no círculo
          </p>
          <p className="text-white/70 text-lg mt-2 drop-shadow-lg">
            O reconhecimento é automático
          </p>
        </div>
      </div>
    </div>
  )
}
