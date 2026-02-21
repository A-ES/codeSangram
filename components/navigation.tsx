"use client"

import { useAuth } from '@/context/AuthContext'
import { AuthModal } from '@/components/auth/AuthModal'
import { Button } from '@/components/ui/button'

export default function Navigation() {
  const { user, logout } = useAuth()

  return (
    <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center text-lg">
            🍓
          </div>
          <a href="/" className="text-foreground font-semibold hover:opacity-80 transition">
            SheLaunch <span className="text-primary">AI</span>
          </a>
        </div>

        <div className="hidden md:flex items-center gap-8">
          {user && (
            <a href="/dashboard" className="text-foreground font-medium hover:text-primary transition">
              Dashboard
            </a>
          )}

          <a href="/schemes" className="text-muted-foreground hover:text-foreground transition">
            Schemes
          </a>
          <a href="/incubators" className="text-muted-foreground hover:text-foreground transition">
            Incubators
          </a>
          <a href="/ai-mentor" className="text-muted-foreground hover:text-foreground transition">
            AI Mentor
          </a>
        </div>

        <div>
          {user ? (
            <div className="flex items-center gap-4">
              <span className="text-sm text-muted-foreground hidden sm:inline-block">
                {user.email}
              </span>
              <Button onClick={logout} variant="ghost" size="sm">
                Log Out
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
