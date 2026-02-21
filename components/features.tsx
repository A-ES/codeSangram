"use client";

import { useLocale } from "@/context/LocaleContext";

export default function Features() {
  const { t } = useLocale();

  const features = [
    {
      title: t("features.mentorTitle"),
      description: t("features.mentorDesc"),
      tags: [t("features.mentorTag1"), t("features.mentorTag2"), t("features.mentorTag3")],
      cta: t("features.mentorCta")
    },
    {
      title: t("features.assessmentTitle"),
      description: t("features.assessmentDesc"),
      tags: [t("features.assessmentTag1"), t("features.assessmentTag2"), t("features.assessmentTag3")],
      cta: t("features.assessmentCta")
    },
    {
      title: t("features.pathwayTitle"),
      description: t("features.pathwayDesc"),
      tags: [t("features.pathwayTag1"), t("features.pathwayTag2"), t("features.pathwayTag3")],
      cta: t("features.pathwayCta")
    },
    {
      title: t("features.schemesTitle"),
      description: t("features.schemesDesc"),
      tags: [t("features.schemesTag1"), t("features.schemesTag2"), t("features.schemesTag3")],
      cta: t("features.schemesCta")
    },
    {
      title: t("features.incubatorTitle"),
      description: t("features.incubatorDesc"),
      tags: [t("features.incubatorTag1"), t("features.incubatorTag2"), t("features.incubatorTag3")],
      cta: t("features.incubatorCta")
    },
    {
      title: t("features.launchTitle"),
      description: t("features.launchDesc"),
      cta: t("features.launchCta"),
      highlighted: true
    }
  ]

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("features.heading")} <span className="text-primary">{t("features.headingHighlight")}</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            {t("features.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`rounded-xl p-8 border transition-all duration-300 hover:border-primary/50 ${feature.highlighted
                  ? 'md:col-span-3 bg-gradient-to-br from-primary/5 to-primary/2 border-primary/20'
                  : 'bg-secondary/30 border-border/50'
                }`}
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-foreground">{feature.title}</h3>
              </div>

              {feature.description && (
                <p className="text-muted-foreground text-sm mb-6 leading-relaxed">
                  {feature.description}
                </p>
              )}

              {feature.tags && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {feature.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="text-xs px-3 py-1 bg-primary/10 text-primary rounded-full border border-primary/30"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <button
                className={`text-sm font-semibold transition ${feature.highlighted
                    ? 'bg-primary text-primary-foreground px-6 py-2 rounded-lg hover:opacity-90'
                    : 'text-primary hover:gap-2 flex items-center gap-1'
                  }`}
              >
                {feature.cta}
                {!feature.highlighted && ' →'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
