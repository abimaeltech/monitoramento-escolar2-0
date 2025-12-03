'use client'

import Link from 'next/link'
import { Shield, Mail, Phone, MapPin, CheckCircle } from 'lucide-react'

export function Footer() {
  return (
    <footer className="relative bg-slate-950 border-t border-white/10">
      <div className="container mx-auto px-4 py-16 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="relative">
                <div className="absolute inset-0 bg-emerald-500/20 blur-xl" />
                <Shield className="relative h-8 w-8 text-emerald-500" />
              </div>
              <span className="text-xl font-bold text-white">
                SafeSchool AI
              </span>
            </Link>
            <p className="text-sm text-white/60">
              Segurança escolar com tecnologia de ponta. 
              Tranquilidade para pais e eficiência para gestores.
            </p>
            <div className="flex items-center gap-2">
              <div className="px-3 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20">
                <p className="text-emerald-500 text-xs font-medium">AWS Partner</p>
              </div>
              <div className="px-3 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <p className="text-blue-500 text-xs font-medium">LGPD Compliant</p>
              </div>
            </div>
          </div>

          {/* Produto */}
          <div>
            <h3 className="text-white font-semibold mb-4">Produto</h3>
            <ul className="space-y-2">
              <li>
                <Link href="#funcionalidades" className="text-white/60 hover:text-white text-sm transition-colors">
                  Funcionalidades
                </Link>
              </li>
              <li>
                <Link href="#para-escolas" className="text-white/60 hover:text-white text-sm transition-colors">
                  Para Escolas
                </Link>
              </li>
              <li>
                <Link href="#para-pais" className="text-white/60 hover:text-white text-sm transition-colors">
                  Para Pais
                </Link>
              </li>
              <li>
                <Link href="#seguranca" className="text-white/60 hover:text-white text-sm transition-colors">
                  Segurança
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="text-white/60 hover:text-white text-sm transition-colors">
                  Preços
                </Link>
              </li>
            </ul>
          </div>

          {/* Empresa */}
          <div>
            <h3 className="text-white font-semibold mb-4">Empresa</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-white/60 hover:text-white text-sm transition-colors">
                  Sobre Nós
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-white/60 hover:text-white text-sm transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/cases" className="text-white/60 hover:text-white text-sm transition-colors">
                  Cases de Sucesso
                </Link>
              </li>
              <li>
                <Link href="/careers" className="text-white/60 hover:text-white text-sm transition-colors">
                  Carreiras
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-white/60 hover:text-white text-sm transition-colors">
                  Contato
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contato</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 text-white/40 mt-0.5 flex-shrink-0" />
                <a href="mailto:contato@safeschool.ai" className="text-white/60 hover:text-white text-sm transition-colors">
                  contato@safeschool.ai
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 text-white/40 mt-0.5 flex-shrink-0" />
                <a href="tel:+5511999999999" className="text-white/60 hover:text-white text-sm transition-colors">
                  (11) 99999-9999
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 text-white/40 mt-0.5 flex-shrink-0" />
                <span className="text-white/60 text-sm">
                  São Paulo, SP - Brasil
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-sm text-white/40">
              © 2024 SafeSchool AI. Todos os direitos reservados.
            </p>
            <div className="flex items-center gap-6">
              <Link href="/privacy" className="text-sm text-white/40 hover:text-white transition-colors">
                Privacidade
              </Link>
              <Link href="/terms" className="text-sm text-white/40 hover:text-white transition-colors">
                Termos de Uso
              </Link>
              <Link href="/lgpd" className="text-sm text-white/40 hover:text-white transition-colors">
                LGPD
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
