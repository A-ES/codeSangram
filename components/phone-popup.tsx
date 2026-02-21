"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, X } from "lucide-react";

export default function PhonePopup() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="fixed bottom-6 left-6 z-50">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.8, y: 20 }}
                        className="absolute bottom-16 left-0 w-72 bg-card border border-border rounded-2xl shadow-2xl overflow-hidden"
                    >
                        <div className="bg-primary/10 p-4 border-b border-border flex justify-between items-start">
                            <div className="flex items-center gap-2">
                                <div className="bg-primary text-primary-foreground w-8 h-8 rounded-full flex items-center justify-center">
                                    <Phone className="w-4 h-4" />
                                </div>
                                <h4 className="font-bold text-sm">AI Voice Mentor</h4>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="text-muted-foreground hover:text-foreground">
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="p-4 space-y-3">
                            <p className="text-sm text-foreground/90">
                                Connect with our AI Mentor directly through a phone call. Perfect if you don't have a good device or stable internet.
                            </p>
                            <div className="bg-muted rounded-xl p-3 text-center border border-border">
                                <span className="font-mono font-bold text-lg tracking-wider text-primary">
                                    9090909090
                                </span>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="w-14 h-14 bg-background border border-border shadow-xl rounded-full flex items-center justify-center text-2xl relative"
            >
                {!isOpen && (
                    <motion.div
                        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="absolute inset-0 bg-primary/20 rounded-full"
                    />
                )}
                📱
            </motion.button>
        </div>
    );
}
