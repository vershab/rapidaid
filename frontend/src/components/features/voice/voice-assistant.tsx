"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Volume2 } from "lucide-react";
import { cn } from "@/lib/utils";

export function VoiceAssistant() {
  const [listening, setListening] = useState(false);
  const [expanded, setExpanded] = useState(false);

  function toggleListening() {
    setListening(!listening);
    setExpanded(!listening);
  }

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.9 }}
            className="glass-card rounded-2xl p-4 mb-3 w-64"
          >
            <div className="flex items-center gap-2 mb-3">
              <Volume2 className="h-4 w-4 text-primary" />
              <p className="text-sm font-medium">Voice Assistant</p>
            </div>
            {listening ? (
              <div className="flex items-center justify-center gap-1 h-12">
                {Array.from({ length: 20 }).map((_, i) => (
                  <motion.div
                    key={i}
                    className="w-1 bg-primary rounded-full"
                    animate={{ height: [4, Math.random() * 32 + 8, 4] }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.5 + Math.random() * 0.5,
                      delay: i * 0.05,
                    }}
                  />
                ))}
              </div>
            ) : (
              <p className="text-xs text-muted-foreground text-center py-4">
                Tap the microphone to start voice commands
              </p>
            )}
            <p className="text-[10px] text-muted-foreground text-center mt-2">
              Say &quot;Emergency&quot; or &quot;Help&quot; for SOS
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={toggleListening}
        className={cn(
          "h-12 w-12 rounded-full shadow-lg flex items-center justify-center transition-colors",
          listening
            ? "gradient-emergency pulse-emergency"
            : "glass border border-border hover:bg-accent"
        )}
      >
        {listening ? (
          <MicOff className="h-5 w-5 text-white" />
        ) : (
          <Mic className="h-5 w-5 text-foreground" />
        )}
      </motion.button>
    </div>
  );
}
