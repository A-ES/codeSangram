"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { AuthModal } from "@/components/auth/AuthModal";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, ArrowRight, Lightbulb, TrendingUp, Calendar, MapPin, Rocket } from "lucide-react";

interface SavedIdea {
    id: string;
    createdAt: string;
    startupData: {
        startupName: string;
        problem: string;
        solution: string;
        targetMarket: string;
        revenueModel: string;
    };
    assessmentResult: {
        score: number;
        summary: string;
        risks: string[];
        suggestions: string[];
    };
    pathwayData: {
        phases: any[];
    } | null;
}

export default function DashboardPage() {
    const { user, loading: authLoading } = useAuth();
    const [savedIdeas, setSavedIdeas] = useState<SavedIdea[]>([]);
    const [isClient, setIsClient] = useState(false);

    useEffect(() => {
        setIsClient(true);
        if (typeof window !== "undefined") {
            const ideasStr = localStorage.getItem("shelaunch_saved_ideas");
            if (ideasStr) {
                try {
                    setSavedIdeas(JSON.parse(ideasStr));
                } catch (e) {
                    console.error("Failed to parse saved ideas");
                }
            }
        }
    }, []);

    const handleSelectIdea = (id: string) => {
        localStorage.setItem("shelaunch_active_idea_id", id);
        window.location.href = "/pathway";
    };

    if (authLoading) {
        return (
            <div className="min-h-screen pt-24 pb-12 flex items-center justify-center bg-background">
                <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="min-h-screen pt-24 pb-12 bg-background flex flex-col items-center justify-center">
                <div className="bg-muted border border-border rounded-2xl p-12 text-center space-y-6 max-w-2xl mx-auto">
                    <div className="text-5xl mb-4 animate-bounce">🔒</div>
                    <h3 className="text-2xl font-bold">Sign in required</h3>
                    <p className="text-muted-foreground text-lg">
                        Please log in to access your Idea Dashboard.
                    </p>
                    <div className="pt-4 flex justify-center">
                        <AuthModal />
                    </div>
                </div>
            </div>
        );
    }

    if (!isClient) return null; // Prevent hydration errors

    return (
        <div className="min-h-screen pt-24 pb-12 bg-background text-foreground">
            <div className="max-w-7xl mx-auto px-6">

                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <h1 className="text-4xl md:text-5xl font-bold mb-4 flex items-center gap-3">
                            <Rocket className="w-10 h-10 text-primary" />
                            Startup Dashboard
                        </h1>
                        <p className="text-xl text-muted-foreground max-w-2xl">
                            Manage your startup ideas, view AI readiness assessments, and track your personalized implementation roadmaps.
                        </p>
                    </div>
                    {savedIdeas.length > 0 && (
                        <Button size="lg" className="w-full md:w-auto gap-2" onClick={() => window.location.href = '/assessment'}>
                            <Plus className="w-5 h-5" /> New Idea
                        </Button>
                    )}
                </div>

                {savedIdeas.length === 0 ? (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="bg-card border-2 border-dashed border-border rounded-3xl p-16 text-center max-w-3xl mx-auto flex flex-col items-center"
                    >
                        <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mb-6">
                            <Lightbulb className="w-10 h-10 text-primary" />
                        </div>
                        <h2 className="text-3xl font-bold mb-4">No ideas saved yet</h2>
                        <p className="text-muted-foreground text-lg mb-8 max-w-lg">
                            Take the AI Readiness Assessment to evaluate your first startup concept, get an instant score, and generate your business roadmap!
                        </p>
                        <Button size="lg" className="gap-2" onClick={() => window.location.href = '/assessment'}>
                            <Plus className="w-5 h-5" /> Start First Assessment
                        </Button>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <AnimatePresence>
                            {savedIdeas.map((idea, index) => {
                                const score = idea.assessmentResult?.score || 0;
                                const isScoreHigh = score >= 80;
                                const isScoreMedium = score >= 50 && score < 80;

                                return (
                                    <motion.div
                                        key={idea.id}
                                        initial={{ opacity: 0, scale: 0.95 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        transition={{ duration: 0.3, delay: index * 0.1 }}
                                        className="group bg-card border border-border rounded-3xl p-8 hover:border-primary/50 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 flex flex-col"
                                    >
                                        <div className="flex justify-between items-start mb-6">
                                            <div className="bg-background/80 rounded-full px-3 py-1 flex items-center gap-2 border border-border backdrop-blur-sm">
                                                <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                                                <span className="text-xs font-medium text-muted-foreground">
                                                    {new Date(idea.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                                                </span>
                                            </div>

                                            <div className="flex flex-col items-end">
                                                <span className={`text-2xl font-black ${isScoreHigh ? 'text-emerald-500' : isScoreMedium ? 'text-amber-500' : 'text-rose-500'}`}>
                                                    {score}
                                                </span>
                                                <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">Readiness Score</span>
                                            </div>
                                        </div>

                                        <h3 className="text-2xl font-bold mb-3 leading-tight group-hover:text-primary transition-colors line-clamp-2">
                                            {idea.startupData.startupName || "Unnamed Project"}
                                        </h3>

                                        <p className="text-muted-foreground text-sm mb-6 line-clamp-3 flex-1">
                                            <span className="font-semibold text-foreground/80">Problem:</span> {idea.startupData.problem}
                                        </p>

                                        <div className="space-y-3 mb-8">
                                            <div className="flex items-center gap-2 text-sm">
                                                <TrendingUp className="w-4 h-4 text-primary shrink-0" />
                                                <span className="truncate">{idea.startupData.revenueModel}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm">
                                                <MapPin className="w-4 h-4 text-primary shrink-0" />
                                                <span className="truncate">{idea.startupData.targetMarket}</span>
                                            </div>
                                        </div>

                                        <Button
                                            variant="outline"
                                            className="w-full justify-between group-hover:bg-primary group-hover:text-primary-foreground group-hover:border-primary transition-all duration-300"
                                            onClick={() => handleSelectIdea(idea.id)}
                                        >
                                            {idea.pathwayData ? "View Saved Map" : "Generate Map"}
                                            <ArrowRight className="w-4 h-4" />
                                        </Button>
                                    </motion.div>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                )}

            </div>
        </div>
    );
}
