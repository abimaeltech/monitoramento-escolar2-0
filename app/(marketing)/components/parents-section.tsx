'use client'

import { Heart, Shield, Clock, Bell } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ParentsSection() {
  return (
    <section id="para-pais" className="relative py-24 lg:py-32 bg-gradient-to-b from-white to-slate-50">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Content */}
          <div className="space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-200">
              <Heart className="h-4 w-4 text-emerald-600" />
              <span className="text-sm text-emerald-700 font-medium">
                Para os Pais
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight text-slate-900">
                Tranquilidade no{' '}
                <span className="bg-gradient-to-r from-emerald-600 to-emerald-500 bg-clip-text text-transparent">
                  Seu Bolso
                </span>
              </h2>

              <p className="text-xl text-slate-600 leading-relaxed">
                Saiba exatamente que horas seu filho chegou e saiu da escola, 
                direto no seu WhatsApp. Sem precisar ligar ou enviar mensagens.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center">
                  <Bell className="h-6 w-6 text-emerald-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">
                    Notificação Instantânea
                  </h3>
                  <p className="text-sm text-slate-600">
                    Receba uma mensagem no WhatsApp assim que seu filho chegar ou sair da escola
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">
                    Histórico Completo
                  </h3>
                  <p className="text-sm text-slate-600">
                    Consulte todo o histórico de entrada e saída pelo app
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4 p-4 rounded-2xl bg-white border border-slate-200 shadow-sm">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-purple-100 flex items-center justify-center">
                  <Shield className="h-6 w-6 text-purple-600" />
                </div>
                <div>
                  <h3 className="font-semibold text-slate-900 mb-1">
                    100% Seguro
                  </h3>
                  <p className="text-sm text-slate-600">
                    Seus dados são protegidos com criptografia de ponta a ponta
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button 
              size="lg"
              className="bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-700 hover:to-emerald-600 text-white shadow-lg"
            >
              Quero Mais Tranquilidade
            </Button>
          </div>

          {/* Visual - Phone Mockup */}
          <div className="relative">
            <div className="relative mx-auto w-full max-w-sm">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-emerald-500/20 blur-3xl" />
              
              {/* Phone Frame */}
              <div className="relative rounded-[3rem] bg-slate-900 p-3 shadow-2xl">
                <div className="relative aspect-[9/19.5] rounded-[2.5rem] bg-white overflow-hidden">
                  {/* Status Bar */}
                  <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-slate-100 to-transparent z-10" />
                  
                  {/* WhatsApp UI Simulation */}
                  <div className="absolute inset-0 bg-[#ECE5DD] p-4 pt-16">
                    {/* Date Divider */}
                    <div className="flex justify-center mb-4">
                      <div className="px-3 py-1 bg-white/80 rounded-lg shadow-sm">
                        <p className="text-xs text-slate-500">HOJE</p>
                      </div>
                    </div>

                    {/* Message Bubbles */}
                    <div className="space-y-3">
                      {/* School Message */}
                      <div className="flex justify-start">
                        <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm max-w-[80%]">
                          <p className="text-xs text-emerald-600 font-semibold mb-1">
                            SafeSchool AI 🎓
                          </p>
                          <p className="text-sm text-slate-800">
                            Bom dia! <strong>João Silva</strong> chegou na escola às <strong>8:15</strong> ✅
                          </p>
                          <p className="text-xs text-slate-400 mt-1">8:15</p>
                        </div>
                      </div>

                      {/* Parent Reply */}
                      <div className="flex justify-end">
                        <div className="bg-[#D9FDD3] rounded-2xl rounded-tr-sm px-4 py-3 shadow-sm max-w-[80%]">
                          <p className="text-sm text-slate-800">
                            Obrigada! ❤️
                          </p>
                          <p className="text-xs text-slate-400 mt-1">8:16</p>
                        </div>
                      </div>

                      {/* Exit Message */}
                      <div className="flex justify-start">
                        <div className="bg-white rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm max-w-[80%]">
                          <p className="text-xs text-emerald-600 font-semibold mb-1">
                            SafeSchool AI 🎓
                          </p>
                          <p className="text-sm text-slate-800">
                            <strong>João Silva</strong> saiu da escola às <strong>17:30</strong> 👋
                          </p>
                          <p className="text-xs text-slate-400 mt-1">17:30</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
