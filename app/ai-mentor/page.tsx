'use client';

import { useState, useRef, useEffect, useCallback } from 'react';
import Navigation from '@/components/navigation';
import Footer from '@/components/footer';
import { Send, User, Bot, Loader2, Mic, MicOff } from 'lucide-react';
import { useLocale } from '@/context/LocaleContext';

type UserContext = {
    startupName?: string;
    problem?: string;
    solution?: string;
    targetMarket?: string;
    revenueModel?: string;
    readinessScore?: number;
    summary?: string;
    risks?: string[];
    suggestions?: string[];
    pathwayPhases?: { title: string; description: string; steps: string[] }[];
} | null;

// Native Web Speech API (browser built-in)
const getSpeechRecognition = (): typeof SpeechRecognition | null => {
    if (typeof window === 'undefined') return null;
    return (window as Window & { SpeechRecognition?: typeof SpeechRecognition; webkitSpeechRecognition?: typeof SpeechRecognition }).SpeechRecognition
        ?? (window as Window & { webkitSpeechRecognition?: typeof SpeechRecognition }).webkitSpeechRecognition
        ?? null;
};

const isSpeechRecognitionSupported = () => !!getSpeechRecognition();

const SPEECH_LANGUAGES = [
    { value: 'en-US', label: 'English' },
    { value: 'hi-IN', label: 'हिंदी' },
    { value: 'ta-IN', label: 'தமிழ்' },
    { value: 'te-IN', label: 'తెలుగు' },
    { value: 'mr-IN', label: 'मराठी' },
    { value: 'bn-IN', label: 'বাংলা' },
    { value: 'kn-IN', label: 'ಕನ್ನಡ' },
    { value: 'ml-IN', label: 'മലയാളം' },
] as const;

interface Message {
    role: 'user' | 'model';
    content: string;
}

function getUserContextFromStorage(): UserContext {
    if (typeof window === 'undefined') return null;
    try {
        const ideasStr = localStorage.getItem('shelaunch_saved_ideas');
        const activeId = localStorage.getItem('shelaunch_active_idea_id');
        if (!ideasStr) return null;
        const ideas = JSON.parse(ideasStr) as Array<{
            id: string;
            startupData: { startupName?: string; problem?: string; solution?: string; targetMarket?: string; revenueModel?: string };
            assessmentResult?: { score?: number; summary?: string; risks?: string[]; suggestions?: string[] };
            pathwayData?: { phases?: { title: string; description: string; steps: string[] }[] };
        }>;
        const idea = activeId ? ideas.find((i) => i.id === activeId) : ideas[0];
        if (!idea) return null;
        const ctx: NonNullable<UserContext> = {
            startupName: idea.startupData?.startupName,
            problem: idea.startupData?.problem,
            solution: idea.startupData?.solution,
            targetMarket: idea.startupData?.targetMarket,
            revenueModel: idea.startupData?.revenueModel,
            readinessScore: idea.assessmentResult?.score,
            summary: idea.assessmentResult?.summary,
            risks: idea.assessmentResult?.risks,
            suggestions: idea.assessmentResult?.suggestions,
            pathwayPhases: idea.pathwayData?.phases ?? undefined,
        };
        return ctx;
    } catch {
        return null;
    }
}

export default function AIMentorPage() {
    const { t } = useLocale();
    const [messages, setMessages] = useState<Message[]>([
        { role: 'model', content: "Hello! I'm your AI Startup Mentor. How can I help you navigate your entrepreneurial journey today?" },
    ]);
    const [input, setInput] = useState('');
    const [isLoading, setIsLoading] = useState(false);
    const [isListening, setIsListening] = useState(false);
    const [speechError, setSpeechError] = useState<string | null>(null);
    const [speechLang, setSpeechLang] = useState<string>('en-US');
    const [userContext, setUserContext] = useState<UserContext>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const recognitionRef = useRef<InstanceType<NonNullable<ReturnType<typeof getSpeechRecognition>>> | null>(null);

    useEffect(() => {
        setUserContext(getUserContextFromStorage());
    }, []);

    useEffect(() => {
        const greeting = t('aiMentor.greeting');
        setMessages((prev) => {
            if (prev.length === 1 && prev[0].role === 'model') {
                return [{ role: 'model' as const, content: greeting }];
            }
            return prev;
        });
    }, [t]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const stopListening = useCallback(() => {
        const recognition = recognitionRef.current;
        if (recognition) {
            try {
                recognition.stop();
                recognition.abort();
            } catch (_) { /* no-op */ }
            recognitionRef.current = null;
        }
        setIsListening(false);
        setSpeechError(null);
    }, []);

    useEffect(() => {
        return () => {
            stopListening();
        };
    }, [stopListening]);

    const startListening = useCallback(() => {
        setSpeechError(null);
        const SpeechKlass = getSpeechRecognition();
        if (!SpeechKlass) {
            setSpeechError('Speech recognition is not supported in this browser. Try Chrome or Safari.');
            return;
        }
        if (isListening) {
            stopListening();
            return;
        }
        const recognition = new SpeechKlass();
        recognitionRef.current = recognition;
        recognition.continuous = true;
        recognition.interimResults = true;
        recognition.lang = speechLang;

        recognition.onresult = (event: SpeechRecognitionEvent) => {
            let finalTranscript = '';
            for (let i = event.resultIndex; i < event.results.length; i++) {
                if (event.results[i].isFinal) {
                    finalTranscript += event.results[i][0].transcript;
                }
            }
            if (finalTranscript) {
                setInput((prev) => (prev ? `${prev} ${finalTranscript}` : finalTranscript).trim());
            }
        };

        recognition.onerror = (event: SpeechRecognitionErrorEvent) => {
            if (event.error === 'not-allowed') {
                setSpeechError('Microphone access was denied.');
            } else if (event.error !== 'aborted') {
                setSpeechError(`Speech error: ${event.error}`);
            }
            setIsListening(false);
            recognitionRef.current = null;
        };

        recognition.onend = () => {
            if (recognitionRef.current === recognition) {
                setIsListening(false);
                recognitionRef.current = null;
            }
        };

        try {
            recognition.start();
            setIsListening(true);
        } catch (err) {
            setSpeechError('Could not start microphone.');
            recognitionRef.current = null;
            setIsListening(false);
        }
    }, [isListening, stopListening, speechLang]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userMessage = { role: 'user' as const, content: input };
        setMessages((prev) => [...prev, userMessage]);
        setInput('');
        setIsLoading(true);

        try {
            const response = await fetch('/api/gemini', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    message: input,
                    history: messages.map((msg) => ({
                        role: msg.role === 'user' ? 'user' : 'model',
                        parts: [{ text: msg.content }],
                    })),
                    userContext,
                }),
            });

            const data = await response.json().catch(() => ({}));
            const errorMessage = data?.error || (response.ok ? null : 'Failed to get response from the server.');

            if (!response.ok) {
                setMessages((prev) => [
                    ...prev,
                    { role: 'model', content: errorMessage || `Request failed (${response.status}). Please check your connection and try again.` },
                ]);
                return;
            }

            const reply = typeof data?.response === 'string' ? data.response.trim() : '';
            if (!reply) {
                setMessages((prev) => [
                    ...prev,
                    { role: 'model', content: data?.error || "The assistant returned an empty response. Please try again." },
                ]);
                return;
            }
            setMessages((prev) => [...prev, { role: 'model', content: reply }]);
        } catch (error) {
            console.error('Error:', error);
            const msg = error instanceof Error ? error.message : '';
            setMessages((prev) => [
                ...prev,
                { role: 'model', content: msg ? `Connection error: ${msg}. Please try again.` : "I'm having trouble connecting. Please check your internet and try again." },
            ]);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <main className="min-h-screen bg-background flex flex-col">
            <Navigation />

            <div className="flex-1 pt-24 pb-20 px-4 md:px-6 max-w-4xl mx-auto w-full flex flex-col">
                <div className="flex-1 bg-secondary/30 border border-border rounded-xl backdrop-blur-sm overflow-hidden flex flex-col h-[calc(100vh-200px)]">

                    {/* Header */}
                    <div className="p-4 border-b border-border bg-secondary/50 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                            <Bot size={24} />
                        </div>
                        <div>
                            <h1 className="font-semibold text-foreground">{t('aiMentor.title')}</h1>
                            <p className="text-xs text-muted-foreground">
                                {userContext?.startupName ? `${t('aiMentor.coachingFor')} ${userContext.startupName}` : t('aiMentor.poweredBy')}
                            </p>
                        </div>
                    </div>

                    {/* Messages */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-4">
                        {messages.map((message, index) => (
                            <div
                                key={index}
                                className={`flex gap-3 ${message.role === 'user' ? 'justify-end' : 'justify-start'
                                    }`}
                            >
                                {message.role === 'model' && (
                                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary mt-1 shrink-0">
                                        <Bot size={16} />
                                    </div>
                                )}

                                <div
                                    className={`rounded-2xl px-4 py-2 max-w-[80%] text-sm ${message.role === 'user'
                                            ? 'bg-primary text-primary-foreground rounded-tr-none'
                                            : 'bg-muted text-foreground rounded-tl-none'
                                        }`}
                                >
                                    {message.content}
                                </div>

                                {message.role === 'user' && (
                                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-muted-foreground mt-1 shrink-0">
                                        <User size={16} />
                                    </div>
                                )}
                            </div>
                        ))}

                        {isLoading && (
                            <div className="flex gap-3 justify-start">
                                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary mt-1 shrink-0">
                                    <Bot size={16} />
                                </div>
                                <div className="bg-muted text-foreground rounded-2xl rounded-tl-none px-4 py-3 flex items-center">
                                    <Loader2 className="w-4 h-4 animate-spin" />
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Input */}
                    <div className="p-4 border-t border-border bg-secondary/50">
                        {speechError && (
                            <p className="text-xs text-destructive mb-2">{speechError}</p>
                        )}
                        <form onSubmit={handleSubmit} className="flex gap-2 items-center">
                            <input
                                type="text"
                                value={input}
                                onChange={(e) => setInput(e.target.value)}
                                placeholder={t('aiMentor.placeholder')}
                                className="flex-1 bg-background border border-border rounded-full px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 text-foreground placeholder:text-muted-foreground"
                                disabled={isLoading}
                            />
                            {isSpeechRecognitionSupported() && (
                                <>
                                    <select
                                        value={speechLang}
                                        onChange={(e) => setSpeechLang(e.target.value)}
                                        disabled={isLoading || isListening}
                                        className="bg-background border border-border rounded-full pl-3 pr-8 py-2 text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 disabled:opacity-50"
                                        title="Speech input language"
                                    >
                                        {SPEECH_LANGUAGES.map(({ value, label }) => (
                                            <option key={value} value={value}>{label}</option>
                                        ))}
                                    </select>
                                    <button
                                        type="button"
                                        onClick={startListening}
                                        disabled={isLoading}
                                        title={isListening ? 'Stop listening' : 'Speak (speech to text)'}
                                        className={`p-2 rounded-full transition disabled:opacity-50 disabled:cursor-not-allowed ${isListening
                                            ? 'bg-destructive/20 text-destructive hover:bg-destructive/30'
                                            : 'bg-muted text-muted-foreground hover:bg-muted/80'
                                            }`}
                                    >
                                        {isListening ? <MicOff size={18} /> : <Mic size={18} />}
                                    </button>
                                </>
                            )}
                            <button
                                type="submit"
                                disabled={isLoading || !input.trim()}
                                className="bg-primary text-primary-foreground p-2 rounded-full hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                <Send size={18} />
                            </button>
                        </form>
                        {isSpeechRecognitionSupported() && (
                            <p className="text-xs text-muted-foreground mt-2">{t('aiMentor.speakHint')} Select language next to the mic to speak in another language.</p>
                        )}
                    </div>
                </div>
            </div>

        </main>
    );
}
