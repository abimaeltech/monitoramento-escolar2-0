'use client'

import { useState, useRef, useCallback, useEffect } from 'react'
import dynamic from 'next/dynamic'
import { Camera, User, Shield, Clock, Users, Activity, CheckCircle2, XCircle, Loader2, Timer, UserCheck } from 'lucide-react'
import { registerStudentDemo } from '@/app/actions/facial-auth-demo'
import { recognizeStudent } from '@/app/actions/facial-auth'

const Webcam = dynamic(() => import('react-webcam'), {
  ssr: false
})

type ViewMode = 'register' | 'kiosk'
type KioskState = 'idle' | 'scanning' | 'analyzing' | 'success' | 'denied'

interface RecognizedStudent {
  nome: string
  matricula: string
  foto: string
}

interface AccessLog {
  id: number
  nome: string
  horario: string
  status: 'success' | 'denied'
}

export default function SimulationPage() {
  const [mode, setMode] = useState<ViewMode>('kiosk')
  const [presentationMode, setPresentationMode] = useState(false)
  const [accessLogs, setAccessLogs] = useState<AccessLog[]>([
    { id: 1, nome: 'Maria Silva', horario: '08:15:23', status: 'success' },
    { id: 2, nome: 'João Santos', horario: '08:14:58', status: 'success' },
    { id: 3, nome: 'Ana Costa', horario: '08:14:32', status: 'success' },
  ])

  const stats = {
    acessosHoje: 247,
    estudantesAtivos: 1243,
    tempoMedio: '0.8s',
    taxaSucesso: '99.2%'
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setPresentationMode(true)
    } else {
      document.exitFullscreen()
      setPresentationMode(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-950">
      {/* Header Profissional */}
      <div className="border-b border-slate-800/50 bg-slate-900/30 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            {/* Logo e Título */}
            <div className="flex items-center gap-4">
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 via-emerald-600 to-blue-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-500/20">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <div className="absolute -top-1 -right-1 w-4 h-4 bg-emerald-400 rounded-full border-2 border-slate-950 animate-pulse"></div>
              </div>
              <div>
                <div className="flex items-center gap-3">
                  <h1 className="text-3xl font-bold text-white">Escola Segura</h1>
                  <span className="text-xs font-semibold bg-emerald-500/20 text-emerald-400 px-3 py-1 rounded-full border border-emerald-500/30 animate-pulse">
                    AMBIENTE DE TESTE
                  </span>
                </div>
                <p className="text-slate-400 mt-1">Sistema de Reconhecimento Facial com Inteligência Artificial</p>
              </div>
              <button
                onClick={toggleFullscreen}
                className="ml-auto px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-semibold flex items-center gap-2 shadow-lg hover:shadow-purple-500/50 transition-all"
                title="Modo Apresentação (Tela Cheia)"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
                {presentationMode ? 'Sair da Apresentação' : 'Modo Apresentação'}
              </button>
            </div>

            {/* Stats em Tempo Real */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 w-full lg:w-auto">
              <div className="bg-gradient-to-br from-emerald-900/40 to-emerald-800/20 backdrop-blur-sm rounded-xl px-4 py-3 border border-emerald-500/30 hover:border-emerald-500/60 transition-all hover:shadow-lg hover:shadow-emerald-500/10">
                <div className="flex items-center gap-2 mb-1">
                  <Activity className="w-4 h-4 text-emerald-400" />
                  <p className="text-xs text-emerald-300/80 font-medium">Acessos Hoje</p>
                </div>
                <p className="text-2xl font-bold bg-gradient-to-r from-emerald-300 to-emerald-500 bg-clip-text text-transparent">{stats.acessosHoje}</p>
                <p className="text-xs text-emerald-400/60 mt-1">↑ +12 hoje</p>
              </div>
              <div className="bg-gradient-to-br from-blue-900/40 to-blue-800/20 backdrop-blur-sm rounded-xl px-4 py-3 border border-blue-500/30 hover:border-blue-500/60 transition-all hover:shadow-lg hover:shadow-blue-500/10">
                <div className="flex items-center gap-2 mb-1">
                  <Users className="w-4 h-4 text-blue-400" />
                  <p className="text-xs text-blue-300/80 font-medium">Estudantes</p>
                </div>
                <p className="text-2xl font-bold bg-gradient-to-r from-blue-300 to-blue-500 bg-clip-text text-transparent">{stats.estudantesAtivos}</p>
                <p className="text-xs text-blue-400/60 mt-1">Ativos</p>
              </div>
              <div className="bg-gradient-to-br from-purple-900/40 to-purple-800/20 backdrop-blur-sm rounded-xl px-4 py-3 border border-purple-500/30 hover:border-purple-500/60 transition-all hover:shadow-lg hover:shadow-purple-500/10">
                <div className="flex items-center gap-2 mb-1">
                  <Clock className="w-4 h-4 text-purple-400" />
                  <p className="text-xs text-purple-300/80 font-medium">Tempo Médio</p>
                </div>
                <p className="text-2xl font-bold bg-gradient-to-r from-purple-300 to-purple-500 bg-clip-text text-transparent">{stats.tempoMedio}</p>
                <p className="text-xs text-purple-400/60 mt-1">↓ -0.2s</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-900/40 to-cyan-800/20 backdrop-blur-sm rounded-xl px-4 py-3 border border-cyan-500/30 hover:border-cyan-500/60 transition-all hover:shadow-lg hover:shadow-cyan-500/10">
                <div className="flex items-center gap-2 mb-1">
                  <UserCheck className="w-4 h-4 text-cyan-400" />
                  <p className="text-xs text-cyan-300/80 font-medium">Taxa Sucesso</p>
                </div>
                <p className="text-2xl font-bold bg-gradient-to-r from-cyan-300 to-cyan-500 bg-clip-text text-transparent">{stats.taxaSucesso}</p>
                <p className="text-xs text-cyan-400/60 mt-1">↑ +0.3%</p>
              </div>
            </div>
          </div>

          {/* Mode Selector */}
          <div className="mt-6 flex flex-col items-center gap-4">
            <div className="text-center">
              <p className="text-slate-300 font-medium mb-1">Selecione o Modo de Operação</p>
              <p className="text-slate-500 text-sm">Escolha entre cadastrar novos alunos ou simular o reconhecimento na catraca</p>
            </div>
            <div className="inline-flex gap-3 bg-slate-800/50 backdrop-blur-sm p-2 rounded-xl border border-slate-700/50">
              <button
                onClick={() => setMode('register')}
                className={`group px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex flex-col items-center gap-2 relative overflow-hidden ${
                  mode === 'register'
                    ? 'bg-gradient-to-r from-blue-600 to-blue-500 text-white shadow-lg shadow-blue-600/50 scale-105'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <User className="w-6 h-6" />
                <div className="flex flex-col items-center">
                  <span className="text-base">Cadastrar Facial</span>
                  <span className={`text-xs ${
                    mode === 'register' ? 'text-blue-200' : 'text-slate-500'
                  }`}>Registrar Biometria</span>
                </div>
                {mode === 'register' && (
                  <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                )}
              </button>
              <button
                onClick={() => setMode('kiosk')}
                className={`group px-8 py-4 rounded-lg font-semibold transition-all duration-300 flex flex-col items-center gap-2 relative overflow-hidden ${
                  mode === 'kiosk'
                    ? 'bg-gradient-to-r from-emerald-600 to-emerald-500 text-white shadow-lg shadow-emerald-600/50 scale-105'
                    : 'text-slate-400 hover:text-white hover:bg-slate-700/50'
                }`}
              >
                <Camera className="w-6 h-6" />
                <div className="flex flex-col items-center">
                  <span className="text-base">Modo Catraca</span>
                  <span className={`text-xs ${
                    mode === 'kiosk' ? 'text-emerald-200' : 'text-slate-500'
                  }`}>Reconhecer Acesso</span>
                </div>
                {mode === 'kiosk' && (
                  <div className="absolute top-1 right-1 w-2 h-2 bg-white rounded-full animate-pulse"></div>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Banner de Apresentação */}
      {presentationMode && (
        <div className="bg-gradient-to-r from-purple-600 via-blue-600 to-emerald-600 py-3">
          <div className="max-w-7xl mx-auto px-6">
            <div className="flex items-center justify-center gap-4 text-white">
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
              <p className="text-lg font-bold uppercase tracking-wider">
                🎯 Modo Apresentação Ativo - Ambiente de Teste ao Vivo
              </p>
              <div className="w-3 h-3 bg-white rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-6 py-8">
        {mode === 'register' ? (
          <RegisterView />
        ) : (
          <KioskView accessLogs={accessLogs} setAccessLogs={setAccessLogs} presentationMode={presentationMode} />
        )}
      </div>
    </div>
  )
}

function RegisterView() {
  const webcamRef = useRef<any>(null)
  const [capturedImage, setCapturedImage] = useState<string | null>(null)
  const [formData, setFormData] = useState({ name: '', registration: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const [isCapturing, setIsCapturing] = useState(false)
  const [cameraReady, setCameraReady] = useState(true)
  const [cameraError, setCameraError] = useState<string | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    setIsMounted(true)
  }, [])

  const resetCapture = () => {
    setCapturedImage(null)
    setFormData({ name: '', registration: '' })
    setFeedback(null)
    setIsAnalyzing(false)
    setCameraError(null)
  }

  const handleCameraReady = () => {
    setCameraReady(true)
    setCameraError(null)
  }

  const handleCameraError = () => {
    setCameraError('Não foi possível acessar a câmera. Verifique as permissões.')
    setCameraReady(false)
  }

  const handleCadastrarFacial = async () => {
    if (!formData.name || !formData.registration) {
      setFeedback({ type: 'error', message: 'Por favor, preencha Nome e Matrícula primeiro.' })
      return
    }

    setIsSubmitting(true)
    setIsAnalyzing(true)
    setFeedback(null)

    try {
      // 1. Capturar foto
      setFeedback({ type: 'success', message: '📸 Preparando captura...' })
      await new Promise(resolve => setTimeout(resolve, 500))
      
      // Tentar capturar com retry
      let imageSrc = null
      let attempts = 0
      const maxAttempts = 3
      
      while (!imageSrc && attempts < maxAttempts) {
        attempts++
        console.log(`Tentativa ${attempts} de captura...`, webcamRef.current)
        
        if (webcamRef.current && typeof webcamRef.current.getScreenshot === 'function') {
          imageSrc = webcamRef.current.getScreenshot()
          console.log('Screenshot result:', imageSrc ? 'Success' : 'Failed')
        }
        
        if (!imageSrc && attempts < maxAttempts) {
          await new Promise(resolve => setTimeout(resolve, 500))
        }
      }
      
      if (!imageSrc) {
        throw new Error('Erro ao capturar imagem. Aguarde a câmera inicializar completamente e tente novamente.')
      }
      
      setCapturedImage(imageSrc)

      // 2. Analisar biometria
      setFeedback({ type: 'success', message: '🤖 Analisando biometria facial...' })
      await new Promise(resolve => setTimeout(resolve, 1500))

      // 3. Cadastrar no sistema
      setFeedback({ type: 'success', message: '💾 Registrando no sistema...' })
      
      const base64Response = await fetch(imageSrc)
      const blob = await base64Response.blob()
      const file = new File([blob], 'photo.jpg', { type: 'image/jpeg' })

      const data = new FormData()
      data.append('nome', formData.name)
      data.append('matricula', formData.registration)
      data.append('photo', file)

      const result = await registerStudentDemo(data)

      if (result.success) {
        setFeedback({ 
          type: 'success', 
          message: '✅ BIOMETRIA FACIAL CADASTRADA COM SUCESSO!\n\nO aluno ' + formData.name + ' já pode acessar a escola usando reconhecimento facial.' 
        })
        setTimeout(() => resetCapture(), 5000)
      } else {
        console.error('Erro no cadastro:', result.error)
        setFeedback({ type: 'error', message: result.error || 'Erro ao cadastrar biometria' })
      }
    } catch (error: any) {
      console.error('Erro completo:', error)
      const errorMessage = error?.message || 'Erro ao processar cadastro. Tente novamente.'
      setFeedback({ type: 'error', message: errorMessage })
    } finally {
      setIsSubmitting(false)
      setIsAnalyzing(false)
    }
  }

  return (
    <div className="space-y-6">
      {/* Instruções */}
      <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 backdrop-blur-sm border border-blue-500/30 rounded-2xl p-6">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center flex-shrink-0">
            <Shield className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-2">Cadastro de Biometria Facial</h3>
            <p className="text-slate-300 mb-4">Sistema dinâmico: preencha os dados e clique em "Cadastrar Facial" para iniciar o processo automático.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">1</div>
                <div>
                  <p className="text-white font-semibold text-sm">Preencha os Dados</p>
                  <p className="text-slate-400 text-xs">Nome e matrícula do aluno</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">2</div>
                <div>
                  <p className="text-white font-semibold text-sm">Clique em Cadastrar</p>
                  <p className="text-slate-400 text-xs">Sistema solicita acesso à câmera</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">3</div>
                <div>
                  <p className="text-white font-semibold text-sm">Biometria Cadastrada</p>
                  <p className="text-slate-400 text-xs">Confirmação automática</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        {/* Webcam Card */}
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 shadow-2xl">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                <Camera className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Captura Facial</h2>
                <p className="text-slate-400 text-sm">Alta resolução 1280x960</p>
              </div>
            </div>
            <span className="text-xs font-semibold bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full border border-blue-500/30">PASSO 1</span>
          </div>

        <div className="relative aspect-[4/3] rounded-xl overflow-hidden bg-slate-950 border-4 border-slate-700 mb-6">
          {cameraError ? (
            <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
              <XCircle className="w-16 h-16 text-red-400 mb-4" />
              <p className="text-red-400 font-semibold mb-2">Erro ao Acessar Câmera</p>
              <p className="text-slate-400 text-sm">{cameraError}</p>
            </div>
          ) : !capturedImage ? (
            <>
              {isMounted && (
                <Webcam
                  ref={webcamRef}
                screenshotFormat="image/jpeg"
                videoConstraints={{ width: 1280, height: 960, facingMode: 'user' }}
                className="w-full h-full object-cover"
                  onUserMedia={handleCameraReady}
                  onUserMediaError={handleCameraError}
                />
              )}
              {!isMounted && (
                <div className="w-full h-full bg-slate-900 flex items-center justify-center">
                  <Loader2 className="w-8 h-8 text-blue-400 animate-spin" />
                </div>
              )}
              {isAnalyzing && (
                <div className="absolute inset-0 bg-blue-600/20 backdrop-blur-sm flex items-center justify-center">
                  <div className="bg-slate-900/90 rounded-2xl p-8 text-center">
                    <Loader2 className="w-12 h-12 text-blue-400 animate-spin mx-auto mb-4" />
                    <p className="text-white font-bold text-lg">Analisando Biometria...</p>
                  </div>
                </div>
              )}
              {/* Face Detection Overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="relative w-64 h-80 border-4 border-blue-500/50 rounded-3xl">
                  <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-blue-400 rounded-tl-2xl"></div>
                  <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-blue-400 rounded-tr-2xl"></div>
                  <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-blue-400 rounded-bl-2xl"></div>
                  <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-blue-400 rounded-br-2xl"></div>
                </div>
              </div>
            </>
          ) : (
            <div className="relative w-full h-full">
              <img src={capturedImage} alt="Captured" className="w-full h-full object-cover" />
              <div className="absolute top-4 right-4 bg-emerald-600 rounded-full px-4 py-2 flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-white" />
                <span className="text-white font-semibold">Capturada</span>
              </div>
            </div>
          )}
        </div>

        {capturedImage && (
          <button
            onClick={resetCapture}
            className="w-full bg-slate-700 hover:bg-slate-600 text-white py-3 px-6 rounded-xl font-semibold transition-all flex items-center justify-center gap-2"
          >
            <Camera className="w-5 h-5" />
            Capturar Nova Foto
          </button>
        )}
      </div>

      {/* Form Card */}
      <div className="bg-gradient-to-br from-slate-900/80 to-slate-800/50 backdrop-blur-xl rounded-2xl p-8 border border-slate-700/50 shadow-2xl">
        <div className="flex items-center gap-3 mb-6">
          <User className="w-6 h-6 text-emerald-400" />
          <h2 className="text-2xl font-bold text-white">Dados do Estudante</h2>
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Nome Completo</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Ex: Maria Silva Santos"
              disabled={isSubmitting}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-300 mb-2">Número de Matrícula</label>
            <input
              type="text"
              value={formData.registration}
              onChange={(e) => setFormData({ ...formData, registration: e.target.value })}
              className="w-full px-4 py-3 bg-slate-800/50 border border-slate-600 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              placeholder="Ex: 2024001234"
              disabled={isSubmitting}
            />
          </div>

          {feedback && (
            <div
              className={`flex items-start gap-3 p-4 rounded-xl border ${
                feedback.type === 'success'
                  ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-400'
                  : 'bg-red-500/10 border-red-500/50 text-red-400'
              }`}
            >
              {feedback.type === 'success' ? (
                <CheckCircle2 className="w-5 h-5 flex-shrink-0 mt-0.5" />
              ) : (
                <XCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
              )}
              <p className="font-medium whitespace-pre-line">{feedback.message}</p>
            </div>
          )}

          <button
            onClick={handleCadastrarFacial}
            disabled={isSubmitting || !formData.name || !formData.registration}
            className="w-full bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white py-4 px-6 rounded-xl font-bold text-lg transition-all shadow-lg shadow-emerald-600/50 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Processando...
              </>
            ) : (
              <>
                <Camera className="w-5 h-5" />
                Cadastrar Facial
              </>
            )}
          </button>
        </div>

        {/* Info Box */}
        <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
          <p className="text-sm text-blue-300">
            <strong>💡 Como funciona:</strong> Preencha os dados e clique em "Cadastrar Facial". O sistema vai solicitar acesso à câmera, capturar automaticamente, analisar a biometria e confirmar o cadastro.
          </p>
        </div>
      </div>
    </div>
    </div>
  )
}

interface KioskViewProps {
  accessLogs: AccessLog[]
  setAccessLogs: React.Dispatch<React.SetStateAction<AccessLog[]>>
  presentationMode?: boolean
}

function KioskView({ accessLogs, setAccessLogs, presentationMode = false }: KioskViewProps) {
  const webcamRef = useRef<any>(null)
  const [kioskState, setKioskState] = useState<KioskState>('idle')
  const [recognizedStudent, setRecognizedStudent] = useState<RecognizedStudent | null>(null)
  const [isActive, setIsActive] = useState(true)
  const [scanProgress, setScanProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState<string>('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    setCurrentTime(new Date().toLocaleTimeString('pt-BR'))
    const timer = setInterval(() => {
      setCurrentTime(new Date().toLocaleTimeString('pt-BR'))
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const captureAndRecognize = useCallback(async () => {
    if (!webcamRef.current || kioskState !== 'idle') return

    try {
      setKioskState('scanning')
      setScanProgress(0)

      // Simular progresso do scan
      const progressInterval = setInterval(() => {
        setScanProgress(prev => Math.min(prev + 20, 100))
      }, 100)

      setTimeout(() => {
        setKioskState('analyzing')
        clearInterval(progressInterval)
      }, 500)

      const imageSrc = webcamRef.current.getScreenshot()
      if (!imageSrc) {
        setKioskState('idle')
        return
      }

      const result = await recognizeStudent(imageSrc)

      if (result.found && result.student) {
        setKioskState('success')
        setRecognizedStudent(result.student)

        // Adicionar ao log
        const newLog: AccessLog = {
          id: Date.now(),
          nome: result.student.nome,
          horario: new Date().toLocaleTimeString('pt-BR'),
          status: 'success'
        }
        setAccessLogs(prev => [newLog, ...prev.slice(0, 4)])

        setTimeout(() => {
          setKioskState('idle')
          setRecognizedStudent(null)
          setScanProgress(0)
        }, 4000)
      } else {
        setKioskState('denied')
        setTimeout(() => {
          setKioskState('idle')
          setScanProgress(0)
        }, 2000)
      }
    } catch (error) {
      console.error('Recognition error:', error)
      setKioskState('denied')
      setTimeout(() => {
        setKioskState('idle')
        setScanProgress(0)
      }, 2000)
    }
  }, [kioskState, setAccessLogs])

  useEffect(() => {
    if (!isActive) return

    const interval = setInterval(() => {
      captureAndRecognize()
    }, 3000)

    return () => clearInterval(interval)
  }, [captureAndRecognize, isActive])

  const getStatusConfig = () => {
    switch (kioskState) {
      case 'idle':
        return {
          borderColor: 'border-slate-700',
          bgColor: 'from-slate-900/50 to-slate-800/50',
          text: 'Aguardando...',
          textColor: 'text-slate-400',
          icon: <Camera className="w-8 h-8" />
        }
      case 'scanning':
        return {
          borderColor: 'border-yellow-500 shadow-xl shadow-yellow-500/50',
          bgColor: 'from-yellow-900/30 to-yellow-800/20',
          text: 'Detectando Rosto...',
          textColor: 'text-yellow-400',
          icon: <Timer className="w-8 h-8 animate-spin" />
        }
      case 'analyzing':
        return {
          borderColor: 'border-blue-500 shadow-xl shadow-blue-500/50',
          bgColor: 'from-blue-900/30 to-blue-800/20',
          text: 'Analisando Biometria...',
          textColor: 'text-blue-400',
          icon: <Loader2 className="w-8 h-8 animate-spin" />
        }
      case 'success':
        return {
          borderColor: 'border-emerald-500 shadow-2xl shadow-emerald-500/50',
          bgColor: 'from-emerald-900/50 to-emerald-800/30',
          text: 'Acesso Autorizado!',
          textColor: 'text-emerald-400',
          icon: <CheckCircle2 className="w-8 h-8" />
        }
      case 'denied':
        return {
          borderColor: 'border-red-500 shadow-2xl shadow-red-500/50',
          bgColor: 'from-red-900/50 to-red-800/30',
          text: 'Acesso Negado',
          textColor: 'text-red-400',
          icon: <XCircle className="w-8 h-8" />
        }
    }
  }

  const statusConfig = getStatusConfig()

  return (
    <div className="space-y-8">
      {/* Instruções do Modo Kiosk */}
      <div className="bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20 backdrop-blur-xl rounded-2xl p-8 border border-purple-500/30 shadow-2xl">
        <div className="flex items-start gap-6">
          <div className="p-4 bg-gradient-to-br from-purple-500 to-blue-500 rounded-2xl">
            <Activity className="w-8 h-8 text-white" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-white mb-3">Modo de Reconhecimento Automático</h3>
            <p className="text-slate-300 mb-6">
              Sistema configurado para reconhecer faces automaticamente a cada 3 segundos. Ideal para catracas de entrada.
            </p>
            
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center text-white font-bold text-sm">1</div>
                  <Timer className="w-5 h-5 text-purple-400" />
                </div>
                <h4 className="font-semibold text-white mb-1">Detecção Contínua</h4>
                <p className="text-sm text-slate-400">Sistema verifica presença de pessoas automaticamente</p>
              </div>
              
              <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-bold text-sm">2</div>
                  <Loader2 className="w-5 h-5 text-blue-400" />
                </div>
                <h4 className="font-semibold text-white mb-1">Análise Instantânea</h4>
                <p className="text-sm text-slate-400">Biometria facial processada em tempo real</p>
              </div>
              
              <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white font-bold text-sm">3</div>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <h4 className="font-semibold text-white mb-1">Liberação Automática</h4>
                <p className="text-sm text-slate-400">Catraca liberada ao reconhecer estudante</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Camera Principal */}
        <div className="lg:col-span-2">
          <div className={`relative bg-gradient-to-br ${statusConfig.bgColor} backdrop-blur-xl rounded-2xl p-8 border-4 ${statusConfig.borderColor} shadow-2xl transition-all duration-300`}>
            {/* Header com Badge */}
            <div className="absolute top-4 right-4 z-10">
              <div className="flex items-center gap-2 px-4 py-2 bg-purple-600/80 backdrop-blur-sm rounded-full border border-purple-400/50">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
                <span className="text-xs font-semibold text-white uppercase tracking-wider">PASSO 2</span>
              </div>
            </div>

            {/* Status Bar */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl">
                  {statusConfig.icon}
                </div>
                <div>
                  <h2 className={`text-2xl font-bold ${statusConfig.textColor}`}>{statusConfig.text}</h2>
                  <p className="text-sm text-slate-400">
                    <Clock className="w-4 h-4 inline mr-1" />
                    {mounted ? currentTime : '--:--:--'}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setIsActive(!isActive)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all flex items-center gap-2 shadow-lg ${
                  isActive
                    ? 'bg-red-600 hover:bg-red-700 text-white'
                    : 'bg-emerald-600 hover:bg-emerald-700 text-white'
                }`}
              >
                {isActive ? (
                  <>
                    <XCircle className="w-5 h-5" />
                    Pausar Sistema
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    Ativar Sistema
                  </>
                )}
              </button>
            </div>

          {/* Webcam */}
          <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-950 mb-6">
            <Webcam
              ref={webcamRef}
              screenshotFormat="image/jpeg"
              videoConstraints={{ width: 1920, height: 1080, facingMode: 'user' }}
              className="w-full h-full object-cover"
            />

            {/* Scanning Overlay - Aprimorado */}
            {(kioskState === 'scanning' || kioskState === 'analyzing') && (
              <div className="absolute inset-0 pointer-events-none z-10">
                {/* Gradiente animado de fundo */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 via-cyan-500/10 to-blue-500/20 animate-pulse"></div>
                
                {/* Círculos de scan */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-96 h-96 border-4 border-blue-500 rounded-full animate-ping opacity-30"></div>
                  <div className="absolute w-80 h-80 border-4 border-cyan-400 rounded-full opacity-60 animate-pulse"></div>
                  <div className="absolute w-64 h-64 border-4 border-blue-300 rounded-full opacity-80"></div>
                </div>

                {/* Grid de análise */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-[500px] h-[400px] border-2 border-blue-400 rounded-lg relative">
                    {/* Cantos do frame */}
                    <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-cyan-400"></div>
                    <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-cyan-400"></div>
                    <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-cyan-400"></div>
                    <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-cyan-400"></div>
                    
                    {/* Linha de scan vertical */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-scan-down"></div>
                    
                    {/* Pontos de referência facial */}
                    <div className="absolute top-1/4 left-1/3 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                    <div className="absolute top-1/4 right-1/3 w-2 h-2 bg-cyan-400 rounded-full animate-pulse"></div>
                    <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-cyan-400 rounded-full animate-pulse transform -translate-x-1/2"></div>
                  </div>
                </div>

                {/* Texto de status flutuante */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
                  <div className="bg-slate-900/90 backdrop-blur-lg border border-blue-500/50 rounded-full px-6 py-3 shadow-2xl">
                    <div className="flex items-center gap-3">
                      <Loader2 className="w-5 h-5 text-blue-400 animate-spin" />
                      <span className="text-white font-semibold">
                        {kioskState === 'scanning' ? 'Detectando face...' : 'Analisando biometria...'}
                      </span>
                      <div className="flex gap-1">
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                        <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Progress Bar */}
            {kioskState === 'scanning' && (
              <div className="absolute bottom-0 left-0 right-0 h-2 bg-slate-900/50">
                <div
                  className="h-full bg-gradient-to-r from-yellow-500 to-yellow-400 transition-all duration-100"
                  style={{ width: `${scanProgress}%` }}
                ></div>
              </div>
            )}
          </div>

          {/* Métricas Técnicas */}
          <div className="grid grid-cols-4 gap-4">
            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></div>
                <p className="text-xs font-semibold text-slate-400 uppercase">Resolução</p>
              </div>
              <p className="text-lg font-bold text-white">1920x1080</p>
              <p className="text-xs text-slate-500 mt-1">Full HD</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
                <p className="text-xs font-semibold text-slate-400 uppercase">Intervalo</p>
              </div>
              <p className="text-lg font-bold text-white">3.0s</p>
              <p className="text-xs text-slate-500 mt-1">Auto-scan</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-2">
                <div className="w-2 h-2 rounded-full bg-purple-400 animate-pulse"></div>
                <p className="text-xs font-semibold text-slate-400 uppercase">Precisão</p>
              </div>
              <p className="text-lg font-bold text-white">99.8%</p>
              <p className="text-xs text-slate-500 mt-1">AWS Rekognition</p>
            </div>

            <div className="bg-slate-900/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-2 h-2 rounded-full ${kioskState === 'idle' ? 'bg-slate-400' : kioskState === 'success' ? 'bg-emerald-400' : 'bg-yellow-400'} animate-pulse`}></div>
                <p className="text-xs font-semibold text-slate-400 uppercase">Status</p>
              </div>
              <p className={`text-lg font-bold ${
                kioskState === 'idle' ? 'text-slate-400' :
                kioskState === 'success' ? 'text-emerald-400' :
                kioskState === 'denied' ? 'text-red-400' :
                'text-yellow-400'
              }`}>
                {kioskState === 'idle' ? 'Aguardando' :
                 kioskState === 'scanning' ? 'Detectando' :
                 kioskState === 'analyzing' ? 'Analisando' :
                 kioskState === 'success' ? 'Autorizado' : 'Negado'}
              </p>
              <p className="text-xs text-slate-500 mt-1">Sistema ativo</p>
            </div>
          </div>

          {/* Success Card - Aprimorado */}
          {kioskState === 'success' && recognizedStudent && (
            <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-emerald-500 to-green-600 rounded-2xl p-8 shadow-2xl animate-in fade-in slide-in-from-bottom-4 border-2 border-emerald-300">
              {/* Efeito de brilho animado */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-shimmer"></div>
              
              <div className="relative flex flex-col gap-6">
                {/* Header com animação */}
                <div className="flex items-center justify-center gap-4 pb-6 border-b-2 border-white/40">
                  <div className="p-3 bg-white/20 rounded-full animate-pulse">
                    <CheckCircle2 className="w-10 h-10 text-white drop-shadow-lg" />
                  </div>
                  <h2 className="text-4xl font-black text-white uppercase tracking-wide drop-shadow-lg">
                    ✓ ACESSO AUTORIZADO
                  </h2>
                  <div className="p-3 bg-white/20 rounded-full animate-pulse">
                    <CheckCircle2 className="w-10 h-10 text-white drop-shadow-lg" />
                  </div>
                </div>
                
                {/* Informações do estudante */}
                <div className="flex items-center gap-6 bg-white/10 backdrop-blur-sm rounded-2xl p-6">
                  <div className="relative">
                    <div className="absolute inset-0 bg-white animate-ping opacity-20 rounded-2xl"></div>
                    <img
                      src={recognizedStudent.foto}
                      alt={recognizedStudent.nome}
                      className="relative w-32 h-32 rounded-2xl object-cover border-4 border-white shadow-2xl"
                    />
                  </div>
                  <div className="flex-1">
                    <div className="mb-1 text-emerald-100 text-sm font-semibold uppercase tracking-wider">
                      Estudante Identificado
                    </div>
                    <h3 className="text-3xl font-bold text-white mb-3 drop-shadow-lg">
                      {recognizedStudent.nome}
                    </h3>
                    <div className="flex items-center gap-4 mb-4">
                      <div className="bg-white/20 rounded-lg px-4 py-2">
                        <p className="text-xs text-emerald-100 mb-1">Matrícula</p>
                        <p className="text-lg font-bold text-white">{recognizedStudent.matricula}</p>
                      </div>
                      <div className="bg-white/20 rounded-lg px-4 py-2">
                        <p className="text-xs text-emerald-100 mb-1">Horário</p>
                        <p className="text-lg font-bold text-white">{new Date().toLocaleTimeString('pt-BR')}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3 bg-gradient-to-r from-white/30 to-white/20 rounded-xl px-6 py-4 border-2 border-white/50">
                      <div className="p-2 bg-white rounded-lg">
                        <span className="text-3xl">🚪</span>
                      </div>
                      <div>
                        <p className="text-sm text-emerald-100 font-semibold">Status da Catraca</p>
                        <p className="text-2xl font-black text-white uppercase">LIBERADA</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Denied Card - Aprimorado */}
          {kioskState === 'denied' && (
            <div className="bg-gradient-to-br from-red-600 via-red-500 to-rose-600 rounded-2xl p-8 shadow-2xl animate-in fade-in slide-in-from-bottom-4 border-2 border-red-300">
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="p-4 bg-white/20 rounded-full">
                  <XCircle className="w-16 h-16 text-white animate-pulse" />
                </div>
                <h3 className="text-4xl font-black text-white uppercase tracking-wide">ACESSO NEGADO</h3>
                <p className="text-xl text-red-100 font-semibold">Biometria não reconhecida</p>
                <div className="mt-2 bg-white/20 rounded-xl px-6 py-3">
                  <p className="text-white font-semibold">⚠️ Procure a recepção para cadastro</p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Sidebar - Logs de Acesso Aprimorada */}
      <div className="bg-gradient-to-br from-slate-900/90 to-slate-800/60 backdrop-blur-xl rounded-2xl p-6 border border-slate-700/50 shadow-2xl">
        {/* Header da Sidebar */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-700/50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-emerald-500 to-emerald-600 rounded-lg">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-white">Histórico de Acessos</h3>
              <p className="text-xs text-slate-400">Últimas entradas</p>
            </div>
          </div>
          <div className="px-3 py-1 bg-emerald-500/20 border border-emerald-500/40 rounded-full">
            <span className="text-xs font-bold text-emerald-400">{accessLogs.length}</span>
          </div>
        </div>

        {/* Lista de Logs */}
        <div className="space-y-3 max-h-[500px] overflow-y-auto custom-scrollbar">
          {accessLogs.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <div className="p-4 bg-slate-800/50 rounded-full mb-4">
                <Clock className="w-8 h-8 text-slate-500" />
              </div>
              <p className="text-slate-400 text-sm">Nenhum acesso registrado ainda</p>
              <p className="text-slate-500 text-xs mt-1">Os acessos aparecerão aqui</p>
            </div>
          ) : (
            accessLogs.map((log, index) => (
              <div
                key={log.id}
                className={`group relative p-4 rounded-xl border transition-all hover:scale-[1.02] ${
                  log.status === 'success'
                    ? 'bg-gradient-to-br from-emerald-500/10 to-emerald-600/5 border-emerald-500/30 hover:border-emerald-500/50 hover:shadow-lg hover:shadow-emerald-500/20'
                    : 'bg-gradient-to-br from-red-500/10 to-red-600/5 border-red-500/30 hover:border-red-500/50 hover:shadow-lg hover:shadow-red-500/20'
                } ${index === 0 ? 'animate-in slide-in-from-right ring-2 ring-blue-500/50' : ''}`}
              >
                {/* Badge de novo acesso */}
                {index === 0 && (
                  <div className="absolute -top-2 -right-2 px-2 py-1 bg-blue-600 rounded-full border-2 border-slate-900">
                    <span className="text-[10px] font-bold text-white uppercase">Novo</span>
                  </div>
                )}

                <div className="flex items-start gap-3">
                  {/* Avatar/Ícone */}
                  <div className={`p-2 rounded-lg ${
                    log.status === 'success' 
                      ? 'bg-emerald-500/20' 
                      : 'bg-red-500/20'
                  }`}>
                    {log.status === 'success' ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400" />
                    )}
                  </div>

                  {/* Informações */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2 mb-1">
                      <p className="font-semibold text-white truncate">{log.nome}</p>
                      <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                        log.status === 'success'
                          ? 'bg-emerald-500/20 text-emerald-400'
                          : 'bg-red-500/20 text-red-400'
                      }`}>
                        {log.status === 'success' ? 'Liberado' : 'Negado'}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <Clock className="w-3 h-3" />
                      <span>{log.horario}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Status do Sistema */}
        <div className="mt-6 space-y-3">
          <div className={`p-4 rounded-xl border transition-all ${
            isActive 
              ? 'bg-gradient-to-br from-emerald-500/10 to-blue-500/10 border-emerald-500/30' 
              : 'bg-gradient-to-br from-slate-800/50 to-slate-700/30 border-slate-600/30'
          }`}>
            <div className="flex items-center gap-3 mb-2">
              <div className={`w-3 h-3 rounded-full ${isActive ? 'bg-emerald-400 animate-pulse' : 'bg-slate-500'}`}></div>
              <p className="text-sm font-bold text-white">
                {isActive ? 'Sistema Ativo' : 'Sistema Pausado'}
              </p>
            </div>
            <p className="text-xs text-slate-400 leading-relaxed">
              {isActive 
                ? '✓ Reconhecimento automático a cada 3 segundos' 
                : '⏸ Sistema pausado. Clique em "Ativar Sistema" para retomar.'
              }
            </p>
          </div>

          {/* Estatísticas */}
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <p className="text-xs text-slate-400 mb-1">Taxa de Sucesso</p>
              <p className="text-xl font-bold text-emerald-400">
                {accessLogs.length > 0 
                  ? `${Math.round((accessLogs.filter(l => l.status === 'success').length / accessLogs.length) * 100)}%`
                  : '0%'
                }
              </p>
            </div>
            <div className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/50">
              <p className="text-xs text-slate-400 mb-1">Total Hoje</p>
              <p className="text-xl font-bold text-blue-400">{accessLogs.length}</p>
            </div>
          </div>
        </div>
      </div>
      </div>
    </div>
  )
}
