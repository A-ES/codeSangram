"use client";

import { useLocale } from "@/context/LocaleContext";

export default function SDGGoals() {
  const { t } = useLocale();

  const goals = [
    {
      number: '5',
      title: t("sdgGoals.goal5Title"),
      description: t("sdgGoals.goal5Desc")
    },
    {
      number: '8',
      title: t("sdgGoals.goal8Title"),
      description: t("sdgGoals.goal8Desc")
    },
    {
      number: '9',
      title: t("sdgGoals.goal9Title"),
      description: t("sdgGoals.goal9Desc")
    },
    {
      number: '10',
      title: t("sdgGoals.goal10Title"),
      description: t("sdgGoals.goal10Desc")
    }
  ]

  return (
    <section className="py-20 px-6 bg-secondary/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {t("sdgGoals.heading")} <span className="text-accent">{t("sdgGoals.headingHighlight")}</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            {t("sdgGoals.subtitle")}
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6">
          {goals.map((goal, idx) => (
            <div
              key={idx}
              className="bg-background/50 backdrop-blur-sm border border-border/50 rounded-xl p-8 text-center hover:border-accent/50 transition-colors"
            >
              <div className="w-20 h-20 bg-gradient-to-br from-accent/20 to-accent/10 rounded-xl flex items-center justify-center mx-auto mb-4">
                <span className="text-3xl font-bold text-accent">SDG {goal.number}</span>
              </div>
              <h3 className="text-lg font-bold text-foreground mb-3">{goal.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{goal.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
