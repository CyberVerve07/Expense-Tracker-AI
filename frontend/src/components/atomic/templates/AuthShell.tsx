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
    <div className="relative min-h-screen flex items-center justify-center p-4 overflow-hidden bg-white mesh-gradient text-slate-900">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="w-full max-w-md relative z-10"
      >
        <GlassSurface className="p-7 md:p-9 bg-white border-slate-200 shadow-[0_20px_60px_-15px_rgba(15,23,42,0.12)] space-y-6">
          {children}
        </GlassSurface>
      </motion.div>
    </div>
  );
}
