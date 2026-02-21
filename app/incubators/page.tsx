"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Building2, ShieldCheck, MapPin, Users, Target, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";
import { incubatorsData } from "@/lib/incubators-data";
import { useLocale } from "@/context/LocaleContext";

const INCUBATOR_STYLES: Record<string, { icon: typeof Building2; color: string; bg: string }> = {
  "T-Hub Hyderabad": { icon: Building2, color: "text-blue-500", bg: "bg-blue-500/10" },
  "NASSCOM 10,000 Startups": { icon: Users, color: "text-purple-500", bg: "bg-purple-500/10" },
  "CIBA Goa": { icon: Target, color: "text-emerald-500", bg: "bg-emerald-500/10" },
  "Villgro": { icon: Rocket, color: "text-amber-500", bg: "bg-amber-500/10" },
  "SINE IIT Bombay": { icon: Building2, color: "text-indigo-500", bg: "bg-indigo-500/10" },
  "Venture Center (NCL Pune)": { icon: Target, color: "text-rose-500", bg: "bg-rose-500/10" },
};

type IncubatorWithScore = (typeof incubatorsData)[number] & { relevanceScore?: number; matchReason?: string };

function getUserProfile(): { startupName?: string; problem?: string; solution?: string; targetMarket?: string; revenueModel?: string } | null {
  if (typeof window === "undefined") return null;
  try {
    const ideasStr = localStorage.getItem("shelaunch_saved_ideas");
    const activeId = localStorage.getItem("shelaunch_active_idea_id");
    if (!ideasStr) return null;
    const ideas = JSON.parse(ideasStr) as Array<{
      id: string;
      startupData: { startupName?: string; problem?: string; solution?: string; targetMarket?: string; revenueModel?: string };
    }>;
    const idea = activeId ? ideas.find((i) => i.id === activeId) : ideas[0];
    return idea?.startupData ?? null;
  } catch {
    return null;
  }
}

const containerVariants = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.1 } },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95, y: 20 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

const TrustScoreRing = ({ score }: { score: number }) => {
  const radius = 24;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const colorClass = score >= 95 ? "text-emerald-500" : score >= 90 ? "text-amber-500" : "text-rose-500";
  return (
    <div className="relative flex items-center justify-center w-16 h-16">
      <svg className="transform -rotate-90 w-16 h-16">
        <circle cx="32" cy="32" r={radius} stroke="currentColor" strokeWidth="4" fill="transparent" className="text-border" />
        <circle
          cx="32"
          cy="32"
          r={radius}
          stroke="currentColor"
          strokeWidth="4"
          fill="transparent"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className={`${colorClass} transition-all duration-1000 ease-out`}
        />
      </svg>
      <div className="absolute flex flex-col items-center justify-center">
        <span className={`text-sm font-bold ${colorClass}`}>{score}</span>
      </div>
    </div>
  );
};

export default function IncubatorsPage() {
  const { t } = useLocale();
  const [incubators, setIncubators] = useState<IncubatorWithScore[]>([]);
  const [loading, setLoading] = useState(true);
  const [matched, setMatched] = useState(false);

  useEffect(() => {
    const profile = getUserProfile();
    if (profile?.startupName || profile?.problem) {
      fetch("/api/match-incubators", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      })
        .then((res) => (res.ok ? res.json() : Promise.reject()))
        .then((data) => {
          setIncubators(data.incubators ?? []);
          setMatched(true);
        })
        .catch(() => setIncubators([...incubatorsData]))
        .finally(() => setLoading(false));
    } else {
      setIncubators([...incubatorsData]);
      setLoading(false);
    }
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen pt-24 pb-16 bg-background flex items-center justify-center">
        <div className="w-10 h-10 border-2 border-primary/30 border-t-primary rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16 bg-background text-foreground">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 max-w-3xl mx-auto flex flex-col items-center">
          <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-primary/10 rounded-full mb-6">
            <Building2 className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {t("incubators.title")}
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground">
            {matched ? t("incubators.subtitleMatched") : t("incubators.subtitleNoProfile")}
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {incubators.map((incubator) => {
            const style = INCUBATOR_STYLES[incubator.name] ?? { icon: Building2, color: "text-primary", bg: "bg-primary/10" };
            const Icon = style.icon;
            return (
              <motion.div
                key={incubator.name}
                variants={itemVariants}
                className="group bg-card border border-border rounded-3xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 relative overflow-hidden flex flex-col h-full"
              >
                <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-20 pointer-events-none transition-transform duration-500 group-hover:scale-150 ${style.bg.replace("/10", "")}`} />

                <div className="relative z-10 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-6">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm ${style.bg}`}>
                      <Icon className={`w-7 h-7 ${style.color}`} />
                    </div>
                    <div className="flex flex-col items-end gap-3">
                      {matched && incubator.relevanceScore != null && (
                        <div className="text-right">
                          <span className="text-2xl font-bold text-primary">{incubator.relevanceScore}</span>
                          <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">{t("incubators.match")}</span>
                        </div>
                      )}
                      <div className="flex flex-col items-end gap-1">
                        <TrustScoreRing score={incubator.trustScore} />
                        <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1">
                          <ShieldCheck className="w-3 h-3 text-emerald-500" /> {t("incubators.trust")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <h3 className="text-2xl font-bold mb-2 leading-snug group-hover:text-primary transition-colors">
                    {t(`incubatorList.${incubator.id}.name`)}
                  </h3>

                  {matched && incubator.matchReason && (
                    <p className="text-sm text-primary/90 mb-4 italic border-l-2 border-primary/30 pl-3">
                      {incubator.matchReason}
                    </p>
                  )}

                  <div className="flex items-center gap-2 mb-6 text-muted-foreground">
                    <MapPin className="w-4 h-4 shrink-0" />
                    <span className="text-sm font-medium">{t(`incubatorList.${incubator.id}.location`)}</span>
                  </div>

                  <div className="space-y-4 mb-8 flex-1">
                    <div className="bg-background/50 p-4 rounded-xl border border-border/50">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">{t("incubators.focusIndustries")}</p>
                      <p className="font-medium text-sm text-foreground">{t(`incubatorList.${incubator.id}.focus`)}</p>
                    </div>
                    <div className="bg-background/50 p-4 rounded-xl border border-border/50">
                      <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">{t("incubators.keyPerks")}</p>
                      <p className="font-medium text-sm text-foreground">{t(`incubatorList.${incubator.id}.perks`)}</p>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 gap-2"
                    onClick={() => window.open(incubator.link, "_blank", "noopener,noreferrer")}
                  >
                    {t("incubators.visitCenter")} <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
}
