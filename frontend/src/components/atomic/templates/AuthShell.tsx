"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";
import ZenBackground from "@/components/quantum/zen-background";
import { GlassSurface } from "../atoms";

interface AuthShellProps {
  children: ReactNode;
}

export function AuthShell({ children }: AuthShellProps) {
  return (
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden mesh-gradient text-slate-100">
      <ZenBackground />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        <GlassSurface className="p-7 md:p-9 border-white/15 shadow-[0_24px_80px_-12px_rgba(6,182,212,0.25)] space-y-6">
          {children}
        </GlassSurface>
      </motion.div>
    </div>
  );
}
