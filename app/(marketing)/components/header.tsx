'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Shield, Menu, X } from 'lucide-react'

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <nav className="container mx-auto flex items-center justify-between px-4 py-4 lg:px-8">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative">
            <div className="absolute inset-0 bg-emerald-500/20 blur-xl group-hover:bg-emerald-500/30 transition-all" />
            <Shield className="relative h-8 w-8 text-emerald-500" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-white to-white/80 bg-clip-text text-transparent">
            SafeSchool AI
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          <Link 
            href="#funcionalidades" 
            className="text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            Funcionalidades
          </Link>
          <Link 
            href="#para-escolas" 
            className="text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            Para Escolas
          </Link>
          <Link 
            href="#para-pais" 
            className="text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            Para Pais
          </Link>
          <Link 
            href="#seguranca" 
            className="text-sm font-medium text-white/70 hover:text-white transition-colors"
          >
            Segurança
          </Link>
        </div>

        {/* CTA Buttons */}
        <div className="hidden lg:flex items-center gap-3">
          <Button 
            variant="ghost" 
            className="text-white/70 hover:text-white hover:bg-white/5"
            asChild
          >
            <Link href="#contato">
              Agendar Demonstração
            </Link>
          </Button>
          <Button 
            className="bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white shadow-lg shadow-emerald-500/25"
            asChild
          >
            <Link href="/login">
              Acessar Sistema
            </Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="lg:hidden text-white p-2"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-white/10 bg-slate-950/95 backdrop-blur-xl">
          <div className="container mx-auto px-4 py-6 space-y-4">
            <Link 
              href="#funcionalidades" 
              className="block text-sm font-medium text-white/70 hover:text-white transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Funcionalidades
            </Link>
            <Link 
              href="#para-escolas" 
              className="block text-sm font-medium text-white/70 hover:text-white transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Para Escolas
            </Link>
            <Link 
              href="#para-pais" 
              className="block text-sm font-medium text-white/70 hover:text-white transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Para Pais
            </Link>
            <Link 
              href="#seguranca" 
              className="block text-sm font-medium text-white/70 hover:text-white transition-colors py-2"
              onClick={() => setMobileMenuOpen(false)}
            >
              Segurança
            </Link>
            <div className="pt-4 space-y-3">
              <Button 
                variant="outline" 
                className="w-full border-white/10 text-white hover:bg-white/5"
                asChild
              >
                <Link href="#contato">
                  Agendar Demonstração
                </Link>
              </Button>
              <Button 
                className="w-full bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white"
                asChild
              >
                <Link href="/login">
                  Acessar Sistema
                </Link>
              </Button>
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
