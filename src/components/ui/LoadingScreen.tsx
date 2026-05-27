"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(timer);
          setTimeout(() => setVisible(false), 400);
          return 100;
        }
        return p + Math.random() * 18 + 4;
      });
    }, 120);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="loading-screen"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
        >
          {/* Background radial */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse at 50% 40%, rgba(0,212,255,0.12) 0%, transparent 60%)",
            }}
          />

          {/* Logo */}
          <motion.div
            initial={{ scale: 0.7, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0, 1] }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative">
              {/* Orbit rings */}
              <div
                className="absolute inset-0 rounded-full border border-cyan-500/20 animate-spin-slow"
                style={{ margin: "-20px" }}
              />
              <div
                className="absolute inset-0 rounded-full border border-purple-500/15 animate-spin-rev"
                style={{ margin: "-36px" }}
              />
              {/* Icon */}
              <div className="size-20 rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-600 flex items-center justify-center shadow-neon-blue">
                <div className="size-8 bg-[#050510] rounded-sm rotate-45" />
              </div>
            </div>

            <div className="font-display text-3xl font-extrabold uppercase tracking-wider">
              Box<span className="text-gradient-brand">Play</span>
            </div>
            <p className="text-sm text-muted-foreground tracking-[0.25em] uppercase">
              Loading the arena…
            </p>
          </motion.div>

          {/* Progress bar */}
          <div className="w-64 h-0.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, #00d4ff, #a855f7, #ff2d78)",
                width: `${Math.min(progress, 100)}%`,
              }}
              transition={{ duration: 0.1 }}
            />
          </div>

          <p className="font-mono text-xs text-muted-foreground">
            {Math.min(Math.round(progress), 100)}%
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
