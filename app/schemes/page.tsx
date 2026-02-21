"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Landmark, IndianRupee, Lightbulb, Users, Target, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";
import { schemesData } from "@/lib/schemes-data";
import { useLocale } from "@/context/LocaleContext";

const SCHEME_STYLES: Record<string, { icon: typeof Lightbulb; color: string; bg: string }> = {
  "Startup India Seed Fund Scheme (SISFS)": { icon: Lightbulb, color: "text-amber-500", bg: "bg-amber-500/10" },
  "Pradhan Mantri Mudra Yojana (PMMY)": { icon: IndianRupee, color: "text-green-500", bg: "bg-green-500/10" },
  "ASPIRE": { icon: Target, color: "text-blue-500", bg: "bg-blue-500/10" },
  "CGTMSE": { icon: Briefcase, color: "text-purple-500", bg: "bg-purple-500/10" },
  "Stand-Up India Scheme": { icon: Users, color: "text-pink-500", bg: "bg-pink-500/10" },
  "Multiplier Grants Scheme (MGS)": { icon: Landmark, color: "text-indigo-500", bg: "bg-indigo-500/10" },
};

type SchemeWithScore = (typeof schemesData)[number] & { relevanceScore?: number; matchReason?: string };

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
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } },
};

export default function SchemesPage() {
  const { t } = useLocale();
  const [schemes, setSchemes] = useState<SchemeWithScore[]>([]);
  const [loading, setLoading] = useState(true);
  const [matched, setMatched] = useState(false);

  useEffect(() => {
    const profile = getUserProfile();
    if (profile?.startupName || profile?.problem) {
      fetch("/api/match-schemes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(profile),
      })
        .then((res) => (res.ok ? res.json() : Promise.reject()))
        .then((data) => {
          setSchemes(data.schemes ?? []);
          setMatched(true);
        })
        .catch(() => setSchemes([...schemesData]))
        .finally(() => setLoading(false));
    } else {
      setSchemes([...schemesData]);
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
        <div className="text-center mb-16 max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-primary/10 rounded-full mb-6">
            <Landmark className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            {t("schemes.title")}
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground">
            {matched ? t("schemes.subtitleMatched") : t("schemes.subtitleNoProfile")}
          </p>
        </div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {schemes.map((scheme, index) => {
            const style = SCHEME_STYLES[scheme.title] ?? { icon: Lightbulb, color: "text-primary", bg: "bg-primary/10" };
            const Icon = style.icon;
            return (
              <motion.div
                key={scheme.title}
                variants={itemVariants}
                className="group bg-card border border-border rounded-3xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 relative overflow-hidden flex flex-col h-full"
              >
                <div className={`absolute top-0 right-0 w-32 h-32 opacity-20 rounded-bl-full pointer-events-none transition-transform duration-500 group-hover:scale-110 ${style.bg}`} />

                <div className="relative z-10 flex-1 flex flex-col">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm ${style.bg}`}>
                      <Icon className={`w-7 h-7 ${style.color}`} />
                    </div>
                    {matched && scheme.relevanceScore != null && (
                      <div className="text-right">
                        <span className="text-2xl font-bold text-primary">{scheme.relevanceScore}</span>
                        <span className="block text-[10px] uppercase tracking-wider text-muted-foreground">{t("schemes.match")}</span>
                      </div>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold mb-3 leading-snug group-hover:text-primary transition-colors">
                    {t(`schemeList.${scheme.id}.title`)}
                  </h3>

                  {matched && scheme.matchReason && (
                    <p className="text-sm text-primary/90 mb-3 italic border-l-2 border-primary/30 pl-3">
                      {scheme.matchReason}
                    </p>
                  )}

                  <p className="text-muted-foreground mb-6 flex-1 text-sm md:text-base leading-relaxed">
                    {t(`schemeList.${scheme.id}.desc`)}
                  </p>

                  <div className="space-y-3 mb-8">
                    <div className="flex items-start gap-3 bg-background/50 p-3 rounded-xl border border-border/50">
                      <IndianRupee className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">{t("schemes.fundingSupport")}</p>
                        <p className="font-medium text-sm text-foreground">{t(`schemeList.${scheme.id}.funding`)}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3 bg-background/50 p-3 rounded-xl border border-border/50">
                      <Target className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">{t("schemes.targetAudience")}</p>
                        <p className="font-medium text-sm text-foreground">{t(`schemeList.${scheme.id}.target`)}</p>
                      </div>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 gap-2"
                    onClick={() => window.open(scheme.link, "_blank", "noopener,noreferrer")}
                  >
                    {t("schemes.applyPortal")} <ExternalLink className="w-4 h-4" />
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
