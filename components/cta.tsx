export default function CTA() {
  return (
    <section className="py-20 px-6 bg-gradient-to-b from-secondary/30 to-background relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="max-w-3xl mx-auto text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-secondary/50 border border-border rounded-full text-sm text-muted-foreground">
          ⭐ Ready to Launch Your Startup?
        </div>

        <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
          Join thousands of women entrepreneurs
        </h2>

        <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
          Leveraging AI to accelerate their startup journey.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-semibold hover:opacity-90 transition">
            Start Free Assessment
          </button>
          <button className="border border-primary text-primary px-8 py-3 rounded-lg font-semibold hover:bg-primary/10 transition">
            Talk to AI Mentor
          </button>
        </div>
      </div>
    </section>
  )
}
