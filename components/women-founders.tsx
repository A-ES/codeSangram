"use client";

import { useLocale } from "@/context/LocaleContext";

export default function WomenFounders() {
    const { t } = useLocale();

    const stats = [
        { value: t("womenFounders.stat1Value"), label: t("womenFounders.stat1Label"), accent: true },
        { value: t("womenFounders.stat2Value"), label: t("womenFounders.stat2Label"), accent: false },
        { value: t("womenFounders.stat3Value"), label: t("womenFounders.stat3Label"), accent: false },
        { value: t("womenFounders.stat4Value"), label: t("womenFounders.stat4Label"), accent: false },
    ];

    return (
        <section className="relative py-24 px-6 overflow-hidden">
            {/* Gradient background */}
            <div className="absolute inset-0 bg-gradient-to-br from-pink-500/5 via-background to-violet-500/5 -z-10" />
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-3xl -z-10" />
            <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-violet-500/5 rounded-full blur-3xl -z-10" />

            <div className="max-w-6xl mx-auto">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 mb-6 px-4 py-2 rounded-full border border-pink-500/30 bg-pink-500/10 text-sm text-pink-400 font-medium">
                        {t("womenFounders.sectionBadge")}
                    </div>

                    <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4 leading-tight">
                        {t("womenFounders.heading")}{" "}
                        <span className="bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent">
                            {t("womenFounders.headingHighlight")}
                        </span>
                    </h2>

                    <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                        {t("womenFounders.subtitle")}
                    </p>
                </div>

                {/* Stats Strip */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
                    {stats.map((stat, i) => (
                        <div
                            key={i}
                            className={`relative rounded-2xl p-6 text-center border backdrop-blur-sm transition-transform hover:-translate-y-1 ${stat.accent
                                ? "bg-gradient-to-br from-pink-500/20 to-violet-500/10 border-pink-500/30"
                                : "bg-secondary/30 border-border/50"
                                }`}
                        >
                            <div
                                className={`text-3xl md:text-4xl font-bold mb-2 ${stat.accent
                                    ? "bg-gradient-to-r from-pink-500 to-violet-500 bg-clip-text text-transparent"
                                    : "text-primary"
                                    }`}
                            >
                                {stat.value}
                            </div>
                            <div className="text-xs text-muted-foreground leading-snug">{stat.label}</div>
                        </div>
                    ))}
                </div>

                {/* Empowerment line */}
                <div className="text-center">
                    <p className="text-xl md:text-2xl font-semibold bg-gradient-to-r from-pink-400 via-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
                        {t("womenFounders.empowerLine")}
                    </p>
                </div>
            </div>
        </section>
    );
}
