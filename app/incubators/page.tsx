"use client";

import { motion } from "framer-motion";
import { ExternalLink, Building2, ShieldCheck, MapPin, Users, Target, Rocket } from "lucide-react";
import { Button } from "@/components/ui/button";

const incubators = [
    {
        name: "T-Hub Hyderabad",
        location: "Hyderabad, Telangana",
        focus: "Technology, Innovation, Hardware",
        perks: "State-of-the-art facility, Corporate partnerships, Global market access",
        trustScore: 98,
        icon: Building2,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
        link: "https://t-hub.co/",
    },
    {
        name: "NASSCOM 10,000 Startups",
        location: "Multiple Cities",
        focus: "IT, Software, Deep Tech",
        perks: "Mentorship, Investor connect, Enterprise connect",
        trustScore: 95,
        icon: Users,
        color: "text-purple-500",
        bg: "bg-purple-500/10",
        link: "https://10000startups.com/",
    },
    {
        name: "CIBA Goa",
        location: "Verna & Assagao, Goa",
        focus: "IT, Clean Tech, Food Tech",
        perks: "Seed funding, Workspaces, Industry mentoring",
        trustScore: 92,
        icon: Target,
        color: "text-emerald-500",
        bg: "bg-emerald-500/10",
        link: "https://ciba.org.in/",
    },
    {
        name: "Villgro",
        location: "Chennai (Pan-India presence)",
        focus: "Social Enterprise, Healthcare, Agri-tech",
        perks: "Social impact focus, Mentorship, Seed funding",
        trustScore: 96,
        icon: Rocket,
        color: "text-amber-500",
        bg: "bg-amber-500/10",
        link: "https://villgro.org/",
    },
    {
        name: "SINE IIT Bombay",
        location: "Mumbai, Maharashtra",
        focus: "Deep Tech, Medtech, Cleantech",
        perks: "Technical infrastructure, IIT network, Early stage funding",
        trustScore: 99,
        icon: Building2,
        color: "text-indigo-500",
        bg: "bg-indigo-500/10",
        link: "https://sineiitb.org/",
    },
    {
        name: "Venture Center (NCL Pune)",
        location: "Pune, Maharashtra",
        focus: "Chemicals, Materials, Bio-sciences",
        perks: "Specialized labs, Analytical facilities, Grant facilitation",
        trustScore: 97,
        icon: Target,
        color: "text-rose-500",
        bg: "bg-rose-500/10",
        link: "https://www.venturecenter.co.in/",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const itemVariants = {
    hidden: { opacity: 0, scale: 0.95, y: 20 },
    show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

// SVG Circular Progress for Trust Score
const TrustScoreRing = ({ score }: { score: number }) => {
    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const strokeDashoffset = circumference - (score / 100) * circumference;

    // Determine color based on score
    const colorClass = score >= 95 ? "text-emerald-500" : score >= 90 ? "text-amber-500" : "text-rose-500";

    return (
        <div className="relative flex items-center justify-center w-16 h-16">
            <svg className="transform -rotate-90 w-16 h-16">
                <circle
                    cx="32"
                    cy="32"
                    r={radius}
                    stroke="currentColor"
                    strokeWidth="4"
                    fill="transparent"
                    className="text-border"
                />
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
    return (
        <div className="min-h-screen pt-24 pb-16 bg-background text-foreground">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16 max-w-3xl mx-auto flex flex-col items-center">
                    <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-primary/10 rounded-full mb-6">
                        <Building2 className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                        Top Incubators & Covers
                    </h1>
                    <p className="text-lg sm:text-xl text-muted-foreground">
                        Find verified workspaces, invaluable mentorship, and vital early-stage funding. We've assessed the top hubs across India with our proprietary Trust Score system.
                    </p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {incubators.map((incubator, index) => {
                        const Icon = incubator.icon;
                        return (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="group bg-card border border-border rounded-3xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 relative overflow-hidden flex flex-col h-full"
                            >
                                {/* Subtle Background Accents */}
                                <div className={`absolute -top-12 -right-12 w-32 h-32 rounded-full blur-3xl opacity-20 pointer-events-none transition-transform duration-500 group-hover:scale-150 ${incubator.bg.replace('/10', '')}`} />

                                <div className="relative z-10 flex-1 flex flex-col">
                                    <div className="flex justify-between items-start mb-6">
                                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-sm ${incubator.bg}`}>
                                            <Icon className={`w-7 h-7 ${incubator.color}`} />
                                        </div>
                                        {/* Trust Score Visualizer */}
                                        <div className="flex flex-col items-end gap-1">
                                            <TrustScoreRing score={incubator.trustScore} />
                                            <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground flex items-center gap-1">
                                                <ShieldCheck className="w-3 h-3 text-emerald-500" /> Trust Score
                                            </span>
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold mb-2 leading-snug group-hover:text-primary transition-colors">
                                        {incubator.name}
                                    </h3>

                                    <div className="flex items-center gap-2 mb-6 text-muted-foreground">
                                        <MapPin className="w-4 h-4 shrink-0" />
                                        <span className="text-sm font-medium">{incubator.location}</span>
                                    </div>

                                    <div className="space-y-4 mb-8 flex-1">
                                        <div className="bg-background/50 p-4 rounded-xl border border-border/50">
                                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Focus Industries</p>
                                            <p className="font-medium text-sm text-foreground">{incubator.focus}</p>
                                        </div>
                                        <div className="bg-background/50 p-4 rounded-xl border border-border/50">
                                            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1">Key Perks</p>
                                            <p className="font-medium text-sm text-foreground">{incubator.perks}</p>
                                        </div>
                                    </div>

                                    <Button
                                        variant="outline"
                                        className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 gap-2"
                                        onClick={() => window.open(incubator.link, '_blank', 'noopener,noreferrer')}
                                    >
                                        Visit Official Center <ExternalLink className="w-4 h-4" />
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
