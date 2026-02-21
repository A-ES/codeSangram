"use client";

import { motion } from "framer-motion";
import { ExternalLink, Landmark, IndianRupee, Lightbulb, Users, Target, Briefcase } from "lucide-react";
import { Button } from "@/components/ui/button";

const schemes = [
    {
        title: "Startup India Seed Fund Scheme (SISFS)",
        description: "Provides financial assistance to startups for proof of concept, prototype development, product trials, market entry, and commercialization.",
        funding: "Up to ₹50 Lakhs",
        target: "DPIIT-recognized early-stage startups",
        icon: Lightbulb,
        color: "text-amber-500",
        bg: "bg-amber-500/10",
        link: "https://seedfund.startupindia.gov.in/",
    },
    {
        title: "Pradhan Mantri Mudra Yojana (PMMY)",
        description: "Loans up to ₹10 lakh to non-corporate, non-farm small/micro enterprises. Classified into three categories: Shishu, Kishore, and Tarun.",
        funding: "Up to ₹10 Lakhs",
        target: "Micro and small enterprises, traders, vendors",
        icon: IndianRupee,
        color: "text-green-500",
        bg: "bg-green-500/10",
        link: "https://www.mudra.org.in/",
    },
    {
        title: "ASPIRE",
        description: "A Scheme for Promotion of Innovation, Rural Industries and Entrepreneurship. Sets up a network of technology centers and incubation centers.",
        funding: "Varies (Infrastructure & Setup Support)",
        target: "Agro-rural sector enterprises",
        icon: Target,
        color: "text-blue-500",
        bg: "bg-blue-500/10",
        link: "https://aspire.msme.gov.in/",
    },
    {
        title: "CGTMSE",
        description: "Credit Guarantee Fund Trust for Micro and Small Enterprises. Provides collateral-free credit to the micro and small enterprise sector.",
        funding: "Up to ₹200 Lakhs guarantee coverage",
        target: "New and existing Micro and Small Enterprises (MSEs)",
        icon: Briefcase,
        color: "text-purple-500",
        bg: "bg-purple-500/10",
        link: "https://www.cgtmse.in/",
    },
    {
        title: "Stand-Up India Scheme",
        description: "Facilitates bank loans between ₹10 lakh and ₹1 Crore to at least one Scheduled Caste (SC) or Scheduled Tribe (ST) borrower and at least one woman borrower per bank branch.",
        funding: "₹10 Lakhs to ₹1 Crore",
        target: "SC/ST and Women Entrepreneurs",
        icon: Users,
        color: "text-pink-500",
        bg: "bg-pink-500/10",
        link: "https://www.standupmitra.in/",
    },
    {
        title: "Multiplier Grants Scheme (MGS)",
        description: "Encourages collaborative R&D between industry and academics/R&D institutions for development of products and packages.",
        funding: "Up to ₹2 Crores per project",
        target: "IT, Electronics, and related industries collaborating with academic institutions",
        icon: Landmark,
        color: "text-indigo-500",
        bg: "bg-indigo-500/10",
        link: "https://www.meity.gov.in/content/multiplier-grants-scheme",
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
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
};

export default function SchemesPage() {
    return (
        <div className="min-h-screen pt-24 pb-16 bg-background text-foreground">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16 max-w-3xl mx-auto">
                    <div className="inline-flex items-center justify-center p-3 sm:p-4 bg-primary/10 rounded-full mb-6">
                        <Landmark className="w-8 h-8 sm:w-10 sm:h-10 text-primary" />
                    </div>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                        Government Schemes & Grants
                    </h1>
                    <p className="text-lg sm:text-xl text-muted-foreground">
                        Explore financial assistance, incubation support, and collateral-free loans offered by the Government of India to accelerate your startup journey.
                    </p>
                </div>

                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="show"
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
                >
                    {schemes.map((scheme, index) => {
                        const Icon = scheme.icon;
                        return (
                            <motion.div
                                key={index}
                                variants={itemVariants}
                                className="group bg-card border border-border rounded-3xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 relative overflow-hidden flex flex-col h-full"
                            >
                                {/* Decorative background gradient fade */}
                                <div className={`absolute top-0 right-0 w-32 h-32 opacity-20 rounded-bl-full pointer-events-none transition-transform duration-500 group-hover:scale-110 ${scheme.bg}`} />

                                <div className="relative z-10 flex-1 flex flex-col">
                                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-sm ${scheme.bg}`}>
                                        <Icon className={`w-7 h-7 ${scheme.color}`} />
                                    </div>

                                    <h3 className="text-2xl font-bold mb-3 leading-snug group-hover:text-primary transition-colors">
                                        {scheme.title}
                                    </h3>

                                    <p className="text-muted-foreground mb-6 flex-1 text-sm md:text-base leading-relaxed">
                                        {scheme.description}
                                    </p>

                                    <div className="space-y-3 mb-8">
                                        <div className="flex items-start gap-3 bg-background/50 p-3 rounded-xl border border-border/50">
                                            <IndianRupee className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                                            <div>
                                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">Funding Support</p>
                                                <p className="font-medium text-sm text-foreground">{scheme.funding}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start gap-3 bg-background/50 p-3 rounded-xl border border-border/50">
                                            <Target className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                                            <div>
                                                <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-0.5">Target Audience</p>
                                                <p className="font-medium text-sm text-foreground">{scheme.target}</p>
                                            </div>
                                        </div>
                                    </div>

                                    <Button
                                        variant="outline"
                                        className="w-full group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300 gap-2"
                                        onClick={() => window.open(scheme.link, '_blank', 'noopener,noreferrer')}
                                    >
                                        Apply on Official Portal <ExternalLink className="w-4 h-4" />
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
