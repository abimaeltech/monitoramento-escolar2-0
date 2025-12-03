'use client'

import { BarChart3, Users, FileText, TrendingUp } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function ManagementSection() {
  return (
    <section id="para-escolas" className="relative py-24 lg:py-32 bg-slate-950">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-7xl mx-auto">
          {/* Dashboard Visual */}
          <div className="relative order-2 lg:order-1">
            <div className="relative">
              {/* Glow Effect */}
              <div className="absolute inset-0 bg-blue-500/20 blur-3xl" />
              
              {/* Dashboard Frame */}
              <div className="relative rounded-3xl bg-gradient-to-br from-slate-800 to-slate-900 p-1 shadow-2xl border border-white/10">
                <div className="relative rounded-[22px] bg-slate-950 p-6 overflow-hidden">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <h3 className="text-white font-semibold">Dashboard Administrativo</h3>
                      <p className="text-white/40 text-sm">Visão geral da escola</p>
                    </div>
                    <div className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                      <p className="text-emerald-500 text-xs font-medium">Tempo Real</p>
                    </div>
                  </div>

                  {/* Stats Grid */}
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                          <Users className="h-5 w-5 text-emerald-500" />
                        </div>
                        <div>
                          <p className="text-white/40 text-xs">Presentes Hoje</p>
                          <p className="text-white text-2xl font-bold">487</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs">
                        <TrendingUp className="h-3 w-3 text-emerald-500" />
                        <span className="text-emerald-500">+12%</span>
                        <span className="text-white/40">vs ontem</span>
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
                          <FileText className="h-5 w-5 text-blue-500" />
                        </div>
                        <div>
                          <p className="text-white/40 text-xs">Frequência</p>
                          <p className="text-white text-2xl font-bold">94%</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 text-xs">
                        <TrendingUp className="h-3 w-3 text-blue-500" />
                        <span className="text-blue-500">+3%</span>
                        <span className="text-white/40">vs mês passado</span>
                      </div>
                    </div>
                  </div>

                  {/* Chart Simulation */}
                  <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                    <div className="flex items-center justify-between mb-4">
                      <p className="text-white/60 text-sm">Presença por Horário</p>
                      <BarChart3 className="h-4 w-4 text-white/40" />
                    </div>
                    <div className="flex items-end justify-between gap-2 h-32">
                      {[65, 90, 100, 85, 75, 50, 20].map((height, i) => (
                        <div key={i} className="flex-1 flex flex-col items-center gap-1">
                          <div
                            className="w-full rounded-t-lg bg-gradient-to-t from-emerald-500 to-emerald-400 transition-all hover:from-emerald-600 hover:to-emerald-500"
                            style={{ height: `${height}%` }}
                          />
                          <span className="text-white/30 text-[10px]">{7 + i}h</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Recent Activity */}
                  <div className="mt-6 space-y-2">
                    <p className="text-white/40 text-xs mb-3">Últimos Registros</p>
                    {[
                      { name: 'Maria Santos', time: '8:15', status: 'entrada' },
                      { name: 'Pedro Oliveira', time: '8:16', status: 'entrada' },
                      { name: 'Ana Costa', time: '8:17', status: 'entrada' },
                    ].map((student, i) => (
                      <div key={i} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gradient-to-br from-emerald-500 to-emerald-600" />
                          <span className="text-white text-xs">{student.name}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-white/40 text-xs">{student.time}</span>
                          <div className="px-2 py-0.5 rounded bg-emerald-500/20">
                            <span className="text-emerald-500 text-xs">{student.status}</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="space-y-8 order-1 lg:order-2">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
              <BarChart3 className="h-4 w-4 text-blue-500" />
              <span className="text-sm text-white/80 font-medium">
                Para a Gestão
              </span>
            </div>

            {/* Headline */}
            <div className="space-y-6">
              <h2 className="text-4xl lg:text-5xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
                  Controle Total em{' '}
                </span>
                <span className="bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent">
                  Tempo Real
                </span>
              </h2>

              <p className="text-xl text-white/60 leading-relaxed">
                Fim das chamadas manuais. Relatórios de frequência automáticos, 
                precisos e disponíveis 24/7.
              </p>
            </div>

            {/* Benefits */}
            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                  <BarChart3 className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">
                    Relatórios Automáticos
                  </h3>
                  <p className="text-sm text-white/60">
                    Gere relatórios de presença por turma, período ou aluno em segundos
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Users className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">
                    Gestão Completa
                  </h3>
                  <p className="text-sm text-white/60">
                    Controle total sobre alunos, turmas, horários e responsáveis
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <FileText className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">
                    Conformidade Total
                  </h3>
                  <p className="text-sm text-white/60">
                    Atende todas as exigências da LGPD e regulamentações educacionais
                  </p>
                </div>
              </div>
            </div>

            {/* CTA */}
            <Button 
              size="lg"
              className="bg-white hover:bg-white/90 text-slate-900 shadow-lg"
            >
              Ver Demonstração do Dashboard
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
