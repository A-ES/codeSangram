"use client";

import { useState, useEffect } from "react";
import { useAuth } from "@/context/AuthContext";
import { AuthModal } from "@/components/auth/AuthModal";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";
import { MapPin, Navigation, Compass, Route, CheckCircle, Landmark } from "lucide-react";

interface PhaseData {
    id: number;
    title: string;
    description: string;
    steps: string[];
}

const loadingPhrases = [
    "Mapping your startup terrain...",
    "Calibrating navigation vectors...",
    "Plotting viable pathways...",
    "Avoiding competitive roadblocks...",
    "Charting growth milestones...",
    "Finalizing your route calculation...",
];

export default function PathwayPage() {
    const { user, loading: authLoading } = useAuth();
    const [activePhase, setActivePhase] = useState(1);
    const [phases, setPhases] = useState<PhaseData[]>([]);
    const [loading, setLoading] = useState(true);
    const [loadingIndex, setLoadingIndex] = useState(0);
    const [error, setError] = useState("");
    const [completedSteps, setCompletedSteps] = useState<Record<string, boolean>>({});

    const toggleStep = (phaseId: number, stepIndex: number) => {
        const key = `${phaseId}-${stepIndex}`;
        setCompletedSteps(prev => ({ ...prev, [key]: !prev[key] }));
    };

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (loading) {
            setLoadingIndex(0);
            interval = setInterval(() => {
                setLoadingIndex((prev) => (prev + 1) % loadingPhrases.length);
            }, 5000);
        }
        return () => clearInterval(interval);
    }, [loading]);

    useEffect(() => {
        async function fetchPathway() {
            try {
                const activeIdeaId = localStorage.getItem("shelaunch_active_idea_id");
                if (!activeIdeaId) {
                    throw new Error("No active startup idea found. Please select an idea from your Dashboard or start a new Readiness Assessment.");
                }

                const savedIdeasStr = localStorage.getItem("shelaunch_saved_ideas");
                const savedIdeas = savedIdeasStr ? JSON.parse(savedIdeasStr) : [];
                const activeIdea = savedIdeas.find((idea: any) => idea.id === activeIdeaId);

                if (!activeIdea) {
                    throw new Error("Active idea not found in your saved ideas. Please try again.");
                }

                const parsedData = activeIdea.startupData;

                // Check for cached roadmap on this specific idea object
                if (activeIdea.pathwayData && Array.isArray(activeIdea.pathwayData.phases) && activeIdea.pathwayData.phases.length > 0) {
                    setPhases(activeIdea.pathwayData.phases);
                    return; // Exit early, we have the map!
                }

                // If no valid cache, generate a new map via AI
                const res = await fetch("/api/pathway", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(parsedData),
                });

                if (!res.ok) {
                    const errData = await res.json().catch(() => ({}));
                    throw new Error(errData.error || "Failed to generate roadmap. Please try again.");
                }

                const data = await res.json();

                if (!data || !data.phases || !Array.isArray(data.phases)) {
                    throw new Error("The AI returned an invalid format. Please try again.");
                }

                setPhases(data.phases);

                // Save the generated roadmap back into the array for this specific idea
                const updatedIdeas = savedIdeas.map((idea: any) => {
                    if (idea.id === activeIdeaId) {
                        return { ...idea, pathwayData: { phases: data.phases } };
                    }
                    return idea;
                });
                localStorage.setItem("shelaunch_saved_ideas", JSON.stringify(updatedIdeas));

            } catch (err: any) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        }

        if (authLoading) return;

        if (user) {
            setLoading(true);
            fetchPathway();
        } else {
            setLoading(false); // Quick fail to show auth modal
        }
    }, [user, authLoading]);

    let activePhaseData = phases.find((p) => p.id === activePhase);
    if (!activePhaseData && phases.length > 0) {
        activePhaseData = phases[activePhase - 1] || phases[0];
    }

    return (
        <div className="min-h-screen pt-24 pb-12 bg-background text-foreground overflow-x-hidden">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center mb-16">
                    <h1 className="text-4xl md:text-5xl font-bold mb-4 flex items-center justify-center gap-3">
                        <Route className="w-10 h-10 text-primary" />
                        Your Implementation Map
                    </h1>
                    <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                        A turn-by-turn navigation route uniquely generated for your specific idea by your AI Mentor.
                    </p>
                </div>

                {authLoading ? (
                    <div className="flex flex-col items-center justify-center py-32">
                        <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
                    </div>
                ) : !user ? (
                    <div className="bg-muted border border-border rounded-2xl p-12 text-center space-y-6 max-w-2xl mx-auto mt-20">
                        <div className="text-5xl mb-4 animate-bounce">🔒</div>
                        <h3 className="text-2xl font-bold">Sign in required</h3>
                        <p className="text-muted-foreground text-lg">
                            Please log in to generate and view your custom AI map.
                        </p>
                        <div className="pt-4 flex justify-center">
                            <AuthModal />
                        </div>
                    </div>
                ) : loading ? (
                    <div className="flex flex-col items-center justify-center py-32 space-y-12">
                        <div className="relative w-32 h-32 flex items-center justify-center">
                            {/* Radar sweep animation */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 4, ease: "linear" }}
                                className="absolute inset-0 border-[4px] border-dashed border-primary/30 rounded-full"
                            />
                            <motion.div
                                animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                                transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                                className="absolute inset-4 bg-primary/10 rounded-full"
                            />
                            <MapPin className="w-12 h-12 text-primary animate-bounce relative z-10 drop-shadow-[0_0_15px_rgba(255,100,100,0.5)]" />

                            {/* Path drawing particles */}
                            <motion.div
                                initial={{ opacity: 0, y: 20, x: -20 }}
                                animate={{ opacity: [0, 1, 0], y: -30, x: 30 }}
                                transition={{ repeat: Infinity, duration: 2, delay: 0.5 }}
                                className="absolute w-2 h-2 bg-primary rounded-full"
                            />
                            <motion.div
                                initial={{ opacity: 0, y: -20, x: -30 }}
                                animate={{ opacity: [0, 1, 0], y: 10, x: 40 }}
                                transition={{ repeat: Infinity, duration: 2.5, delay: 1 }}
                                className="absolute w-2 h-2 bg-primary rounded-full"
                            />
                        </div>
                        <div className="text-center space-y-2">
                            <p className="text-2xl font-bold text-foreground">Map is generating...</p>
                            <p className="text-lg font-medium text-primary animate-pulse w-[300px] mx-auto">
                                {loadingPhrases[loadingIndex]}
                            </p>
                        </div>
                    </div>
                ) : error ? (
                    <div className="bg-destructive/10 border border-destructive/20 text-destructive rounded-2xl p-8 text-center max-w-2xl mx-auto">
                        <h3 className="text-xl font-bold mb-2">Error mapping route</h3>
                        <p>{error}</p>
                        <Button className="mt-6" onClick={() => window.location.href = '/assessment'}>
                            Recalculate Route
                        </Button>
                    </div>
                ) : (
                    <div className="flex flex-col lg:flex-row gap-12 relative lg:items-start">

                        {/* Left Column: Winding Map Timeline */}
                        <div className="flex-1 relative pb-12">
                            {/* The Central Route Line */}
                            <div className="absolute left-6 lg:left-1/2 top-4 bottom-4 w-1.5 bg-border rounded-full transform lg:-translate-x-1/2" />

                            {/* Animated Fill Line */}
                            <motion.div
                                initial={{ height: 0 }}
                                animate={{ height: `${(activePhase / phases.length) * 100}%` }}
                                transition={{ duration: 0.8, ease: "easeOut" }}
                                className="absolute left-6 lg:left-1/2 top-4 w-1.5 bg-primary rounded-full transform lg:-translate-x-1/2 origin-top"
                            />

                            <div className="space-y-12 lg:space-y-24 relative z-10">
                                {phases.map((phase, index) => {
                                    const phaseNum = index + 1;
                                    const isActive = activePhase === phaseNum;
                                    const isPast = activePhase > phaseNum;
                                    const isLeft = index % 2 === 0;

                                    return (
                                        <div key={phaseNum} className="relative flex items-center lg:justify-center w-full min-h-[120px]">

                                            {/* Map Pin Node */}
                                            <div
                                                onClick={() => setActivePhase(phaseNum)}
                                                className={`absolute left-6 lg:left-1/2 transform -translate-x-1/2 lg:-translate-x-1/2 w-12 h-12 rounded-full border-[3px] flex items-center justify-center cursor-pointer transition-all duration-300 z-20 ${isActive
                                                    ? "bg-primary border-background scale-125 shadow-[0_0_20px_rgba(255,50,50,0.4)]"
                                                    : isPast
                                                        ? "bg-primary/80 border-background hover:scale-110"
                                                        : "bg-card border-border hover:border-primary/50 hover:scale-110"
                                                    }`}
                                            >
                                                {isActive ? (
                                                    <Navigation className="w-5 h-5 text-foreground drop-shadow-md" />
                                                ) : (
                                                    <span className={`font-bold ${isPast ? 'text-background' : 'text-muted-foreground'}`}>{phaseNum}</span>
                                                )}
                                            </div>

                                            {/* Node Content Card */}
                                            <div className={`w-full pl-20 lg:pl-0 lg:w-[45%] flex ${isLeft ? 'lg:justify-end lg:pr-12 lg:ml-0 lg:mr-auto' : 'lg:justify-start lg:pl-12 lg:ml-auto lg:mr-0'}`}>
                                                <motion.div
                                                    whileHover={{ scale: 1.03, y: -2 }}
                                                    onClick={() => setActivePhase(phaseNum)}
                                                    className={`cursor-pointer rounded-2xl p-6 border-2 transition-all duration-300 w-full relative ${isActive
                                                        ? "bg-primary/10 border-primary shadow-lg"
                                                        : "bg-card border-border hover:border-primary/40"
                                                        }`}
                                                >
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <Compass className={`w-5 h-5 ${isActive ? 'text-primary' : 'text-muted-foreground'}`} />
                                                        <span className={`text-xs font-bold uppercase tracking-wider ${isActive ? 'text-primary' : 'text-muted-foreground'}`}>
                                                            Waypoint {phaseNum}
                                                        </span>
                                                    </div>
                                                    <h3 className="text-xl font-bold mb-2 leading-tight">{phase.title}</h3>
                                                    <p className="text-sm text-muted-foreground">{phase.description}</p>
                                                </motion.div>
                                            </div>

                                        </div>
                                    );
                                })}
                            </div>

                            {/* View Schemes CTA */}
                            {phases.length > 0 && (
                                <div className="mt-24 relative z-10 flex justify-center pb-8">
                                    <div className="bg-card/80 backdrop-blur-md border border-border shadow-xl rounded-3xl p-8 max-w-lg w-full text-center relative overflow-hidden group">
                                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-primary via-amber-500 to-primary" />
                                        <Landmark className="w-12 h-12 text-amber-500 mx-auto mb-4 drop-shadow-sm" />
                                        <h3 className="text-2xl font-bold mb-3">Explore Funding & Schemes</h3>
                                        <p className="text-muted-foreground mb-6">
                                            Once your implementation plan is set, discover government grants and financial assistance tailored for Indian startups.
                                        </p>
                                        <Button
                                            size="lg"
                                            className="w-full gap-2 text-md group-hover:bg-amber-500 group-hover:text-white transition-all duration-300"
                                            onClick={() => window.location.href = '/schemes'}
                                        >
                                            View Government Schemes <Landmark className="w-4 h-4" />
                                        </Button>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Right Column: Sticky Navigation Directions (Steps) */}
                        {activePhaseData && (
                            <div className="w-full lg:w-[450px] lg:sticky lg:top-32 relative z-20">
                                <AnimatePresence mode="wait">
                                    <motion.div
                                        key={activePhase}
                                        initial={{ opacity: 0, x: 20, scale: 0.95 }}
                                        animate={{ opacity: 1, x: 0, scale: 1 }}
                                        exit={{ opacity: 0, x: -20, scale: 0.95 }}
                                        transition={{ duration: 0.3 }}
                                        className="bg-card/80 backdrop-blur-md border border-border rounded-3xl p-8 shadow-2xl relative overflow-hidden"
                                    >
                                        {/* Decorative background element */}
                                        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full pointer-events-none" />

                                        <div className="mb-8 relative">
                                            <div className="inline-flex items-center justify-center bg-primary/10 text-primary px-4 py-1.5 rounded-full text-sm font-bold mb-4 shadow-inner">
                                                📍 You are modifying:
                                            </div>
                                            <h2 className="text-3xl font-bold leading-tight mb-2">
                                                {activePhaseData.title}
                                            </h2>
                                            <p className="text-muted-foreground">
                                                {activePhaseData.steps?.length || 0} Key Navigation Actions required to proceed to the next waypoint.
                                            </p>
                                        </div>

                                        <div className="space-y-6 relative">
                                            <div className="absolute left-4 top-4 bottom-4 w-px bg-border hidden sm:block" />
                                            {activePhaseData.steps?.map((step: string, index: number) => {
                                                const isCompleted = completedSteps[`${activePhaseData.id}-${index}`];
                                                return (
                                                    <div key={index} className="relative flex gap-4 items-start group">
                                                        <button
                                                            onClick={() => toggleStep(activePhaseData.id, index)}
                                                            className={`w-8 h-8 rounded-full bg-background border-2 flex items-center justify-center font-bold shrink-0 mt-0.5 transition-colors relative z-10 shadow-sm ${isCompleted
                                                                ? 'border-primary text-primary'
                                                                : 'border-border text-muted-foreground hover:border-primary/50 hover:text-primary/50'
                                                                }`}
                                                        >
                                                            {isCompleted ? <CheckCircle className="w-5 h-5" /> : <span className="text-sm">{index + 1}</span>}
                                                        </button>
                                                        <div
                                                            onClick={() => toggleStep(activePhaseData.id, index)}
                                                            className={`cursor-pointer border rounded-xl p-4 flex-1 transition-all shadow-sm ${isCompleted
                                                                ? 'bg-primary/5 border-primary/30'
                                                                : 'bg-background/50 hover:bg-background border-border hover:border-primary/30'
                                                                }`}
                                                        >
                                                            <p className={`text-sm md:text-base leading-relaxed transition-all duration-300 ${isCompleted ? 'text-muted-foreground line-through opacity-70' : 'text-foreground/90'
                                                                }`}>
                                                                {step}
                                                            </p>
                                                        </div>
                                                    </div>
                                                );
                                            })}
                                        </div>

                                        <div className="mt-10 pt-6 border-t border-border flex justify-between items-center">
                                            <Button
                                                variant="outline"
                                                disabled={activePhase === 1}
                                                onClick={() => setActivePhase(Math.max(1, activePhase - 1))}
                                            >
                                                Previous
                                            </Button>
                                            <Button
                                                disabled={activePhase === phases.length}
                                                onClick={() => setActivePhase(Math.min(phases.length, activePhase + 1))}
                                            >
                                                Next Waypoint
                                            </Button>
                                        </div>
                                    </motion.div>
                                </AnimatePresence>
                            </div>
                        )}

                    </div>
                )}

            </div>
        </div>
    );
}
