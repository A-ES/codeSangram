"use client";

import { useLocale } from "@/context/LocaleContext";

export default function CTA() {
  const { t } = useLocale();

  return (
    <section className="py-20 px-6 bg-gradient-to-b from-secondary/30 to-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-pink-500/5 rounded-full blur-3xl -z-10" />
      <div className="absolute top-0 right-0 w-72 h-72 bg-violet-500/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 bg-pink-500/10 border border-pink-500/30 rounded-full text-sm text-pink-400 font-medium">
          {t("cta.badge")}
        </div>

        <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-pink-400 via-fuchsia-400 to-violet-400 bg-clip-text text-transparent">
            {t("cta.title")}
          </span>
        </h2>

        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          {t("cta.subtitle")}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-gradient-to-r from-pink-500 to-violet-500 text-white px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition shadow-lg shadow-pink-500/20">
            {t("cta.btnPrimary")}
          </button>
          <button className="border border-pink-500/50 text-pink-400 px-8 py-3 rounded-lg font-semibold hover:bg-pink-500/10 transition">
            {t("cta.btnSecondary")}
          </button>
        </div>
      </div>
    </section>
  )
}
