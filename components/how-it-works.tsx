"use client";

import { useLocale } from "@/context/LocaleContext";

export default function HowItWorks() {
  const { t } = useLocale();

  const steps = [
    {
      number: '1',
      title: t("howItWorks.step1Title"),
      description: t("howItWorks.step1Desc")
    },
    {
      number: '2',
      title: t("howItWorks.step2Title"),
      description: t("howItWorks.step2Desc")
    },
    {
      number: '3',
      title: t("howItWorks.step3Title"),
      description: t("howItWorks.step3Desc")
    },
    {
      number: '4',
      title: t("howItWorks.step4Title"),
      description: t("howItWorks.step4Desc")
    }
  ]

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("howItWorks.heading")} <span className="text-primary">{t("howItWorks.headingHighlight")}</span>{t("howItWorks.headingSuffix")}
          </h2>
          <p className="text-lg text-muted-foreground">
            {t("howItWorks.subtitle")}
          </p>
        </div>

        <div className="relative">
          {/* Connection lines */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-primary/20 via-primary/50 to-primary/20" />

          <div className="grid md:grid-cols-4 gap-8 relative z-10">
            {steps.map((step, idx) => (
              <div key={idx} className="text-center">
                {/* Step circle */}
                <div className="relative inline-flex items-center justify-center w-24 h-24 mx-auto mb-6">
                  <div className="absolute inset-0 bg-primary rounded-full opacity-10" />
                  <div className="w-16 h-16 bg-primary border-2 border-primary rounded-full flex items-center justify-center">
                    <span className="text-2xl font-bold text-primary-foreground">{step.number}</span>
                  </div>
                </div>

                <h3 className="text-xl font-bold text-foreground mb-3">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
