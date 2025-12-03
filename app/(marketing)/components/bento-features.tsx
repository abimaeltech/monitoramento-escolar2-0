'use client'

import { Zap, Bell, Monitor, Lock, BarChart3, Users } from 'lucide-react'

const features = [
  {
    icon: Zap,
    title: 'Reconhecimento Facial',
    description: 'Tecnologia AWS Rekognition. Identificação em 0.3 segundos, mesmo em movimento.',
    gradient: 'from-yellow-500 to-orange-500',
    size: 'lg:col-span-2 lg:row-span-2',
  },
  {
    icon: Bell,
    title: 'Notificações Smart',
    description: 'O pai recebe um "Bom dia" no WhatsApp assim que o filho entra na escola.',
    gradient: 'from-emerald-500 to-teal-500',
    size: 'lg:col-span-1',
  },
  {
    icon: Monitor,
    title: 'Integração Hardware',
    description: 'Funciona em Tablets, Webcams ou Catracas iDFace.',
    gradient: 'from-blue-500 to-indigo-500',
    size: 'lg:col-span-1',
  },
  {
    icon: Lock,
    title: 'Segurança de Dados',
    description: 'Criptografia de ponta a ponta e conformidade com a LGPD.',
    gradient: 'from-purple-500 to-pink-500',
    size: 'lg:col-span-1 lg:row-span-2',
  },
  {
    icon: BarChart3,
    title: 'Dashboard Inteligente',
    description: 'Relatórios de presença em tempo real com gráficos e analytics.',
    gradient: 'from-cyan-500 to-blue-500',
    size: 'lg:col-span-1',
  },
  {
    icon: Users,
    title: 'Gestão Completa',
    description: 'Controle total de alunos, responsáveis e horários de entrada/saída.',
    gradient: 'from-rose-500 to-red-500',
    size: 'lg:col-span-2',
  },
]

export function BentoFeatures() {
  return (
    <section id="funcionalidades" className="relative py-24 lg:py-32 bg-slate-950">
      <div className="container mx-auto px-4 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
            <span className="text-sm text-emerald-500 font-medium">O Cérebro do Sistema</span>
          </div>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-white/60 bg-clip-text text-transparent">
              Funcionalidades Que Transformam a{' '}
            </span>
            <span className="bg-gradient-to-r from-emerald-400 to-emerald-600 bg-clip-text text-transparent">
              Segurança Escolar
            </span>
          </h2>
          <p className="text-xl text-white/60">
            Tecnologia de ponta para garantir tranquilidade para pais e eficiência para gestores
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <div
                key={index}
                className={`
                  group relative overflow-hidden rounded-3xl
                  bg-gradient-to-br from-white/5 to-white/[0.02]
                  border border-white/10
                  p-8
                  hover:border-white/20
                  transition-all duration-500
                  ${feature.size}
                `}
              >
                {/* Gradient Glow Effect */}
                <div className={`
                  absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500
                  bg-gradient-to-br ${feature.gradient}
                  blur-3xl
                `} />

                {/* Content */}
                <div className="relative space-y-4">
                  {/* Icon */}
                  <div className={`
                    inline-flex p-3 rounded-2xl
                    bg-gradient-to-br ${feature.gradient}
                    shadow-lg
                  `}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-white">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-white/60 leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* Decorative Elements */}
                <div className="absolute -bottom-8 -right-8 w-32 h-32 bg-white/5 rounded-full blur-2xl" />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
