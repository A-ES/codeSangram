"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

const loadingPhrases = [
    "Analyzing your market potential...",
    "Evaluating revenue models...",
    "Looking for potential risks...",
    "Simulating pitch scenarios...",
    "Calculating readiness score...",
    "Almost done, finalizing report..."
];

export default function AssessmentPage() {
    const [formData, setFormData] = useState({
        startupName: "",
        problem: "",
        solution: "",
        targetMarket: "",
        revenueModel: "",
    });
    const [loading, setLoading] = useState(false);
    const [loadingPhraseIndex, setLoadingPhraseIndex] = useState(0);
    const [result, setResult] = useState<any>(null);
    const [error, setError] = useState("");

    useEffect(() => {
        let interval: NodeJS.Timeout;
        if (loading) {
            setLoadingPhraseIndex(0);
            interval = setInterval(() => {
                setLoadingPhraseIndex((prev) => (prev + 1) % loadingPhrases.length);
            }, 8000); // Change phrase every 8 seconds
        }
        return () => clearInterval(interval);
    }, [loading]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData({ ...formData, [e.target.id]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");
        setResult(null);

        try {
            const res = await fetch("/api/assessment", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(formData),
            });

            if (!res.ok) {
                const errData = await res.json().catch(() => ({}));
                throw new Error(errData.error || "Failed to get assessment. Please try again.");
            }

            const data = await res.json();
            setResult(data);

            // Save startup details into the Idea Management System
            if (typeof window !== "undefined") {
                const newIdea = {
                    id: Date.now().toString(),
                    createdAt: new Date().toISOString(),
                    startupData: formData,
                    assessmentResult: data,
                    pathwayData: null
                };

                const existingIdeasStr = localStorage.getItem("shelaunch_saved_ideas");
                const existingIdeas = existingIdeasStr ? JSON.parse(existingIdeasStr) : [];

                existingIdeas.unshift(newIdea); // Add to beginning

                localStorage.setItem("shelaunch_saved_ideas", JSON.stringify(existingIdeas));
                localStorage.setItem("shelaunch_active_idea_id", newIdea.id); // Set as current active topic
            }
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-24 pb-12 bg-background text-foreground">
            <div className="max-w-3xl mx-auto px-6">
                <h1 className="text-4xl font-bold mb-4">Startup Readiness Assessment</h1>
                <p className="text-muted-foreground mb-8">
                    Tell us about your idea. Our AI will evaluate your readiness, identify risks, and suggest the right funding path.
                </p>

                {!result ? (
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-2">
                            <Label htmlFor="startupName">Startup Name (or Project Name)</Label>
                            <Input id="startupName" placeholder="Acme Corp" value={formData.startupName} onChange={handleChange} required />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="problem">What problem are you solving?</Label>
                            <Textarea id="problem" placeholder="Describe the pain point..." value={formData.problem} onChange={handleChange} required className="min-h-[100px]" />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="solution">What is your solution?</Label>
                            <Textarea id="solution" placeholder="How does your product fix it?" value={formData.solution} onChange={handleChange} required className="min-h-[100px]" />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="targetMarket">Who is your target market?</Label>
                            <Input id="targetMarket" placeholder="E.g., GenZ Students in Tier 1 Cities" value={formData.targetMarket} onChange={handleChange} required />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="revenueModel">How do you plan to make money?</Label>
                            <Input id="revenueModel" placeholder="Subscription, B2B SaaS, D2C Commerce..." value={formData.revenueModel} onChange={handleChange} required />
                        </div>

                        {error && <p className="text-destructive font-medium">{error}</p>}

                        <Button type="submit" size="lg" className="w-full relative overflow-hidden" disabled={loading}>
                            {loading && (
                                <div className="absolute inset-0 bg-primary/20 animate-pulse" />
                            )}
                            <span className="relative flex items-center gap-2">
                                {loading ? (
                                    <>
                                        <div className="w-4 h-4 border-2 border-primary-foreground/30 border-t-primary-foreground rounded-full animate-spin" />
                                        {loadingPhrases[loadingPhraseIndex]}
                                    </>
                                ) : "Analyze My Startup"}
                            </span>
                        </Button>
                    </form>
                ) : (
                    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="bg-card border border-border rounded-xl p-8">
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-2xl font-bold">Assessment Score</h2>
                                <div className="text-4xl font-black text-primary">{result.score}/100</div>
                            </div>

                            <div className="space-y-6">
                                <div>
                                    <h3 className="font-semibold text-lg mb-2">Summary</h3>
                                    <p className="text-muted-foreground leading-relaxed">{result.summary}</p>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2 text-destructive">Potential Risks</h3>
                                    <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                                        {result.risks?.map((risk: string, i: number) => (
                                            <li key={i}>{risk}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h3 className="font-semibold text-lg mb-2 text-primary">Suggestions</h3>
                                    <ul className="list-disc pl-5 space-y-1 text-muted-foreground">
                                        {result.suggestions?.map((suggestion: string, i: number) => (
                                            <li key={i}>{suggestion}</li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <Button variant="outline" onClick={() => setResult(null)}>
                                Retake Assessment
                            </Button>
                            <Button asChild className="flex-1">
                                <a href="/pathway">View Funding Pathway</a>
                            </Button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
