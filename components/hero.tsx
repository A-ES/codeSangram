"use client";

import { useAuth } from "@/context/AuthContext";
import { AuthModal } from "@/components/auth/AuthModal";
import { useRouter } from "next/navigation";

export default function Hero() {
  const { user } = useAuth();
  const router = useRouter();

  return (
    <section className="pt-32 pb-20 px-6 bg-gradient-to-b from-background via-background to-secondary/20 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-secondary/50 border border-border rounded-full text-sm text-muted-foreground">
          Powered by AI · Built for Founders
        </div>

        <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 leading-tight">
          Your AI-Powered <span className="text-primary">Startup Growth</span> Advisor
        </h1>

        <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto leading-relaxed">
          Transform fragmented startup ecosystems into intelligent growth pathways. Get personalized readiness scores, funding roadmaps, scheme discovery, and AI mentorship — all in one place.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 items-center">
          {user ? (
            <button
              onClick={() => router.push('/assessment')}
              className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition"
            >
              Start Readiness Assessment
            </button>
          ) : (
            <AuthModal customButton={
              <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition">
                Start Readiness Assessment
              </button>
            } />
          )}

          {user ? (
            <button
              onClick={() => router.push('/ai-mentor')}
              className="border border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/10 transition inline-block"
            >
              Try AI Mentor
            </button>
          ) : (
            <AuthModal customButton={
              <button className="border border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/10 transition inline-block">
                Try AI Mentor
              </button>
            } />
          )}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-2xl font-bold text-primary mb-2">12+</div>
            <div className="text-sm text-muted-foreground">Govt Schemes</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary mb-2">12+</div>
            <div className="text-sm text-muted-foreground">Incubators</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary mb-2">5</div>
            <div className="text-sm text-muted-foreground">AI Modules</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-primary mb-2">SDG</div>
            <div className="text-sm text-muted-foreground">Aligned</div>
          </div>
        </div>

        {/* Mock Dashboard */}
        <div className="mt-16 relative mx-auto max-w-2xl">
          <div className="bg-secondary/30 border border-border rounded-xl p-6 backdrop-blur-sm">
            <div className="flex gap-2 mb-4">
              <div className="w-3 h-3 rounded-full bg-primary" />
              <div className="w-3 h-3 rounded-full bg-muted" />
              <div className="w-3 h-3 rounded-full bg-muted" />
            </div>
            <div className="text-left">
              <div className="text-sm text-muted-foreground mb-4">Startup Readiness Score</div>
              <div className="flex items-baseline gap-2 mb-4">
                <span className="text-4xl font-bold text-primary">78</span>
                <span className="text-muted-foreground">/100</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2 mb-6">
                <div className="bg-primary h-2 rounded-full" style={{ width: '78%' }} />
              </div>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Stage</div>
                  <div className="text-sm font-semibold text-foreground">MVP</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Target</div>
                  <div className="text-sm font-semibold text-foreground">₹20L</div>
                </div>
                <div>
                  <div className="text-xs text-muted-foreground mb-1">Sector</div>
                  <div className="text-sm font-semibold text-foreground">FinTech</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
