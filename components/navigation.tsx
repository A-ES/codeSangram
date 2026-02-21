"use client"

import { useAuth } from '@/context/AuthContext'
import { useLocale } from '@/context/LocaleContext'
import { AuthModal } from '@/components/auth/AuthModal'
import { Button } from '@/components/ui/button'
import { ChevronDown } from 'lucide-react'
import { useState, useRef, useEffect } from 'react'

export default function Navigation() {
  const { user, logout } = useAuth()
  const { locale, setLocale, t } = useLocale()
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false)
    }
    document.addEventListener('click', handleClickOutside)
    return () => document.removeEventListener('click', handleClickOutside)
  }, [])

  return (
    <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg">
            🍓
          </div>
          <a href="/" className="text-foreground font-semibold hover:opacity-80 transition">
            {t('nav.brand')} <span className="text-primary">{t('nav.brandAi')}</span>
          </a>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {user && (
            <a href="/dashboard" className="text-foreground font-medium hover:text-primary transition">
              {t('nav.dashboard')}
            </a>
          )}

          <a href="/schemes" className="text-muted-foreground hover:text-foreground transition">
            {t('nav.schemes')}
          </a>
          <a href="/incubators" className="text-muted-foreground hover:text-foreground transition">
            {t('nav.incubators')}
          </a>
          <a href="/ai-mentor" className="text-muted-foreground hover:text-foreground transition">
            {t('nav.aiMentor')}
          </a>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangOpen((o) => !o)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-border bg-background/50 text-sm text-muted-foreground hover:text-foreground transition"
            >
              {locale === 'hi' ? 'हिंदी' : locale === 'kn' ? 'ಕನ್ನಡ' : 'English'}
              <ChevronDown className="w-4 h-4" />
            </button>
            {langOpen && (
              <div className="absolute right-0 top-full mt-1 py-1 rounded-lg border border-border bg-background shadow-lg min-w-[120px]">
                <button
                  type="button"
                  onClick={() => { setLocale('en'); setLangOpen(false); }}
                  className={`w-full text-left px-4 py-2 text-sm ${locale === 'en' ? 'bg-primary/10 text-primary font-medium' : 'text-foreground hover:bg-muted'}`}
                >
                  English
                </button>
                <button
                  type="button"
                  onClick={() => { setLocale('hi'); setLangOpen(false); }}
                  className={`w-full text-left px-4 py-2 text-sm ${locale === 'hi' ? 'bg-primary/10 text-primary font-medium' : 'text-foreground hover:bg-muted'}`}
                >
                  हिंदी
                </button>
                <button
                  type="button"
                  onClick={() => { setLocale('kn'); setLangOpen(false); }}
                  className={`w-full text-left px-4 py-2 text-sm ${locale === 'kn' ? 'bg-primary/10 text-primary font-medium' : 'text-foreground hover:bg-muted'}`}
                >
                  ಕನ್ನಡ
                </button>
              </div>
            )}
          </div>

          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:inline-block">
                {user.email}
              </span>
              <Button onClick={logout} variant="ghost" size="sm">
                {t('nav.logOut')}
              </Button>
            </div>
          ) : (
            <AuthModal />
          )}
        </div>
      </div>
    </nav>
  )
}
