export default function Features() {
  const features = [
    {
      title: 'AI Mentor',
      description: 'Conversational AI mentor powered by advanced models. Get pitch analysis, business model validation, and strategic guidance.',
      tags: ['Pitch Analysis', 'PDF Upload', 'Strategic AI'],
      cta: 'Start Mentoring'
    },
    {
      title: 'Readiness Assessment',
      description: 'AI-powered startup maturity scoring. Get your 0-100 readiness score with actionable 30-60 day roadmap.',
      tags: ['0-100 Score', 'AI Scoring', 'Roadmap'],
      cta: 'Assess Now'
    },
    {
      title: 'Funding Pathway Advisor',
      description: 'RAG-powered funding strategy generation. Get sequenced grant → incubator → angel → VC roadmap.',
      tags: ['RAG Architecture', 'Funding Roadmap', 'Timeline'],
      cta: 'Plan Funding'
    },
    {
      title: 'Govt Scheme Aggregator',
      description: '12+ curated, verified government schemes for women entrepreneurs. Filter by sector, stage, and funding type.',
      tags: ['12+ Schemes', 'Verified Data', 'Smart Filter'],
      cta: 'Explore Schemes'
    },
    {
      title: 'Incubator Aggregator',
      description: 'AI-powered incubator matching. Discover 12+ top incubators with match scores, equity details, and application guidance.',
      tags: ['AI Matching', '12+ Incubators', 'Match Score'],
      cta: 'Find Incubators'
    },
    {
      title: 'Ready to Launch?',
      description: 'Start your comprehensive startup assessment and get your personalized growth plan.',
      cta: 'Begin Assessment',
      highlighted: true
    }
  ]

  return (
    <section className="py-20 px-6 bg-background">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Everything You Need to <span className="text-primary">Launch & Grow</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            One unified AI platform replacing five different portals, advisors, and directories.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className={`rounded-xl p-8 border transition-all duration-300 hover:border-primary/50 ${
                feature.highlighted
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
                className={`text-sm font-semibold transition ${
                  feature.highlighted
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
