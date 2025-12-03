'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { CheckCircle2, ArrowRight, Sparkles } from 'lucide-react'

export function Hero() {
  const [email, setEmail] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Integrar com sistema de contato
    console.log('Email:', email)
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-b from-slate-950 via-slate-900 to-slate-950">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a_1px,transparent_1px),linear-gradient(to_bottom,#0f172a_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
      
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-[128px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-[128px]" />

      <div className="container relative mx-auto px-4 py-32 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <Sparkles className="h-4 w-4 text-emerald-500" />
              <span className="text-sm text-white/80">
                Tecnologia AWS Rekognition
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                  A Segurança dos Alunos em{' '}
                </span>
                <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
                  Tempo Real
                </span>
                <span className="bg-gradient-to-r from-white via-white to-white/60 bg-clip-text text-transparent">
                  , com Inteligência Artificial
                </span>
              </h1>

              <p className="text-xl text-white/60 leading-relaxed max-w-2xl">
                Controle de acesso facial ultrarrápido, notificações no WhatsApp dos pais 
                e integração total com a secretaria escolar.
              </p>
            </div>

            {/* Features List */}
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span className="text-sm text-white/70">Identificação em 0.3s</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span className="text-sm text-white/70">WhatsApp Automático</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-500" />
                <span className="text-sm text-white/70">100% Seguro LGPD</span>
              </div>
            </div>

            {/* CTA Form */}
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md">
              <Input
                type="email"
                placeholder="seu@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-white/5 border-white/10 text-white placeholder:text-white/40 focus:border-emerald-500/50 focus:ring-emerald-500/20"
                required
              />
              <Button 
                type="submit"
                className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25 group"
              >
                Solicitar Contato
                <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </Button>
            </form>

            <p className="text-xs text-white/40">
              Mais de 150 escolas já confiam na nossa tecnologia
            </p>
          </div>

          {/* Visual Mockup */}
          <div className="relative lg:h-[600px] perspective-1000">
            {/* Floating Device Mockup */}
            <div className="relative animate-float">
              {/* Tablet Mockup */}
              <div className="relative mx-auto w-full max-w-md">
                <div className="relative rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 p-2 shadow-2xl border border-white/10">
                  <div className="relative aspect-[4/3] rounded-2xl bg-slate-950 overflow-hidden">
                    {/* Success Screen Simulation */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="relative">
                        {/* Green Glow Effect */}
                        <div className="absolute inset-0 bg-emerald-500/20 blur-3xl animate-pulse" />
                        
                        {/* Profile Circle */}
                        <div className="relative w-48 h-48 rounded-full border-4 border-emerald-500 bg-gradient-to-br from-emerald-500/20 to-transparent flex items-center justify-center">
                          <CheckCircle2 className="h-24 w-24 text-emerald-500" />
                        </div>
                      </div>
                    </div>

                    {/* Success Message */}
                    <div className="absolute bottom-8 left-0 right-0 text-center">
                      <p className="text-2xl font-bold text-white">Acesso Permitido</p>
                      <p className="text-emerald-400 text-sm mt-1">João Silva • 8:15</p>
                    </div>
                  </div>
                </div>

                {/* Notification Card */}
                <div className="absolute -right-4 -bottom-8 lg:-right-12 w-64 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/20 p-4 shadow-2xl animate-slide-in">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500 flex items-center justify-center flex-shrink-0">
                      <CheckCircle2 className="h-5 w-5 text-white" />
                    </div>
                    <div>
                      <p className="text-white font-semibold text-sm">WhatsApp Enviado</p>
                      <p className="text-white/60 text-xs mt-1">
                        Bom dia! João chegou na escola às 8:15 ✅
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
          <div className="w-1 h-2 bg-white/40 rounded-full" />
        </div>
      </div>
    </section>
  )
}
